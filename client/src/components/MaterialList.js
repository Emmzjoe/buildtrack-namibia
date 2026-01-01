import React from 'react';
import './MaterialList.css';

function MaterialList({ materials, onMaterialClick, onAddToWatchlist }) {
  if (materials.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📦</span>
        <h3>No materials found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  const handleAddToWatchlist = (e, materialId, materialName, currentPrice) => {
    e.stopPropagation();
    console.log('MaterialList: handleAddToWatchlist called', { materialId, materialName, currentPrice, hasCallback: !!onAddToWatchlist });
    if (onAddToWatchlist) {
      onAddToWatchlist(materialId, materialName, currentPrice);
    } else {
      console.error('MaterialList: onAddToWatchlist callback is not defined!');
    }
  };

  return (
    <div className="material-list">
      {materials.map(material => (
        <div
          key={material.id}
          className="material-card"
        >
          <div className="material-header">
            <div onClick={() => onMaterialClick(material.id)} style={{cursor: 'pointer', flex: 1}}>
              <h3 className="material-name">{material.name}</h3>
              <span className="material-unit">{material.unit}</span>
            </div>
            <div className="price-range">
              <span className="price-tag">N${material.minPrice.toFixed(2)}</span>
              {material.savingsPercent > 0 && (
                <span className="savings-badge">Save {material.savingsPercent}%</span>
              )}
            </div>
            {onAddToWatchlist && (
              <button
                className="btn-watchlist"
                onClick={(e) => handleAddToWatchlist(e, material.id, material.name, material.minPrice)}
                title="Add to watchlist"
              >
                👁️
              </button>
            )}
          </div>

          <div onClick={() => onMaterialClick(material.id)} style={{cursor: 'pointer'}}>
            <p className="material-description">{material.description}</p>

            <div className="price-summary">
              <div className="price-stat">
                <span className="stat-label">Lowest Price</span>
                <span className="stat-value" style={{color: 'var(--success-green)'}}>
                  N${material.minPrice.toFixed(2)}
                </span>
              </div>
              <div className="price-stat">
                <span className="stat-label">Average Price</span>
                <span className="stat-value" style={{color: 'var(--warning-yellow)'}}>
                  N${material.avgPrice.toFixed(2)}
                </span>
              </div>
              <div className="price-stat">
                <span className="stat-label">Highest Price</span>
                <span className="stat-value" style={{color: 'var(--text-secondary)'}}>
                  N${material.maxPrice.toFixed(2)}
                </span>
              </div>
              <div className="price-stat">
                <span className="stat-label">Suppliers</span>
                <span className="stat-value">
                  {material.prices.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MaterialList;
