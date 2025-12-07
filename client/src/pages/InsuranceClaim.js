import React, { useState } from 'react';
import { 
  Shield, 
  FileText, 
  Upload, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  ChevronRight,
  Plus,
  DollarSign,
  Calendar,
  Building,
  Sparkles,
  Download,
  MessageCircle,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import './InsuranceClaim.css';

const insurancePolicies = [
  { 
    id: 1, 
    provider: 'HealthGuard Insurance', 
    policyNumber: 'HG-2024-789456',
    type: 'Comprehensive Health',
    coverage: 500000,
    validTill: '2025-12-31',
    status: 'active'
  },
  { 
    id: 2, 
    provider: 'MediCare Plus', 
    policyNumber: 'MC-2024-123789',
    type: 'Critical Illness',
    coverage: 1000000,
    validTill: '2025-06-30',
    status: 'active'
  },
];

const recentClaims = [
  { 
    id: 'CLM-2024-001', 
    type: 'Hospitalization',
    amount: 45000,
    date: '2024-11-15',
    status: 'approved',
    hospital: 'City General Hospital'
  },
  { 
    id: 'CLM-2024-002', 
    type: 'Lab Tests',
    amount: 5500,
    date: '2024-11-28',
    status: 'processing',
    hospital: 'HealthFirst Diagnostics'
  },
  { 
    id: 'CLM-2024-003', 
    type: 'Consultation',
    amount: 2000,
    date: '2024-12-01',
    status: 'pending',
    hospital: 'Dr. Smith Clinic'
  },
];

const claimSteps = [
  { step: 1, title: 'Upload Documents', desc: 'Bills, prescriptions, discharge summary' },
  { step: 2, title: 'AI Verification', desc: 'Automatic document verification' },
  { step: 3, title: 'Submit Claim', desc: 'One-click submission to insurer' },
  { step: 4, title: 'Track Status', desc: 'Real-time claim tracking' },
];

function InsuranceClaim() {
  const [activeTab, setActiveTab] = useState('claims');
  const [showNewClaim, setShowNewClaim] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'processing': return 'warning';
      case 'pending': return 'info';
      case 'rejected': return 'danger';
      default: return 'info';
    }
  };

  return (
    <div className="insurance-claim" style={{ minHeight: '100vh', width: '100%' }}>
      <div className="page-header">
        <div>
          <h1>Insurance Claim Assistant</h1>
          <p>AI-powered claim filing and tracking made simple</p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            const type = prompt('Enter claim type (Hospitalization/Lab Tests/Consultation):');
            const amount = prompt('Enter claim amount (₹):');
            if (type && amount) {
              alert(`New claim filed:\nType: ${type}\nAmount: ₹${amount}\n\nYour claim is being processed.`);
            }
          }}
        >
          <Plus size={18} />
          File New Claim
        </button>
      </div>

      {/* AI Assistant Banner */}
      <div className="ai-assistant-banner">
        <div className="ai-icon">
          <Sparkles size={28} />
        </div>
        <div className="ai-content">
          <h3>AI Claim Assistant</h3>
          <p>Our AI can help you file claims correctly, verify documents, and maximize your reimbursement.</p>
        </div>
        <button 
          className="chat-btn"
          onClick={() => alert('AI Chat Assistant\n\nThis feature will help you:\n- File claims correctly\n- Verify documents\n- Maximize reimbursement\n\nFeature coming soon!')}
        >
          <MessageCircle size={18} />
          Chat with AI
        </button>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'claims' ? 'active' : ''}`}
          onClick={() => setActiveTab('claims')}
        >
          My Claims
        </button>
        <button 
          className={`tab ${activeTab === 'policies' ? 'active' : ''}`}
          onClick={() => setActiveTab('policies')}
        >
          My Policies
        </button>
        <button 
          className={`tab ${activeTab === 'documents' ? 'active' : ''}`}
          onClick={() => setActiveTab('documents')}
        >
          Documents
        </button>
      </div>

      {activeTab === 'claims' && (
        <>
          {/* Claim Stats */}
          <div className="claim-stats">
            <div className="stat-card">
              <div className="stat-icon success">
                <CheckCircle size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-value">₹{(45000).toLocaleString('en-IN')}</span>
                <span className="stat-label">Total Claimed</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon warning">
                <Clock size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-value">₹{(7500).toLocaleString('en-IN')}</span>
                <span className="stat-label">In Processing</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon primary">
                <DollarSign size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-value">₹{(455000).toLocaleString('en-IN')}</span>
                <span className="stat-label">Available Coverage</span>
              </div>
            </div>
          </div>

          {/* Claims List */}
          <div className="claims-section">
            <h2>Recent Claims</h2>
            <div className="claims-list">
              {recentClaims.map((claim) => (
                <div key={claim.id} className="claim-card">
                  <div className="claim-main">
                    <div className="claim-icon">
                      <FileText size={20} />
                    </div>
                    <div className="claim-info">
                      <div className="claim-header">
                        <h4>{claim.type}</h4>
                        <span className={`status-badge ${getStatusColor(claim.status)}`}>
                          {claim.status === 'approved' && <CheckCircle size={12} />}
                          {claim.status === 'processing' && <Clock size={12} />}
                          {claim.status === 'pending' && <AlertCircle size={12} />}
                          {claim.status}
                        </span>
                      </div>
                      <div className="claim-meta">
                        <span><Building size={14} /> {claim.hospital}</span>
                        <span><Calendar size={14} /> {claim.date}</span>
                        <span>ID: {claim.id}</span>
                      </div>
                    </div>
                  </div>
                  <div className="claim-amount">
                    <span className="amount">₹{claim.amount.toLocaleString('en-IN')}</span>
                    <button 
                      className="view-btn"
                      onClick={() => alert(`Claim Details:\n\nID: ${claim.id}\nType: ${claim.type}\nAmount: ₹${claim.amount}\nDate: ${claim.date}\nHospital: ${claim.hospital}\nStatus: ${claim.status}`)}
                    >
                      View Details <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'policies' && (
        <div className="policies-section">
          <h2>My Insurance Policies</h2>
          <div className="policies-list">
            {insurancePolicies.map((policy) => (
              <div key={policy.id} className="policy-card">
                <div className="policy-header">
                  <div className="provider-logo">
                    <Shield size={24} />
                  </div>
                  <div className="provider-info">
                    <h3>{policy.provider}</h3>
                    <span className="policy-number">{policy.policyNumber}</span>
                  </div>
                  <span className={`status-badge ${policy.status === 'active' ? 'success' : 'danger'}`}>
                    {policy.status}
                  </span>
                </div>
                <div className="policy-details">
                  <div className="detail-item">
                    <span className="label">Plan Type</span>
                    <span className="value">{policy.type}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Sum Insured</span>
                    <span className="value">₹{policy.coverage.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Valid Till</span>
                    <span className="value">{policy.validTill}</span>
                  </div>
                </div>
                <div className="policy-actions">
                  <button className="action-btn">
                    <Download size={16} /> Download Card
                  </button>
                  <button className="action-btn">
                    <FileText size={16} /> View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="add-policy-btn">
            <Plus size={18} />
            Add New Policy
          </button>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="documents-section">
          <h2>Claim Documents</h2>
          <div className="upload-zone">
            <Upload size={40} />
            <h4>Upload Documents</h4>
            <p>Drag and drop or click to upload bills, prescriptions, discharge summary</p>
            <span>Supports PDF, JPG, PNG (Max 10MB each)</span>
          </div>
          <div className="ai-scan-info">
            <Sparkles size={20} />
            <div>
              <h4>AI Document Scanner</h4>
              <p>Our AI will automatically extract relevant information from your documents</p>
            </div>
          </div>
        </div>
      )}

      {/* How It Works */}
      <div className="how-it-works">
        <h2>How AI Claim Filing Works</h2>
        <div className="steps-grid">
          {claimSteps.map((item) => (
            <div key={item.step} className="step-card">
              <div className="step-number">{item.step}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              {item.step < 4 && <ArrowRight className="step-arrow" size={20} />}
            </div>
          ))}
        </div>
      </div>

      {/* Help Section */}
      <div className="help-section">
        <HelpCircle size={24} />
        <div>
          <h4>Need Help with Claims?</h4>
          <p>Our AI assistant is available 24/7 to help you with any claim-related queries</p>
        </div>
        <button className="help-btn">Get Help</button>
      </div>
    </div>
  );
}

export default InsuranceClaim;

