import React from 'react';
import './Dashboard.css';

function Dashboard({ materials, suppliers, categories, onMaterialClick, onViewMaterials }) {
  // Calculate statistics
  const totalMaterials = materials.length;
  const totalSuppliers = suppliers.length;
  
  // Find materials with best savings
  const topSavings = [...materials]
    .sort((a, b) => b.savingsPercent - a.savingsPercent)
    .slice(0, 5);
  
  // Find cheapest materials
  const cheapestMaterials = [...materials]
    .sort((a, b) => a.minPrice - b.minPrice)
    .slice(0, 5);

  // Category breakdown
  const categoryStats = categories.map(cat => {
    const catMaterials = materials.filter(m => m.category_id === cat.id);
    return {
      ...cat,
      count: catMaterials.length,
      avgSavings: catMaterials.length > 0 
        ? Math.round(catMaterials.reduce((sum, m) => sum + m.savingsPercent, 0) / catMaterials.length)
        : 0
    };
  }).filter(cat => cat.count > 0);

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <h1 className="dashboard-title">Namibia's Construction Price Intelligence</h1>
        <p className="dashboard-subtitle">
          Compare prices from {totalSuppliers} suppliers across {totalMaterials} construction materials
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-value">{totalMaterials}</div>
          <div className="stat-label">Materials Tracked</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏪</div>
          <div className="stat-value">{totalSuppliers}</div>
          <div className="stat-label">Suppliers</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-value">
            {Math.round(materials.reduce((sum, m) => sum + m.savingsPercent, 0) / materials.length)}%
          </div>
          <div className="stat-label">Avg. Savings</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-value">{categories.length}</div>
          <div className="stat-label">Categories</div>
        </div>
      </div>

      <div className="dashboard-sections">
        {/* Top Savings */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>🔥 Best Savings Opportunities</h2>
            <p>Materials where choosing the right supplier saves the most</p>
          </div>
          <div className="savings-list">
            {topSavings.map(material => (
              <div 
                key={material.id} 
                className="savings-item"
                onClick={() => onMaterialClick(material.id)}
              >
                <div className="savings-item-info">
                  <div className="savings-item-name">{material.name}</div>
                  <div className="savings-item-unit">{material.unit}</div>
                </div>
                <div className="savings-item-value">
                  <div className="savings-percent">{material.savingsPercent}%</div>
                  <div className="savings-amount">
                    Save N${(material.maxPrice - material.minPrice).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>📋 Browse by Category</h2>
            <p>Explore materials organized by construction category</p>
          </div>
          <div className="category-grid">
            {categoryStats.map(cat => (
              <div key={cat.id} className="category-card">
                <div className="category-icon">{cat.icon}</div>
                <div className="category-name">{cat.name}</div>
                <div className="category-stats">
                  <span>{cat.count} items</span>
                  <span className="category-savings">{cat.avgSavings}% avg savings</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cheapest Materials */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>💵 Budget-Friendly Options</h2>
            <p>Most affordable materials right now</p>
          </div>
          <div className="cheap-materials-list">
            {cheapestMaterials.map(material => (
              <div 
                key={material.id}
                className="cheap-material-item"
                onClick={() => onMaterialClick(material.id)}
              >
                <div className="cheap-material-info">
                  <div className="cheap-material-name">{material.name}</div>
                  <div className="cheap-material-unit">per {material.unit}</div>
                </div>
                <div className="cheap-material-price">N${material.minPrice.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-cta">
        <h2>Ready to find the best prices?</h2>
        <p>Browse all materials and start comparing prices across suppliers</p>
        <button className="cta-button" onClick={onViewMaterials}>
          View All Materials →
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
