import React, { useState, useEffect } from 'react';
import './ProjectEstimator.css';
import { exportProjectToPDF } from '../utils/pdfExport';

// Project templates for quick start
const PROJECT_TEMPLATES = [
  {
    id: 'foundation',
    name: '🏗️ Foundation & Slab',
    description: 'Basic foundation for 100m² house',
    items: [
      { materialName: 'Cement - 50kg', quantity: 80 },
      { materialName: 'Building Sand', quantity: 15 },
      { materialName: '19mm Stone', quantity: 20 },
      { materialName: 'Y12 Reinforcement Bar', quantity: 30 },
      { materialName: 'BRC Mesh - A193', quantity: 8 }
    ]
  },
  {
    id: 'walls',
    name: '🧱 Wall Construction',
    description: 'Walls for 3-bedroom house',
    items: [
      { materialName: 'Clay Stock Brick', quantity: 8000 },
      { materialName: 'Cement - 50kg', quantity: 120 },
      { materialName: 'Building Sand', quantity: 25 }
    ]
  },
  {
    id: 'roofing',
    name: '🏠 Roofing Package',
    description: 'Complete roofing for 120m²',
    items: [
      { materialName: 'IBR Roof Sheeting - 0.4mm', quantity: 150 },
      { materialName: 'Pine Timber - 38x114mm', quantity: 80 },
      { materialName: 'Roof Tiles - Concrete', quantity: 600 }
    ]
  },
  {
    id: 'finishing',
    name: '🎨 Interior Finishing',
    description: 'Paint and finishes for 3-bedroom house',
    items: [
      { materialName: 'PVA Paint - 20L', quantity: 8 },
      { materialName: 'Exterior Acrylic - 20L', quantity: 5 },
      { materialName: 'Plywood - 18mm', quantity: 15 }
    ]
  }
];

