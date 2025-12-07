import React, { useState } from 'react';
import { 
  Microscope, 
  Search, 
  MapPin, 
  Clock, 
  Star, 
  Calendar,
  CheckCircle,
  Filter,
  ChevronRight,
  Home,
  Building,
  Percent,
  FileText,
  ArrowRight
} from 'lucide-react';
import './LabBooking.css';

const testCategories = [
  { id: 'blood', name: 'Blood Tests', icon: '🩸', count: 45 },
  { id: 'urine', name: 'Urine Tests', icon: '🧪', count: 12 },
  { id: 'imaging', name: 'Imaging', icon: '🔬', count: 18 },
  { id: 'cardiac', name: 'Cardiac Tests', icon: '❤️', count: 8 },
  { id: 'hormone', name: 'Hormone Tests', icon: '⚗️', count: 15 },
  { id: 'allergy', name: 'Allergy Tests', icon: '🌿', count: 10 },
];

const popularTests = [
  { id: 1, name: 'Complete Blood Count (CBC)', price: 299, originalPrice: 450, discount: 34, turnaround: '24 hours', fasting: false },
  { id: 2, name: 'Lipid Profile', price: 499, originalPrice: 750, discount: 33, turnaround: '24 hours', fasting: true },
  { id: 3, name: 'Thyroid Profile (T3, T4, TSH)', price: 599, originalPrice: 900, discount: 33, turnaround: '24 hours', fasting: false },
  { id: 4, name: 'Liver Function Test (LFT)', price: 449, originalPrice: 650, discount: 31, turnaround: '24 hours', fasting: true },
  { id: 5, name: 'Kidney Function Test (KFT)', price: 399, originalPrice: 600, discount: 34, turnaround: '24 hours', fasting: false },
  { id: 6, name: 'HbA1c (Glycated Hemoglobin)', price: 349, originalPrice: 500, discount: 30, turnaround: '24 hours', fasting: false },
];

const nearbyLabs = [
  { id: 1, name: 'HealthFirst Diagnostics', rating: 4.8, reviews: 2340, distance: '0.5 km', homeCollection: true, timing: '7 AM - 9 PM' },
  { id: 2, name: 'MediLab Plus', rating: 4.6, reviews: 1890, distance: '1.2 km', homeCollection: true, timing: '24/7' },
  { id: 3, name: 'City Pathology Center', rating: 4.7, reviews: 3120, distance: '1.8 km', homeCollection: false, timing: '8 AM - 8 PM' },
];

const healthPackages = [
  { id: 1, name: 'Basic Health Checkup', tests: 45, price: 999, originalPrice: 2500, popular: true, category: 'all' },
  { id: 2, name: 'Comprehensive Health Package', tests: 78, price: 1999, originalPrice: 5000, popular: false, category: 'all' },
  { id: 3, name: 'Diabetes Care Package', tests: 25, price: 799, originalPrice: 1800, popular: false, category: 'blood' },
  { id: 4, name: 'Heart Health Package', tests: 32, price: 1499, originalPrice: 3500, popular: true, category: 'cardiac' },
  { id: 5, name: 'Women Health Package', tests: 35, price: 1299, originalPrice: 3000, popular: false, category: 'hormone' },
  { id: 6, name: 'Senior Citizen Package', tests: 60, price: 1799, originalPrice: 4500, popular: false, category: 'all' },
  { id: 7, name: 'Thyroid Profile Package', tests: 8, price: 599, originalPrice: 1200, popular: false, category: 'hormone' },
  { id: 8, name: 'Liver Function Package', tests: 12, price: 699, originalPrice: 1500, popular: false, category: 'blood' },
  { id: 9, name: 'Kidney Function Package', tests: 10, price: 649, originalPrice: 1400, popular: false, category: 'blood' },
  { id: 10, name: 'Complete Cardiac Package', tests: 18, price: 1499, originalPrice: 3500, popular: true, category: 'cardiac' },
];

