import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  FileText, 
  Image, 
  X, 
  Loader, 
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Download,
  Share2,
  Sparkles,
  FileImage,
  File,
  Microscope,
  Stethoscope,
  Pill,
  Activity
} from 'lucide-react';
import './ReportAnalyzer.css';

const reportTypes = [
  { id: 'blood', name: 'Blood Test', icon: Microscope, color: 'rose' },
  { id: 'xray', name: 'X-Ray / CT Scan', icon: FileImage, color: 'blue' },
  { id: 'mri', name: 'MRI Scan', icon: Activity, color: 'violet' },
  { id: 'ecg', name: 'ECG Report', icon: Activity, color: 'emerald' },
  { id: 'prescription', name: 'Prescription', icon: Pill, color: 'amber' },
  { id: 'other', name: 'Other Report', icon: FileText, color: 'cyan' },
];

const sampleAnalysis = {
  reportType: 'Complete Blood Count (CBC)',
  date: 'December 5, 2024',
  summary: 'Your blood test results are mostly within normal ranges. A few values require attention.',
  overallStatus: 'good',
  findings: [
    { 
      parameter: 'Hemoglobin', 
      value: '14.2 g/dL', 
      normalRange: '13.5-17.5 g/dL', 
      status: 'normal',
      interpretation: 'Your hemoglobin level is within the healthy range, indicating good oxygen-carrying capacity.'
    },
    { 
      parameter: 'White Blood Cells', 
      value: '11,200 /μL', 
      normalRange: '4,500-11,000 /μL', 
      status: 'slightly-high',
      interpretation: 'Slightly elevated WBC count may indicate a mild infection or inflammation. Monitor and retest if symptoms persist.'
    },
    { 
      parameter: 'Platelets', 
      value: '245,000 /μL', 
      normalRange: '150,000-400,000 /μL', 
      status: 'normal',
      interpretation: 'Platelet count is normal, indicating healthy blood clotting function.'
    },
    { 
      parameter: 'Red Blood Cells', 
      value: '5.1 million/μL', 
      normalRange: '4.7-6.1 million/μL', 
      status: 'normal',
      interpretation: 'RBC count is within normal limits, suggesting adequate red blood cell production.'
    },
    { 
      parameter: 'Vitamin D', 
      value: '18 ng/mL', 
      normalRange: '30-100 ng/mL', 
      status: 'low',
      interpretation: 'Vitamin D level is below optimal. Consider supplementation and increased sun exposure.'
    },
  ],
  recommendations: [
    {
      priority: 'high',
      title: 'Vitamin D Supplementation',
      description: 'Start Vitamin D3 supplement (1000-2000 IU daily) after consulting with your doctor.'
    },
    {
      priority: 'medium',
      title: 'Follow-up Test',
      description: 'Repeat WBC count in 2 weeks to monitor the slight elevation.'
    },
    {
      priority: 'low',
      title: 'Lifestyle Recommendations',
      description: 'Continue balanced diet and regular exercise. Increase sun exposure for natural Vitamin D.'
    }
  ],
  aiInsights: `Based on the analysis of your Complete Blood Count report, here are the key insights:

**Overall Assessment:** Your blood values are generally healthy with minor areas for improvement.

**Key Observations:**
1. **Hemoglobin & RBC:** Excellent oxygen-carrying capacity. No signs of anemia.
2. **White Blood Cells:** Slight elevation (11,200 vs. upper limit of 11,000) - this is borderline and may indicate:
   - Recent mild infection
   - Stress response
   - Normal variation
3. **Vitamin D Deficiency:** At 18 ng/mL, you're significantly below the optimal range. This can affect:
   - Bone health
   - Immune function
   - Mood and energy levels

**Recommended Actions:**
- Schedule a follow-up consultation to discuss Vitamin D supplementation
- Consider retesting WBC in 2-3 weeks if you've been feeling unwell
- Maintain your current healthy lifestyle

**When to Seek Immediate Care:**
- Fever above 101°F (38.3°C)
- Unexplained fatigue or weakness
- Signs of infection`
};

