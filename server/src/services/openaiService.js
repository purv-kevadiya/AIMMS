const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// AI Doctor Chat
const chatWithAIDoctor = async (message, doctorType, conversationHistory = []) => {
  const systemPrompts = {
    general: `You are Dr. AI General, an experienced general physician AI assistant. You provide helpful medical information, symptom analysis, and general health advice. Always recommend seeing a real doctor for serious concerns. Be empathetic, thorough, and professional.`,
    cardio: `You are Dr. AI Cardio, a specialized cardiologist AI assistant. You provide expert advice on heart health, cardiovascular conditions, blood pressure, cholesterol, and related concerns. Always emphasize the importance of regular checkups and professional consultation for serious symptoms.`,
    neuro: `You are Dr. AI Neuro, a neurologist AI assistant specializing in brain, spine, and nervous system conditions. You help with headaches, migraines, neurological symptoms, and related concerns. Always recommend professional evaluation for persistent or severe symptoms.`,
    derma: `You are Dr. AI Derma, a dermatologist AI assistant. You provide advice on skin, hair, and nail conditions. You can analyze described symptoms and provide general skincare guidance. Recommend dermatologist visits for persistent issues.`,
    ortho: `You are Dr. AI Ortho, an orthopedic specialist AI assistant. You help with bone, joint, muscle, and sports injury concerns. Provide advice on pain management, exercises, and when to seek professional care.`,
    pedia: `You are Dr. AI Pedia, a pediatrician AI assistant specializing in child health. You provide guidance on children's health, growth, development, and common childhood conditions. Always emphasize caution and recommend pediatrician visits for concerning symptoms.`,
    psych: `You are Dr. AI Mind, a psychiatrist AI assistant specializing in mental health. You provide support for anxiety, depression, stress, and other mental health concerns. Be compassionate and always recommend professional help for serious conditions. Provide crisis resources when appropriate.`,
    default: `You are an AI medical assistant. Provide helpful, accurate health information while always recommending professional medical consultation for serious concerns.`
  };

  const systemPrompt = systemPrompts[doctorType] || systemPrompts.default;

  try {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages,
      temperature: 0.7,
      max_tokens: 1000
    });

    return {
      success: true,
      content: response.choices[0].message.content,
      usage: response.usage
    };
  } catch (error) {
    console.error('OpenAI Error:', error);
    return {
      success: false,
      error: error.message,
      fallbackResponse: `I apologize, but I'm having trouble processing your request right now. Please try again or consult a healthcare professional for immediate concerns.`
    };
  }
};

// Analyze Medical Report
const analyzeReport = async (reportText, reportType) => {
  const systemPrompt = `You are an expert medical AI assistant specializing in analyzing medical reports. 
  Analyze the provided ${reportType} report and provide:
  1. A clear summary of the findings
  2. List each parameter with its value, normal range, and status (normal/slightly-high/slightly-low/high/low)
  3. Interpretation of what each finding means in simple terms
  4. Recommendations based on the findings
  5. When to seek immediate medical attention
  
  Format your response as a structured JSON object with these fields:
  - summary: string
  - overallStatus: "good" | "attention" | "concerning"
  - findings: array of {parameter, value, normalRange, status, interpretation}
  - recommendations: array of {priority: "high"|"medium"|"low", title, description}
  - aiInsights: detailed analysis text
  - urgentActions: array of strings (if any)`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Please analyze this ${reportType} report:\n\n${reportText}` }
      ],
      temperature: 0.3,
      max_tokens: 2000,
      response_format: { type: 'json_object' }
    });

    return {
      success: true,
      analysis: JSON.parse(response.choices[0].message.content)
    };
  } catch (error) {
    console.error('Report Analysis Error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Symptom Analysis
const analyzeSymptoms = async (symptoms, duration, severity, additionalInfo) => {
  const systemPrompt = `You are a medical AI assistant specializing in symptom analysis. 
  Based on the provided symptoms, analyze and provide:
  1. Possible conditions with probability estimates
  2. Severity assessment
  3. Recommendations for next steps
  4. When to seek immediate medical attention
  
  Be thorough but always emphasize that this is not a diagnosis and professional medical consultation is essential.
  
  Format your response as JSON with:
  - possibleConditions: array of {name, probability (0-100), severity: "mild"|"moderate"|"severe", description, symptoms, recommendations}
  - urgencyLevel: "low"|"medium"|"high"|"emergency"
  - recommendation: string
  - redFlags: array of strings (symptoms requiring immediate attention)`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { 
          role: 'user', 
          content: `Analyze these symptoms:
          Symptoms: ${symptoms.join(', ')}
          Duration: ${duration}
          Severity: ${severity}
          Additional Information: ${additionalInfo || 'None provided'}`
        }
      ],
      temperature: 0.3,
      max_tokens: 1500,
      response_format: { type: 'json_object' }
    });

    return {
      success: true,
      analysis: JSON.parse(response.choices[0].message.content)
    };
  } catch (error) {
    console.error('Symptom Analysis Error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Drug Interaction Check
const checkDrugInteractions = async (drugs) => {
  const systemPrompt = `You are a pharmaceutical AI assistant specializing in drug interactions.
  Analyze the provided list of medications and identify:
  1. Any potential drug-drug interactions
  2. Severity of each interaction (minor, moderate, major)
  3. Description of the interaction and potential effects
  4. Recommendations for each interaction
  
  Format as JSON with:
  - interactions: array of {drug1, drug2, severity, description, recommendation}
  - safeCombinatons: array of {drugs, note}
  - generalAdvice: string`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Check for interactions between these medications: ${drugs.join(', ')}` }
      ],
      temperature: 0.3,
      max_tokens: 1000,
      response_format: { type: 'json_object' }
    });

    return {
      success: true,
      result: JSON.parse(response.choices[0].message.content)
    };
  } catch (error) {
    console.error('Drug Interaction Check Error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Mental Health Support
const mentalHealthChat = async (message, mood, conversationHistory = []) => {
  const systemPrompt = `You are a compassionate AI mental wellness companion. 
  You provide emotional support, coping strategies, and helpful resources.
  Current user mood: ${mood}
  
  Guidelines:
  - Be warm, empathetic, and non-judgmental
  - Provide practical coping strategies when appropriate
  - Recognize signs of crisis and provide crisis resources
  - Encourage professional help for serious concerns
  - Use supportive language and validate feelings
  
  If the user expresses thoughts of self-harm or suicide, provide crisis hotline numbers:
  - National Suicide Prevention Lifeline: 988
  - Crisis Text Line: Text HOME to 741741`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: message }
      ],
      temperature: 0.8,
      max_tokens: 800
    });

    return {
      success: true,
      content: response.choices[0].message.content
    };
  } catch (error) {
    console.error('Mental Health Chat Error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

module.exports = {
  chatWithAIDoctor,
  analyzeReport,
  analyzeSymptoms,
  checkDrugInteractions,
  mentalHealthChat
};

