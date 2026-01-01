import React, { useState, useEffect } from 'react';
import './PriceAlerts.css';

function PriceAlerts({ materials, onMaterialClick }) {
  const [watchlist, setWatchlist] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMaterialId, setSelectedMaterialId] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [alertType, setAlertType] = useState('below'); // below or above
  const [notificationFilter, setNotificationFilter] = useState('all'); // all, triggered, pending

  // Load watchlist and alerts from localStorage on mount
  useEffect(() => {
    const savedWatchlist = localStorage.getItem('buildtrack_watchlist');
    const savedAlerts = localStorage.getItem('buildtrack_alerts');

    if (savedWatchlist) {
      setWatchlist(JSON.parse(savedWatchlist));
    }
    if (savedAlerts) {
      setAlerts(JSON.parse(savedAlerts));
    }
  }, []);

  // Check for price alerts whenever materials update
  useEffect(() => {
    if (materials.length > 0 && watchlist.length > 0) {
      checkPriceAlerts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [materials, watchlist]);

  const checkPriceAlerts = () => {
    const newAlerts = [];
    const now = new Date().toISOString();

    watchlist.forEach(item => {
      const material = materials.find(m => m.id == item.materialId); // Use == for type coercion
      if (!material) return;

      const currentPrice = material.minPrice;
      let triggered = false;

      if (item.alertType === 'below' && currentPrice <= item.targetPrice) {
        triggered = true;
      } else if (item.alertType === 'above' && currentPrice >= item.targetPrice) {
        triggered = true;
      }

      if (triggered && !item.lastTriggered) {
        newAlerts.push({
          id: `alert_${Date.now()}_${item.id}`,
          watchlistItemId: item.id,
          materialId: item.materialId,
          materialName: material.name,
          message: `${material.name} is now N$${currentPrice.toFixed(2)} (${item.alertType === 'below' ? 'below' : 'above'} your target of N$${item.targetPrice.toFixed(2)})`,
          timestamp: now,
          read: false
        });

        // Update watchlist item to mark as triggered
        item.lastTriggered = now;
      }
    });

    if (newAlerts.length > 0) {
      const updatedAlerts = [...alerts, ...newAlerts];
      setAlerts(updatedAlerts);
      localStorage.setItem('buildtrack_alerts', JSON.stringify(updatedAlerts));

      const updatedWatchlist = [...watchlist];
      setWatchlist(updatedWatchlist);
      localStorage.setItem('buildtrack_watchlist', JSON.stringify(updatedWatchlist));
    }
  };

  const addToWatchlist = () => {
    if (!selectedMaterialId || !targetPrice) {
      alert('Please select a material and enter a target price');
      return;
    }

    console.log('Looking for material with id:', selectedMaterialId, 'Type:', typeof selectedMaterialId);
    console.log('Available materials:', materials.map(m => ({ id: m.id, name: m.name })));

    const material = materials.find(m => m.id == selectedMaterialId); // Use == instead of === to handle type coercion
    if (!material) {
      alert('Material not found. ID: ' + selectedMaterialId);
      return;
    }

    const newItem = {
      id: `watch_${Date.now()}`,
      materialId: selectedMaterialId,
      materialName: material.name,
      targetPrice: parseFloat(targetPrice),
      alertType: alertType,
      currentPrice: material.minPrice,
      addedDate: new Date().toISOString(),
      lastTriggered: null
    };

    const updatedWatchlist = [...watchlist, newItem];
    setWatchlist(updatedWatchlist);
    localStorage.setItem('buildtrack_watchlist', JSON.stringify(updatedWatchlist));

    console.log('Added to watchlist:', newItem);

    // Reset form
    setSelectedMaterialId('');
    setTargetPrice('');
    setAlertType('below');
    setShowAddModal(false);

    alert(`✓ ${material.name} added to watchlist!`);
  };

  const removeFromWatchlist = (itemId) => {
    const updatedWatchlist = watchlist.filter(item => item.id !== itemId);
    setWatchlist(updatedWatchlist);
    localStorage.setItem('buildtrack_watchlist', JSON.stringify(updatedWatchlist));
  };

  const markAlertAsRead = (alertId) => {
    const updatedAlerts = alerts.map(alert =>
      alert.id === alertId ? { ...alert, read: true } : alert
    );
    setAlerts(updatedAlerts);
    localStorage.setItem('buildtrack_alerts', JSON.stringify(updatedAlerts));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
    localStorage.removeItem('buildtrack_alerts');
  };

  const getWatchlistWithCurrentPrices = () => {
    return watchlist.map(item => {
      const material = materials.find(m => m.id == item.materialId); // Use == for type coercion
      return {
        ...item,
        currentPrice: material ? material.minPrice : item.currentPrice,
        priceChange: material ? material.minPrice - item.currentPrice : 0,
        material: material
      };
    });
  };

  const unreadCount = alerts.filter(a => !a.read).length;
  const watchlistWithPrices = getWatchlistWithCurrentPrices();

  const filteredAlerts = alerts.filter(alert => {
    if (notificationFilter === 'all') return true;
    if (notificationFilter === 'triggered') return !alert.read;
    return false;
  });

  return (
    <div className="price-alerts">
      {/* Header */}
      <div className="alerts-header">
        <div>
          <h1>Price Alerts & Watchlist</h1>
          <p>Track material prices and get notified when they hit your target</p>
        </div>
        <button className="btn-add-alert" onClick={() => setShowAddModal(true)}>
          + Add Price Alert
        </button>
      </div>

      {/* Notifications Section */}
      <div className="notifications-section">
        <div className="section-header">
          <h2>
            Notifications {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </h2>
          <div className="notification-actions">
            <select
              value={notificationFilter}
              onChange={(e) => setNotificationFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Notifications</option>
              <option value="triggered">Unread Only</option>
            </select>
            {alerts.length > 0 && (
              <button className="btn-clear-alerts" onClick={clearAllAlerts}>
                Clear All
              </button>
            )}
          </div>
        </div>

        {filteredAlerts.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🔔</span>
            <p>No notifications yet</p>
            <small>You'll be notified when tracked materials hit your target prices</small>
          </div>
        ) : (
          <div className="notifications-list">
            {filteredAlerts.map(alert => (
              <div key={alert.id} className={`notification-item ${alert.read ? 'read' : 'unread'}`}>
                <div className="notification-icon">
                  {alert.read ? '✓' : '🔔'}
                </div>
                <div className="notification-content">
                  <div className="notification-message">{alert.message}</div>
                  <div className="notification-time">
                    {new Date(alert.timestamp).toLocaleString()}
                  </div>
                </div>
                {!alert.read && (
                  <button
                    className="btn-mark-read"
                    onClick={() => markAlertAsRead(alert.id)}
                  >
                    Mark Read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Watchlist Section */}
      <div className="watchlist-section">
        <h2>Your Watchlist ({watchlistWithPrices.length})</h2>

        {watchlistWithPrices.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">👁️</span>
            <p>Your watchlist is empty</p>
            <small>Add materials to track their prices and get alerts</small>
          </div>
        ) : (
          <div className="watchlist-grid">
            {watchlistWithPrices.map(item => {
              const isTriggered = item.alertType === 'below'
                ? item.currentPrice <= item.targetPrice
                : item.currentPrice >= item.targetPrice;

              const percentChange = ((item.priceChange / item.currentPrice) * 100).toFixed(1);

              return (
                <div key={item.id} className={`watchlist-card ${isTriggered ? 'triggered' : ''}`}>
                  <div className="watchlist-header">
                    <div className="material-info">
                      <div className="material-name">{item.materialName}</div>
                      {item.material && (
                        <div className="material-category">
                          {item.material.category?.icon} {item.material.category?.name}
                        </div>
                      )}
                    </div>
                    <button
                      className="btn-remove-watch"
                      onClick={() => removeFromWatchlist(item.id)}
                      title="Remove from watchlist"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="price-display">
                    <div className="current-price-section">
                      <div className="price-label">Current Price</div>
                      <div className="price-value">N${item.currentPrice.toFixed(2)}</div>
                      {item.priceChange !== 0 && (
                        <div className={`price-change ${item.priceChange < 0 ? 'decrease' : 'increase'}`}>
                          {item.priceChange < 0 ? '↓' : '↑'} N${Math.abs(item.priceChange).toFixed(2)} ({percentChange}%)
                        </div>
                      )}
                    </div>

                    <div className="target-price-section">
                      <div className="price-label">
                        Alert {item.alertType === 'below' ? 'Below' : 'Above'}
                      </div>
                      <div className="target-value">N${item.targetPrice.toFixed(2)}</div>
                    </div>
                  </div>

                  {isTriggered && (
                    <div className="alert-triggered">
                      ✓ Target Price Reached!
                    </div>
                  )}

                  <div className="watchlist-footer">
                    <span className="added-date">
                      Added {new Date(item.addedDate).toLocaleDateString()}
                    </span>
                    {item.material && (
                      <button
                        className="btn-view-details"
                        onClick={() => onMaterialClick(item.materialId)}
                      >
                        View Details →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Alert Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Price Alert</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Select Material</label>
                <select
                  value={selectedMaterialId}
                  onChange={(e) => setSelectedMaterialId(e.target.value)}
                  className="material-select"
                >
                  <option value="">Choose a material...</option>
                  {materials
                    .filter(m => !watchlist.some(w => w.materialId === m.id))
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .map(material => (
                      <option key={material.id} value={material.id}>
                        {material.name} - Current: N${material.minPrice.toFixed(2)}
                      </option>
                    ))
                  }
                </select>
              </div>

              <div className="form-group">
                <label>Alert When Price Goes</label>
                <select
                  value={alertType}
                  onChange={(e) => setAlertType(e.target.value)}
                  className="alert-type-select"
                >
                  <option value="below">Below Target (Price Drop)</option>
                  <option value="above">Above Target (Price Increase)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Target Price (N$)</label>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(e.target.value)}
                  placeholder="Enter target price"
                  className="price-input"
                  step="0.01"
                  min="0"
                />
                {selectedMaterialId && materials.find(m => m.id === selectedMaterialId) && (
                  <small className="input-hint">
                    Current price: N${materials.find(m => m.id === selectedMaterialId).minPrice.toFixed(2)}
                  </small>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button
                className="btn-add"
                onClick={addToWatchlist}
                disabled={!selectedMaterialId || !targetPrice}
              >
                Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PriceAlerts;
