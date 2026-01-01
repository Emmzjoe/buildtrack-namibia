import React, { useState } from 'react';
import './Calculator.css';

function Calculator({ materials }) {
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [quantity, setQuantity] = useState('');
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    if (!selectedMaterial || !quantity) return;
    
    const material = materials.find(m => m.id === parseInt(selectedMaterial));
    if (!material) return;

    const qty = parseFloat(quantity);
    const sortedPrices = [...material.prices].sort((a, b) => a.price - b.price);
    
    const calculations = sortedPrices.map(price => ({
      supplier: price.supplier.name,
      pricePerUnit: price.price,
      totalCost: price.price * qty,
      contact: price.supplier.contact
    }));

    const cheapest = calculations[0];
    const mostExpensive = calculations[calculations.length - 1];
    const savings = mostExpensive.totalCost - cheapest.totalCost;

    setResults({
      material: material.name,
      unit: material.unit,
      quantity: qty,
      calculations,
      cheapest,
      mostExpensive,
      savings
    });
  };

  return (
    <div className="calculator">
      <div className="calculator-header">
        <h1>Material Cost Calculator</h1>
        <p>Calculate and compare costs across suppliers</p>
      </div>

      <div className="calculator-grid">
        <div className="calculator-input-section">
          <h2>Enter Details</h2>
          
          <div className="input-group">
            <label>Select Material</label>
            <select 
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="calc-select"
            >
              <option value="">Choose a material...</option>
              {materials.map(material => (
                <option key={material.id} value={material.id}>
                  {material.name} (per {material.unit})
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Quantity</label>
            <input 
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              className="calc-input"
              min="1"
              step="1"
            />
          </div>

          <button 
            onClick={handleCalculate}
            className="calc-button"
            disabled={!selectedMaterial || !quantity}
          >
            Calculate Costs
          </button>
        </div>

        {results && (
          <div className="calculator-results">
            <h2>Results</h2>
            
            <div className="results-summary">
              <div className="summary-item">
                <div className="summary-label">Material</div>
                <div className="summary-value">{results.material}</div>
              </div>
              <div className="summary-item">
                <div className="summary-label">Quantity</div>
                <div className="summary-value">{results.quantity} {results.unit}s</div>
              </div>
              <div className="summary-item highlight">
                <div className="summary-label">Potential Savings</div>
                <div className="summary-value">N${results.savings.toFixed(2)}</div>
              </div>
            </div>

            <div className="best-deal-highlight">
              <div className="deal-badge">BEST DEAL</div>
              <div className="deal-supplier">{results.cheapest.supplier}</div>
              <div className="deal-price">N${results.cheapest.totalCost.toFixed(2)}</div>
              <div className="deal-breakdown">
                N${results.cheapest.pricePerUnit.toFixed(2)} × {results.quantity} {results.unit}s
              </div>
              <div className="deal-contact">{results.cheapest.contact}</div>
            </div>

            <div className="price-breakdown">
              <h3>All Supplier Prices</h3>
              <div className="breakdown-list">
                {results.calculations.map((calc, index) => {
                  const diffFromCheapest = calc.totalCost - results.cheapest.totalCost;
                  const isCheapest = index === 0;
                  
                  return (
                    <div key={index} className={`breakdown-item ${isCheapest ? 'cheapest' : ''}`}>
                      <div className="breakdown-supplier">
                        {calc.supplier}
                        {isCheapest && <span className="cheapest-tag">CHEAPEST</span>}
                      </div>
                      <div className="breakdown-details">
                        <div className="breakdown-unit-price">
                          N${calc.pricePerUnit.toFixed(2)} per {results.unit}
                        </div>
                        <div className="breakdown-total">
                          Total: <strong>N${calc.totalCost.toFixed(2)}</strong>
                        </div>
                        {!isCheapest && (
                          <div className="breakdown-diff">
                            +N${diffFromCheapest.toFixed(2)} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculator;