function ProjectEstimator({ materials, suppliers }) {
  const [projectName, setProjectName] = useState('My Construction Project');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showAddMaterial, setShowAddMaterial] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [quantity, setQuantity] = useState('');
  const [savedProjects, setSavedProjects] = useState([]);
  const [showTemplates, setShowTemplates] = useState(true);

  // Load saved projects from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('savedProjects');
    if (saved) {
      setSavedProjects(JSON.parse(saved));
    }
  }, []);

  const addMaterialToProject = () => {
    if (!selectedMaterial || !quantity) return;

    const material = materials.find(m => m.id === parseInt(selectedMaterial));
    if (!material) return;

    const qty = parseFloat(quantity);

    // Calculate costs from all suppliers
    const supplierCosts = material.prices.map(price => ({
      supplierId: price.supplier_id,
      supplierName: price.supplier.name,
      unitPrice: price.price,
      totalCost: price.price * qty
    }));

    const bestSupplier = supplierCosts.reduce((min, curr) =>
      curr.totalCost < min.totalCost ? curr : min
    );

    const newItem = {
      id: Date.now(),
      materialId: material.id,
      materialName: material.name,
      unit: material.unit,
      quantity: qty,
      supplierCosts,
      bestSupplier
    };

    setSelectedItems([...selectedItems, newItem]);
    setSelectedMaterial('');
    setQuantity('');
    setShowAddMaterial(false);
  };

  const removeItem = (itemId) => {
    setSelectedItems(selectedItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    const qty = parseFloat(newQuantity);
    if (isNaN(qty) || qty <= 0) return;

    setSelectedItems(selectedItems.map(item => {
      if (item.id !== itemId) return item;

      const updatedSupplierCosts = item.supplierCosts.map(sc => ({
        ...sc,
        totalCost: sc.unitPrice * qty
      }));

      const bestSupplier = updatedSupplierCosts.reduce((min, curr) =>
        curr.totalCost < min.totalCost ? curr : min
      );

      return {
        ...item,
        quantity: qty,
        supplierCosts: updatedSupplierCosts,
        bestSupplier
      };
    }));
  };

  const loadTemplate = (template) => {
    const items = template.items.map(templateItem => {
      const material = materials.find(m =>
        m.name.toLowerCase().includes(templateItem.materialName.toLowerCase())
      );

      if (!material) return null;

      const qty = templateItem.quantity;
      const supplierCosts = material.prices.map(price => ({
        supplierId: price.supplier_id,
        supplierName: price.supplier.name,
        unitPrice: price.price,
        totalCost: price.price * qty
      }));

      const bestSupplier = supplierCosts.reduce((min, curr) =>
        curr.totalCost < min.totalCost ? curr : min
      );

      return {
        id: Date.now() + Math.random(),
        materialId: material.id,
        materialName: material.name,
        unit: material.unit,
        quantity: qty,
        supplierCosts,
        bestSupplier
      };
    }).filter(Boolean);

    setSelectedItems(items);
    setProjectName(template.name);
    setShowTemplates(false);
  };

  const saveProject = () => {
    const project = {
      id: Date.now(),
      name: projectName,
      items: selectedItems,
      createdAt: new Date().toISOString()
    };

    const updated = [...savedProjects, project];
    setSavedProjects(updated);
    localStorage.setItem('savedProjects', JSON.stringify(updated));
    alert('Project saved successfully!');
  };

  const loadProject = (project) => {
    setProjectName(project.name);
    setSelectedItems(project.items);
    setShowTemplates(false);
  };

  const deleteProject = (projectId) => {
    const updated = savedProjects.filter(p => p.id !== projectId);
    setSavedProjects(updated);
    localStorage.setItem('savedProjects', JSON.stringify(updated));
  };

  // Calculate totals
  const calculateProjectTotals = () => {
    if (selectedItems.length === 0) return null;

    // Calculate total for best combination
    const bestTotal = selectedItems.reduce((sum, item) =>
      sum + item.bestSupplier.totalCost, 0
    );

    // Calculate by supplier
    const supplierTotals = suppliers.map(supplier => {
      const total = selectedItems.reduce((sum, item) => {
        const supplierCost = item.supplierCosts.find(sc =>
          sc.supplierId === supplier.id
        );
        return sum + (supplierCost ? supplierCost.totalCost : 0);
      }, 0);

      const itemsAvailable = selectedItems.filter(item =>
        item.supplierCosts.some(sc => sc.supplierId === supplier.id)
      ).length;

      return {
        supplierId: supplier.id,
        supplierName: supplier.name,
        supplierLocation: supplier.location,
        supplierContact: supplier.contact,
        total,
        itemsAvailable,
        allItemsAvailable: itemsAvailable === selectedItems.length
      };
    }).sort((a, b) => b.total - a.total);

    const worstTotal = supplierTotals[0].total;
    const savings = worstTotal - bestTotal;

    return {
      bestTotal,
      worstTotal,
      savings,
      supplierTotals
    };
  };

  const totals = calculateProjectTotals();

  return (
    <div className="project-estimator">
      <div className="estimator-header">
        <h1>Project Cost Estimator</h1>
        <p>Build complete project estimates with multiple materials</p>
      </div>

      {/* Project Templates */}
      {showTemplates && selectedItems.length === 0 && (
        <div className="templates-section">
          <h2>Quick Start Templates</h2>
          <p>Choose a template or start from scratch</p>
          <div className="templates-grid">
            {PROJECT_TEMPLATES.map(template => (
              <div key={template.id} className="template-card" onClick={() => loadTemplate(template)}>
                <div className="template-name">{template.name}</div>
                <div className="template-description">{template.description}</div>
                <div className="template-items">{template.items.length} materials</div>
              </div>
            ))}
          </div>
          <button
            className="btn-secondary"
            onClick={() => setShowTemplates(false)}
          >
            Start from Scratch
          </button>
        </div>
      )}

      {/* Saved Projects */}
      {savedProjects.length > 0 && (
        <div className="saved-projects-section">
          <h3>Saved Projects</h3>
          <div className="saved-projects-list">
            {savedProjects.map(project => (
              <div key={project.id} className="saved-project-item">
                <div className="saved-project-info">
                  <div className="saved-project-name">{project.name}</div>
                  <div className="saved-project-meta">
                    {project.items.length} items • {new Date(project.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="saved-project-actions">
                  <button onClick={() => loadProject(project)} className="btn-load">Load</button>
                  <button onClick={() => deleteProject(project.id)} className="btn-delete">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Project Name */}
      {!showTemplates && (
        <div className="project-name-section">
          <label>Project Name</label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="project-name-input"
            placeholder="Enter project name"
          />
        </div>
      )}

      {/* Add Material Button */}
      {!showTemplates && (
        <div className="add-material-section">
          {!showAddMaterial ? (
            <button
              className="btn-add-material"
              onClick={() => setShowAddMaterial(true)}
            >
              + Add Material
            </button>
          ) : (
            <div className="add-material-form">
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="material-select"
              >
                <option value="">Select material...</option>
                {materials.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} (per {m.unit})
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Quantity"
                className="quantity-input"
                min="1"
              />
              <button onClick={addMaterialToProject} className="btn-add">Add</button>
              <button onClick={() => setShowAddMaterial(false)} className="btn-cancel">Cancel</button>
            </div>
          )}
        </div>
      )}

      {/* Project Items List */}
      {selectedItems.length > 0 && (
        <div className="project-items">
          <h2>Project Materials</h2>
          <div className="items-list">
            {selectedItems.map(item => (
              <div key={item.id} className="project-item">
                <div className="item-header">
                  <div className="item-info">
                    <div className="item-name">{item.materialName}</div>
                    <div className="item-quantity">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, e.target.value)}
                        className="quantity-edit"
                        min="1"
                      />
                      <span>{item.unit}s</span>
                    </div>
                  </div>
                  <div className="item-best-price">
                    <div className="best-label">Best Price</div>
                    <div className="best-total">N${item.bestSupplier.totalCost.toFixed(2)}</div>
                    <div className="best-supplier">{item.bestSupplier.supplierName}</div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="btn-remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Project Totals */}
      {totals && (
        <div className="project-totals">
          <h2>Project Summary</h2>

          <div className="totals-overview">
            <div className="total-card best">
              <div className="total-label">Best Price (Mix & Match)</div>
              <div className="total-value">N${totals.bestTotal.toFixed(2)}</div>
              <div className="total-note">Buying from best supplier per item</div>
            </div>
            <div className="total-card savings">
              <div className="total-label">Potential Savings</div>
              <div className="total-value">N${totals.savings.toFixed(2)}</div>
              <div className="total-note">vs. most expensive combination</div>
            </div>
          </div>

          <h3>Cost by Supplier</h3>
          <div className="supplier-totals-list">
            {totals.supplierTotals.map(st => (
              <div key={st.supplierId} className="supplier-total-item">
                <div className="supplier-total-info">
                  <div className="supplier-total-name">{st.supplierName}</div>
                  <div className="supplier-total-meta">
                    {st.supplierLocation} • {st.supplierContact}
                  </div>
                  <div className="supplier-total-availability">
                    {st.itemsAvailable} of {selectedItems.length} items available
                    {!st.allItemsAvailable && ' ⚠️ Some items not available'}
                  </div>
                </div>
                <div className="supplier-total-price">
                  N${st.total.toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="project-actions">
            <button onClick={saveProject} className="btn-save">
              Save Project
            </button>
            <button
              className="btn-export"
              onClick={() => exportProjectToPDF({
                projectName,
                items: selectedItems,
                totals
              })}
            >
              Export to PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectEstimator;
