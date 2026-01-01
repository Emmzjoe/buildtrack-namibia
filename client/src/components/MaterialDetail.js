import React from 'react';
import './MaterialDetail.css';
import { exportMaterialComparisonToPDF } from '../utils/pdfExport';

function MaterialDetail({ material, onBack }) {
  const sortedPrices = [...material.prices].sort((a, b) => a.price - b.price);
  const bestPrice = sortedPrices[0];
  
  return (
    <div className="material-detail" style={{animation: 'fadeIn 0.3s'}}>
      <div className="detail-actions">
        <button className="back-btn" onClick={onBack}>
          ← Back to Materials
        </button>
        <button
          className="export-btn"
          onClick={() => exportMaterialComparisonToPDF(material)}
        >
          📄 Export to PDF
        </button>
      </div>
      
      <div className="detail-header">
        <div>
          <span className="category-badge">{material.category.icon} {material.category.name}</span>
          <h1 className="detail-title">{material.name}</h1>
          <p className="detail-description">{material.description}</p>
          <span className="detail-unit">Price per {material.unit}</span>
        </div>
        <div className="best-deal-card">
          <div className="best-deal-label">Best Price</div>
          <div className="best-deal-price">N${bestPrice.price.toFixed(2)}</div>
          <div className="best-deal-supplier">{bestPrice.supplier.name}</div>
          <div className="best-deal-location">{bestPrice.supplier.location}</div>
        </div>
      </div>
      
      <div className="detail-grid">
        {/* Price Comparison */}
        <div className="detail-section">
          <h2 className="section-title">Price Comparison</h2>
          <div className="price-comparison">
            {sortedPrices.map((price, index) => {
              const percentDiff = ((price.price - bestPrice.price) / bestPrice.price * 100).toFixed(1);
              const isLowest = index === 0;
              
              return (
                <div key={price.supplier_id} className={`supplier-price-card ${isLowest ? 'best-price' : ''}`}>
                  <div className="supplier-price-header">
                    <div>
                      <div className="supplier-name">{price.supplier.name}</div>
                      <div className="supplier-location">{price.supplier.location}</div>
                    </div>
                    {isLowest && <span className="best-badge">BEST PRICE</span>}
                  </div>
                  <div className="supplier-price-body">
                    <div className="supplier-price">N${price.price.toFixed(2)}</div>
                    {!isLowest && (
                      <div className="price-difference">+N${(price.price - bestPrice.price).toFixed(2)} ({percentDiff}% more)</div>
                    )}
                  </div>
                  <div className="supplier-contact">{price.supplier.contact}</div>
                  <div className="price-updated">Updated: {new Date(price.updated).toLocaleDateString()}</div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Price History */}
        <div className="detail-section">
          <h2 className="section-title">Price History (6 Months)</h2>
          <div className="price-history-chart">
            {material.history.map((point, index) => {
              const maxPrice = Math.max(...material.history.map(p => p.price));
              const heightPercent = (point.price / maxPrice) * 100;
              
              return (
                <div key={index} className="chart-bar-container">
                  <div className="chart-bar-label">N${point.price}</div>
                  <div className="chart-bar-wrapper">
                    <div 
                      className="chart-bar"
                      style={{height: `${heightPercent}%`}}
                    >
                      <div className="chart-bar-tooltip">
                        <div>{point.month}</div>
                        <div>N${point.price}</div>
                      </div>
                    </div>
                  </div>
                  <div className="chart-bar-month">{point.month.split(' ')[0]}</div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Savings Calculator */}
        <div className="detail-section">
          <h2 className="section-title">Bulk Purchase Savings</h2>
          <div className="savings-calculator">
            {[10, 50, 100, 500].map(qty => {
              const bestTotal = bestPrice.price * qty;
              const worstTotal = sortedPrices[sortedPrices.length - 1].price * qty;
              const savings = worstTotal - bestTotal;
              
              return (
                <div key={qty} className="savings-row">
                  <div className="savings-qty">{qty} {material.unit}s</div>
                  <div className="savings-prices">
                    <div className="savings-best">
                      Best: <span>N${bestTotal.toFixed(2)}</span>
                    </div>
                    <div className="savings-worst">
                      Worst: <span>N${worstTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="savings-amount">
                    Save: <span>N${savings.toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MaterialDetail;
