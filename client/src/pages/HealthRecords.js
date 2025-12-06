import React, { useState } from 'react';
import { 
  FolderOpen, 
  FileText, 
  Upload, 
  Download,
  Search,
  Filter,
  Calendar,
  Tag,
  Eye,
  Trash2,
  Share2,
  Plus
} from 'lucide-react';
import './HealthRecords.css';

const records = [
  { id: 1, name: 'Blood Test Report - Dec 2024', type: 'Lab Report', date: '2024-12-01', size: '1.2 MB', category: 'blood' },
  { id: 2, name: 'Chest X-Ray', type: 'Imaging', date: '2024-11-15', size: '4.5 MB', category: 'imaging' },
  { id: 3, name: 'Annual Physical Exam', type: 'Doctor Visit', date: '2024-11-01', size: '856 KB', category: 'visit' },
  { id: 4, name: 'Prescription - Metformin', type: 'Prescription', date: '2024-10-20', size: '234 KB', category: 'prescription' },
  { id: 5, name: 'Vaccination Record', type: 'Immunization', date: '2024-09-15', size: '156 KB', category: 'vaccine' },
  { id: 6, name: 'ECG Report', type: 'Cardiac', date: '2024-08-10', size: '2.1 MB', category: 'cardiac' },
];

const categories = [
  { id: 'all', name: 'All Records', count: 24 },
  { id: 'blood', name: 'Lab Reports', count: 8 },
  { id: 'imaging', name: 'Imaging', count: 5 },
  { id: 'visit', name: 'Doctor Visits', count: 6 },
  { id: 'prescription', name: 'Prescriptions', count: 3 },
  { id: 'vaccine', name: 'Vaccinations', count: 2 },
];

function HealthRecords() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="health-records">
      <div className="page-header">
        <div>
          <h1>Health Records</h1>
          <p>Securely store and manage all your medical documents</p>
        </div>
        <button className="btn btn-primary">
          <Upload size={20} />
          Upload Record
        </button>
      </div>

      <div className="records-layout">
        {/* Sidebar */}
        <div className="records-sidebar">
          <div className="sidebar-section">
            <h3>Categories</h3>
            <div className="category-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <FolderOpen size={18} />
                  <span>{cat.name}</span>
                  <span className="count">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Storage</h3>
            <div className="storage-info">
              <div className="storage-bar">
                <div className="storage-used" style={{ width: '35%' }} />
              </div>
              <p>3.5 GB of 10 GB used</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="records-main">
          {/* Search & Filter */}
          <div className="records-toolbar">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="filter-btn">
              <Filter size={18} />
              Filter
            </button>
          </div>

          {/* Records List */}
          <div className="records-list">
            {records.map((record) => (
              <div key={record.id} className="record-card">
                <div className="record-icon">
                  <FileText size={24} />
                </div>
                <div className="record-info">
                  <h4>{record.name}</h4>
                  <div className="record-meta">
                    <span><Tag size={14} /> {record.type}</span>
                    <span><Calendar size={14} /> {record.date}</span>
                    <span>{record.size}</span>
                  </div>
                </div>
                <div className="record-actions">
                  <button className="action-btn" title="View">
                    <Eye size={18} />
                  </button>
                  <button className="action-btn" title="Download">
                    <Download size={18} />
                  </button>
                  <button className="action-btn" title="Share">
                    <Share2 size={18} />
                  </button>
                  <button className="action-btn danger" title="Delete">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Upload */}
          <div className="quick-upload">
            <div className="upload-zone">
              <Plus size={32} />
              <p>Drop files here or click to upload</p>
              <span>Supports PDF, JPG, PNG, DOCX</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HealthRecords;