function ReportAnalyzer() {
  const [selectedType, setSelectedType] = useState(null);
  const [files, setFiles] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
    }));
    setFiles(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxSize: 10485760 // 10MB
  });

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  // Validate if file is medical-related
  const validateMedicalFile = async (file) => {
    // Check file name for medical keywords
    const medicalKeywords = [
      'blood', 'test', 'report', 'lab', 'medical', 'health', 'diagnosis', 'prescription',
      'xray', 'x-ray', 'ct', 'scan', 'mri', 'ecg', 'ekg', 'ultrasound', 'pathology',
      'cbc', 'covid', 'vaccine', 'immunization', 'doctor', 'clinic', 'hospital',
      'patient', 'treatment', 'medication', 'medicine', 'disease', 'condition',
      'symptom', 'diagnosis', 'therapy', 'surgery', 'discharge', 'summary'
    ];
    
    const fileName = file.name.toLowerCase();
    const hasMedicalKeyword = medicalKeywords.some(keyword => fileName.includes(keyword));
    
    // For images, we'll do a basic check - in production, use image recognition API
    if (file.type.startsWith('image/')) {
      // Check if it looks like a medical document/image
      // This is a simple heuristic - in production, use proper image analysis
      return hasMedicalKeyword || fileName.includes('report') || fileName.includes('test');
    }
    
    // For PDFs and documents, check filename
    return hasMedicalKeyword;
  };

  const handleAnalyze = async () => {
    if (files.length === 0) return;
    
    // Validate all files are medical-related
    const validationResults = await Promise.all(
      files.map(file => validateMedicalFile(file.file))
    );
    
    const invalidFiles = files.filter((file, index) => !validationResults[index]);
    
    if (invalidFiles.length > 0) {
      alert(`⚠️ Medical File Validation Failed\n\nThese files don't appear to be medical documents:\n${invalidFiles.map(f => f.file.name).join('\n')}\n\nPlease upload only medical reports, lab tests, prescriptions, or medical imaging files.`);
      return;
    }
    
    setAnalyzing(true);
    
    // Simulate AI analysis with validation
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysis(sampleAnalysis);
    }, 3000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal': return 'success';
      case 'slightly-high':
      case 'slightly-low': return 'warning';
      case 'high':
      case 'low': return 'danger';
      default: return 'info';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'normal': return <CheckCircle size={16} />;
      case 'slightly-high':
      case 'slightly-low': return <AlertTriangle size={16} />;
      case 'high':
      case 'low': return <AlertCircle size={16} />;
      default: return <CheckCircle size={16} />;
    }
  };

  return (
    <div className="report-analyzer">
      <div className="page-header">
        <h1>AI Medical Report Analyzer</h1>
        <p>Upload any medical report and get instant AI-powered analysis with detailed insights</p>
      </div>

      {!analysis ? (
        <>
          {/* Report Type Selection */}
          <div className="report-types">
            <h3>Select Report Type</h3>
            <div className="report-types-grid">
              {reportTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    className={`report-type-card ${selectedType === type.id ? 'selected' : ''} ${type.color}`}
                    onClick={() => setSelectedType(type.id)}
                  >
                    <div className="type-icon">
                      <Icon size={24} />
                    </div>
                    <span>{type.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* File Upload */}
          <div className="upload-section">
            <h3>Upload Your Report</h3>
            <div 
              {...getRootProps()} 
              className={`dropzone ${isDragActive ? 'active' : ''} ${files.length > 0 ? 'has-files' : ''}`}
            >
              <input {...getInputProps()} />
              <div className="dropzone-content">
                <div className="dropzone-icon">
                  <Upload size={48} />
                </div>
                <h4>Drag & drop your files here</h4>
                <p>or click to browse from your device</p>
                <span className="supported-formats">
                  Supported: PDF, JPG, PNG, DOCX (Max 10MB)
                </span>
              </div>
            </div>

            {/* File Preview */}
            {files.length > 0 && (
              <div className="files-preview">
                {files.map((f) => (
                  <div key={f.id} className="file-item">
                    <div className="file-preview">
                      {f.preview ? (
                        <img src={f.preview} alt={f.file.name} />
                      ) : (
                        <div className="file-icon">
                          {f.file.type === 'application/pdf' ? <File size={24} /> : <FileText size={24} />}
                        </div>
                      )}
                    </div>
                    <div className="file-info">
                      <span className="file-name">{f.file.name}</span>
                      <span className="file-size">{(f.file.size / 1024).toFixed(1)} KB</span>
                    </div>
                    <button className="remove-file" onClick={() => removeFile(f.id)}>
                      <X size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Analyze Button */}
            {files.length > 0 && (
              <button 
                className="analyze-btn btn btn-primary"
                onClick={handleAnalyze}
                disabled={analyzing}
              >
                {analyzing ? (
                  <>
                    <Loader size={20} className="spinning" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Analyze Report
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            )}
          </div>

          {/* Features */}
          <div className="analyzer-features">
            <div className="feature-card">
              <div className="feature-icon blue">
                <Microscope size={24} />
              </div>
              <h4>Blood Tests</h4>
              <p>CBC, Lipid Panel, Liver Function, Kidney Function, Thyroid Tests</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon violet">
                <FileImage size={24} />
              </div>
              <h4>Imaging Reports</h4>
              <p>X-Ray, MRI, CT Scan, Ultrasound with AI image analysis</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon emerald">
                <Activity size={24} />
              </div>
              <h4>ECG & Cardio</h4>
              <p>ECG readings, Echo reports, Stress test results</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon amber">
                <Pill size={24} />
              </div>
              <h4>Prescriptions</h4>
              <p>Prescription analysis, drug interactions, dosage verification</p>
            </div>
          </div>
        </>
      ) : (
        /* Analysis Results */
        <div className="analysis-results">
          <div className="results-header">
            <div className="results-info">
              <h2>{analysis.reportType}</h2>
              <p>Analyzed on {analysis.date}</p>
            </div>
            <div className="results-actions">
              <button className="btn btn-secondary">
                <Download size={18} />
                Download Report
              </button>
              <button className="btn btn-secondary">
                <Share2 size={18} />
                Share with Doctor
              </button>
              <button className="btn btn-primary" onClick={() => setAnalysis(null)}>
                Analyze Another
              </button>
            </div>
          </div>

          {/* Overall Status */}
          <div className={`overall-status ${analysis.overallStatus}`}>
            <div className="status-icon">
              <CheckCircle size={32} />
            </div>
            <div className="status-content">
              <h3>Overall Status: Good</h3>
              <p>{analysis.summary}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="results-tabs">
            <button 
              className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
              onClick={() => setActiveTab('summary')}
            >
              Summary
            </button>
            <button 
              className={`tab ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              Detailed Findings
            </button>
            <button 
              className={`tab ${activeTab === 'recommendations' ? 'active' : ''}`}
              onClick={() => setActiveTab('recommendations')}
            >
              Recommendations
            </button>
            <button 
              className={`tab ${activeTab === 'ai-insights' ? 'active' : ''}`}
              onClick={() => setActiveTab('ai-insights')}
            >
              <Sparkles size={16} />
              AI Insights
            </button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'summary' && (
              <div className="findings-grid">
                {analysis.findings.map((finding, index) => (
                  <div key={index} className={`finding-card ${getStatusColor(finding.status)}`}>
                    <div className="finding-header">
                      <h4>{finding.parameter}</h4>
                      <span className={`status-badge ${getStatusColor(finding.status)}`}>
                        {getStatusIcon(finding.status)}
                        {finding.status.replace('-', ' ')}
                      </span>
                    </div>
                    <div className="finding-value">
                      <span className="value">{finding.value}</span>
                      <span className="range">Normal: {finding.normalRange}</span>
                    </div>
                    <p className="finding-interpretation">{finding.interpretation}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'details' && (
              <div className="details-table">
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Your Value</th>
                      <th>Normal Range</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analysis.findings.map((finding, index) => (
                      <tr key={index}>
                        <td>{finding.parameter}</td>
                        <td className="value-cell">{finding.value}</td>
                        <td>{finding.normalRange}</td>
                        <td>
                          <span className={`status-badge ${getStatusColor(finding.status)}`}>
                            {getStatusIcon(finding.status)}
                            {finding.status.replace('-', ' ')}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="recommendations-list">
                {analysis.recommendations.map((rec, index) => (
                  <div key={index} className={`recommendation-card ${rec.priority}`}>
                    <div className="rec-priority">
                      <span className={`priority-badge ${rec.priority}`}>
                        {rec.priority} priority
                      </span>
                    </div>
                    <div className="rec-content">
                      <h4>{rec.title}</h4>
                      <p>{rec.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'ai-insights' && (
              <div className="ai-insights-content">
                <div className="ai-header">
                  <div className="ai-badge">
                    <Sparkles size={20} />
                    AI Analysis by AIMMS
                  </div>
                </div>
                <div className="ai-text">
                  {analysis.aiInsights.split('\n').map((line, i) => {
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <h4 key={i}>{line.replace(/\*\*/g, '')}</h4>;
                    } else if (line.startsWith('**')) {
                      const parts = line.split('**');
                      return (
                        <p key={i}>
                          <strong>{parts[1]}</strong>
                          {parts[2]}
                        </p>
                      );
                    } else if (line.match(/^\d\./)) {
                      return <p key={i} className="list-item">{line}</p>;
                    } else if (line.startsWith('-')) {
                      return <p key={i} className="bullet-item">{line}</p>;
                    } else if (line.trim() === '') {
                      return <br key={i} />;
                    }
                    return <p key={i}>{line}</p>;
                  })}
                </div>
                <div className="consult-cta">
                  <Stethoscope size={24} />
                  <div>
                    <h4>Need more clarification?</h4>
                    <p>Chat with our AI doctors for personalized advice</p>
                  </div>
                  <button className="btn btn-primary">Consult AI Doctor</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportAnalyzer;