function LabBooking() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cart, setCart] = useState([]);
  const [collectionType, setCollectionType] = useState('home');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [packageIndex, setPackageIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [packageFilter, setPackageFilter] = useState('all');

  const addToCart = (test) => {
    if (!cart.find(item => item.id === test.id)) {
      setCart([...cart, test]);
    }
  };

  const removeFromCart = (testId) => {
    setCart(cart.filter(item => item.id !== testId));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="lab-booking">
      <div className="page-header">
        <div>
          <h1>Book Lab Tests</h1>
          <p>Get tested at certified labs with home collection available</p>
        </div>
        {cart.length > 0 && (
          <div className="cart-summary">
            <span>{cart.length} tests selected</span>
            <span className="cart-total">₹{totalPrice.toLocaleString('en-IN')}</span>
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search for tests, packages, or health conditions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          className="filter-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} />
          Filters
        </button>
        {showFilters && (
          <div className="filters-panel">
            <h4>Filter Packages</h4>
            <div className="filter-group">
              <label>Category</label>
              <select 
                value={packageFilter}
                onChange={(e) => setPackageFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="blood">Blood Tests</option>
                <option value="cardiac">Cardiac Tests</option>
                <option value="hormone">Hormone Tests</option>
                <option value="imaging">Imaging</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Price Range</label>
              <select>
                <option>All Prices</option>
                <option>Under ₹1000</option>
                <option>₹1000 - ₹2000</option>
                <option>Above ₹2000</option>
              </select>
            </div>
            <button className="apply-filters-btn" onClick={() => setShowFilters(false)}>
              Apply Filters
            </button>
          </div>
        )}
      </div>

      {/* Collection Type */}
      <div className="collection-type">
        <button 
          className={`type-btn ${collectionType === 'home' ? 'active' : ''}`}
          onClick={() => setCollectionType('home')}
        >
          <Home size={18} />
          Home Collection
          <span className="free-badge">FREE</span>
        </button>
        <button 
          className={`type-btn ${collectionType === 'lab' ? 'active' : ''}`}
          onClick={() => setCollectionType('lab')}
        >
          <Building size={18} />
          Visit Lab
        </button>
      </div>

      {/* Test Categories */}
      <div className="categories-section">
        <h2>Test Categories</h2>
        <div className="categories-scroll">
          {testCategories.map((cat) => (
            <button
              key={cat.id}
              className={`category-chip ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span>{cat.name}</span>
              <span className="cat-count">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Health Packages */}
      <div className="packages-section">
        <div className="section-header">
          <h2>Health Packages</h2>
          <div className="package-controls">
            <button 
              className="package-nav-btn"
              onClick={() => setPackageIndex(Math.max(0, packageIndex - 1))}
              disabled={packageIndex === 0}
            >
              ←
            </button>
            <button className="view-all">View All <ChevronRight size={16} /></button>
            <button 
              className="package-nav-btn"
              onClick={() => setPackageIndex(Math.min(healthPackages.length - 1, packageIndex + 1))}
              disabled={packageIndex === healthPackages.length - 1}
            >
              →
            </button>
          </div>
        </div>
        <div className="packages-slider" style={{ transform: `translateX(-${packageIndex * 100}%)` }}>
          {healthPackages
            .filter(pkg => packageFilter === 'all' || pkg.category === packageFilter || selectedCategory === null || pkg.category === selectedCategory)
            .map((pkg) => (
            <div key={pkg.id} className="package-card">
              {pkg.popular && <span className="popular-tag">Popular</span>}
              <h3>{pkg.name}</h3>
              <p className="tests-count">Includes {pkg.tests} tests</p>
              <div className="package-pricing">
                <span className="current-price">₹{pkg.price.toLocaleString('en-IN')}</span>
                <span className="original-price">₹{pkg.originalPrice.toLocaleString('en-IN')}</span>
                <span className="discount-badge">
                  <Percent size={12} /> {Math.round((1 - pkg.price/pkg.originalPrice) * 100)}% OFF
                </span>
              </div>
              <button 
                className="book-btn" 
                onClick={() => {
                  setSelectedPackage(pkg);
                  addToCart(pkg);
                }}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
        {selectedPackage && (
          <div className="selected-package-info">
            <h4>Selected: {selectedPackage.name}</h4>
            <button 
              className="schedule-btn"
              onClick={() => {
                const date = prompt('Enter collection date (DD/MM/YYYY):');
                const time = prompt('Enter preferred time (HH:MM):');
                if (date && time) {
                  alert(`Collection scheduled for ${date} at ${time}. Our team will contact you soon.`);
                  setSelectedPackage(null);
                }
              }}
            >
              Schedule Collection
            </button>
          </div>
        )}
      </div>

      {/* Popular Tests */}
      <div className="tests-section">
        <div className="section-header">
          <h2>Popular Tests</h2>
          <button className="view-all">View All <ChevronRight size={16} /></button>
        </div>
        <div className="tests-list">
          {popularTests.map((test) => (
            <div key={test.id} className="test-card">
              <div className="test-info">
                <h4>{test.name}</h4>
                <div className="test-meta">
                  <span><Clock size={14} /> Reports in {test.turnaround}</span>
                  {test.fasting && <span className="fasting-tag">Fasting Required</span>}
                </div>
              </div>
              <div className="test-pricing">
                <div className="prices">
                  <span className="current">₹{test.price.toLocaleString('en-IN')}</span>
                  <span className="original">₹{test.originalPrice.toLocaleString('en-IN')}</span>
                </div>
                <span className="discount">{test.discount}% off</span>
              </div>
              <button 
                className={`add-btn ${cart.find(item => item.id === test.id) ? 'added' : ''}`}
                onClick={() => cart.find(item => item.id === test.id) ? removeFromCart(test.id) : addToCart(test)}
              >
                {cart.find(item => item.id === test.id) ? (
                  <><CheckCircle size={16} /> Added</>
                ) : (
                  'Add'
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Nearby Labs */}
      <div className="labs-section">
        <div className="section-header">
          <h2>Nearby Labs</h2>
          <button className="view-all">View All <ChevronRight size={16} /></button>
        </div>
        <div className="labs-list">
          {nearbyLabs.map((lab) => (
            <div key={lab.id} className="lab-card">
              <div className="lab-info">
                <h4>{lab.name}</h4>
                <div className="lab-meta">
                  <span className="rating"><Star size={14} /> {lab.rating} ({lab.reviews})</span>
                  <span><MapPin size={14} /> {lab.distance}</span>
                  <span><Clock size={14} /> {lab.timing}</span>
                </div>
                {lab.homeCollection && (
                  <span className="home-collection-badge">
                    <Home size={12} /> Home Collection Available
                  </span>
                )}
              </div>
              <button className="select-btn">Select</button>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart */}
      {cart.length > 0 && (
        <div className="floating-cart">
          <div className="cart-info">
            <span className="cart-count">{cart.length} tests</span>
            <span className="cart-price">₹{totalPrice.toLocaleString('en-IN')}</span>
          </div>
          <button 
            className="proceed-btn"
            onClick={() => {
              const date = prompt('Enter collection date (DD/MM/YYYY):');
              const time = prompt('Enter preferred time (HH:MM):');
              if (date && time) {
                alert(`Collection scheduled for ${date} at ${time}.\n\nTests: ${cart.map(t => t.name).join(', ')}\nTotal: ₹${totalPrice}\n\nOur team will contact you soon.`);
                setCart([]);
              }
            }}
          >
            <Calendar size={18} />
            Schedule Collection
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export default LabBooking;

