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
  const [recordsList, setRecordsList] = useState(records);

  return (
    <div className="health-records">
      <div className="page-header">
        <div>
          <h1>Health Records</h1>
          <p>Securely store and manage all your medical documents</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx';
            input.onchange = (e) => {
              const file = e.target.files[0];
              if (file) {
                const newRecord = {
                  id: recordsList.length + 1,
                  name: file.name,
                  type: file.type.includes('pdf') ? 'Document' : 'Image',
                  date: new Date().toISOString().split('T')[0],
                  size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
                  category: 'other'
                };
                setRecordsList([newRecord, ...recordsList]);
                alert('Record uploaded successfully!');
              }
            };
            input.click();
          }}
        >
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
            {recordsList
              .filter(record => {
                const matchesCategory = selectedCategory === 'all' || record.category === selectedCategory;
                const matchesSearch = searchTerm === '' || record.name.toLowerCase().includes(searchTerm.toLowerCase());
                return matchesCategory && matchesSearch;
              })
              .map((record) => (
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
                  <button 
                    className="action-btn" 
                    title="View"
                    onClick={() => alert(`Viewing: ${record.name}\n\nThis would open the document viewer.`)}
                  >
                    <Eye size={18} />
                  </button>
                  <button 
                    className="action-btn" 
                    title="Download"
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = '#'; // In production, use actual file URL
                      link.download = record.name;
                      link.click();
                      alert(`Downloading: ${record.name}`);
                    }}
                  >
                    <Download size={18} />
                  </button>
                  <button 
                    className="action-btn" 
                    title="Share"
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: record.name,
                          text: `Health Record: ${record.name}`
                        });
                      } else {
                        alert(`Sharing: ${record.name}\n\nShare link copied to clipboard.`);
                      }
                    }}
                  >
                    <Share2 size={18} />
                  </button>
                  <button 
                    className="action-btn danger" 
                    title="Delete"
                    onClick={() => {
                      if (window.confirm(`Delete ${record.name}?`)) {
                        setRecordsList(recordsList.filter(r => r.id !== record.id));
                      }
                    }}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Upload */}
          <div className="quick-upload">
            <div 
              className="upload-zone"
              onClick={() => {
                const input = document.createElement('input');
                input.type = 'file';
                input.multiple = true;
                input.accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx';
                input.onchange = (e) => {
                  Array.from(e.target.files).forEach(file => {
                    const newRecord = {
                      id: recordsList.length + 1,
                      name: file.name,
                      type: file.type.includes('pdf') ? 'Document' : 'Image',
                      date: new Date().toISOString().split('T')[0],
                      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
                      category: 'other'
                    };
                    setRecordsList([newRecord, ...recordsList]);
                  });
                  alert('Records uploaded successfully!');
                };
                input.click();
              }}
            >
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

