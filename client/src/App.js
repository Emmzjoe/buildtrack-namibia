import React, { useState, useEffect } from 'react';
import './App.css';
import MaterialList from './components/MaterialList';
import MaterialDetail from './components/MaterialDetail';
import Calculator from './components/Calculator';
import Dashboard from './pages/Dashboard';
import ProjectEstimator from './components/ProjectEstimator';
import PriceAlerts from './components/PriceAlerts';

const API_URL = 'http://localhost:3001/api';

function App() {
  const [view, setView] = useState('dashboard'); // dashboard, materials, calculator, estimator, alerts
  const [materials, setMaterials] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name'); // name, price-low, price-high, savings
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [materialsRes, suppliersRes, categoriesRes] = await Promise.all([
        fetch(`${API_URL}/materials`),
        fetch(`${API_URL}/suppliers`),
        fetch(`${API_URL}/categories`)
      ]);
      
      setMaterials(await materialsRes.json());
      setSuppliers(await suppliersRes.json());
      setCategories(await categoriesRes.json());
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = async (categoryId) => {
    setSelectedCategory(categoryId);
    try {
      const url = categoryId 
        ? `${API_URL}/materials?category=${categoryId}`
        : `${API_URL}/materials`;
      const res = await fetch(url);
      setMaterials(await res.json());
    } catch (error) {
      console.error('Error filtering materials:', error);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    try {
      const url = query 
        ? `${API_URL}/materials?search=${encodeURIComponent(query)}`
        : `${API_URL}/materials`;
      const res = await fetch(url);
      setMaterials(await res.json());
    } catch (error) {
      console.error('Error searching materials:', error);
    }
  };

  const handleMaterialClick = async (materialId) => {
    try {
      const res = await fetch(`${API_URL}/materials/${materialId}`);
      const material = await res.json();
      setSelectedMaterial(material);
      setView('detail');
    } catch (error) {
      console.error('Error fetching material details:', error);
    }
  };

  const handleAddToWatchlist = (materialId, materialName, currentPrice) => {
    console.log('Adding to watchlist:', { materialId, materialName, currentPrice });

    // Get existing watchlist
    const savedWatchlist = localStorage.getItem('buildtrack_watchlist');
    const watchlist = savedWatchlist ? JSON.parse(savedWatchlist) : [];

    // Check if already in watchlist
    if (watchlist.some(item => item.materialId === materialId)) {
      alert(`${materialName} is already in your watchlist!`);
      return;
    }

    // Add to watchlist with default alert settings (alert when price drops below current)
    const newItem = {
      id: `watch_${Date.now()}`,
      materialId: materialId,
      materialName: materialName,
      targetPrice: currentPrice * 0.95, // Default: alert when 5% cheaper
      alertType: 'below',
      currentPrice: currentPrice,
      addedDate: new Date().toISOString(),
      lastTriggered: null
    };

    const updatedWatchlist = [...watchlist, newItem];
    localStorage.setItem('buildtrack_watchlist', JSON.stringify(updatedWatchlist));

    console.log('Updated watchlist:', updatedWatchlist);

    alert(`✓ ${materialName} added to watchlist!\n\nYou'll be notified when the price drops below N$${newItem.targetPrice.toFixed(2)}\n\nView your watchlist in the Price Alerts tab.`);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo">
              <span className="logo-icon">🏗️</span>
              <span className="logo-text">BuildTrack</span>
            </div>
            <div className="logo-subtitle">Namibia Construction Price Intelligence</div>
          </div>
          
          <nav className="main-nav">
            <button
              className={`nav-btn ${view === 'dashboard' ? 'active' : ''}`}
              onClick={() => setView('dashboard')}
            >
              Dashboard
            </button>
            <button
              className={`nav-btn ${view === 'materials' ? 'active' : ''}`}
              onClick={() => setView('materials')}
            >
              Materials
            </button>
            <button
              className={`nav-btn ${view === 'estimator' ? 'active' : ''}`}
              onClick={() => setView('estimator')}
            >
              Project Estimator
            </button>
            <button
              className={`nav-btn ${view === 'alerts' ? 'active' : ''}`}
              onClick={() => setView('alerts')}
            >
              Price Alerts
            </button>
            <button
              className={`nav-btn ${view === 'calculator' ? 'active' : ''}`}
              onClick={() => setView('calculator')}
            >
              Calculator
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading construction data...</p>
          </div>
        ) : (
          <>
            {view === 'dashboard' && (
              <Dashboard 
                materials={materials}
                suppliers={suppliers}
                categories={categories}
                onMaterialClick={handleMaterialClick}
                onViewMaterials={() => setView('materials')}
              />
            )}
            
            {view === 'materials' && (
              <div className="materials-view">
                <div className="materials-header">
                  <h1>Material Prices</h1>
                  <div className="search-filters">
                    <input
                      type="text"
                      placeholder="Search materials..."
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="search-input"
                    />
                    <select
                      value={selectedCategory || ''}
                      onChange={(e) => handleCategoryFilter(e.target.value || null)}
                      className="category-select"
                    >
                      <option value="">All Categories</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                          {cat.icon} {cat.name}
                        </option>
                      ))}
                    </select>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="sort-select"
                    >
                      <option value="name">Sort by Name</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="savings">Highest Savings</option>
                    </select>
                  </div>
                  <div className="price-filter">
                    <label>Price Range:</label>
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
                      className="price-input"
                    />
                    <span>-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
                      className="price-input"
                    />
                    {(priceRange.min || priceRange.max) && (
                      <button
                        onClick={() => setPriceRange({min: '', max: ''})}
                        className="clear-filter-btn"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
                <MaterialList
                  materials={(() => {
                    let filtered = [...materials];

                    // Apply price range filter
                    if (priceRange.min) {
                      filtered = filtered.filter(m => m.minPrice >= parseFloat(priceRange.min));
                    }
                    if (priceRange.max) {
                      filtered = filtered.filter(m => m.minPrice <= parseFloat(priceRange.max));
                    }

                    // Apply sorting
                    switch (sortBy) {
                      case 'price-low':
                        filtered.sort((a, b) => a.minPrice - b.minPrice);
                        break;
                      case 'price-high':
                        filtered.sort((a, b) => b.minPrice - a.minPrice);
                        break;
                      case 'savings':
                        filtered.sort((a, b) => b.savingsPercent - a.savingsPercent);
                        break;
                      case 'name':
                      default:
                        filtered.sort((a, b) => a.name.localeCompare(b.name));
                        break;
                    }

                    return filtered;
                  })()}
                  onMaterialClick={handleMaterialClick}
                  onAddToWatchlist={handleAddToWatchlist}
                />
              </div>
            )}
            
            {view === 'detail' && selectedMaterial && (
              <MaterialDetail
                material={selectedMaterial}
                onBack={() => setView('materials')}
              />
            )}

            {view === 'estimator' && (
              <ProjectEstimator
                materials={materials}
                suppliers={suppliers}
              />
            )}

            {view === 'alerts' && (
              <PriceAlerts
                materials={materials}
                onMaterialClick={handleMaterialClick}
              />
            )}

            {view === 'calculator' && (
              <Calculator materials={materials} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>BuildTrack © 2024 | Powered by Ketu Kakahala Trading Enterprises</p>
        <p className="footer-note">Sample data for demonstration purposes</p>
      </footer>
    </div>
  );
}

export default App;
