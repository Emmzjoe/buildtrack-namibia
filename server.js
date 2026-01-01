const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Sample data for Namibian construction materials
const suppliers = [
  { id: 1, name: "Pupkewitz Megabuild", location: "Windhoek", contact: "+264 61 290 2000" },
  { id: 2, name: "Builders Warehouse", location: "Windhoek", contact: "+264 61 302 5400" },
  { id: 3, name: "Cymot", location: "Windhoek", contact: "+264 61 290 1111" },
  { id: 4, name: "Penny Pinchers", location: "Windhoek", contact: "+264 61 232 965" },
  { id: 5, name: "Build It", location: "Windhoek", contact: "+264 61 228 488" }
];

const categories = [
  { id: 1, name: "Cement & Concrete", icon: "🏗️" },
  { id: 2, name: "Bricks & Blocks", icon: "🧱" },
  { id: 3, name: "Roofing", icon: "🏠" },
  { id: 4, name: "Timber", icon: "🪵" },
  { id: 5, name: "Sand & Aggregates", icon: "⛰️" },
  { id: 6, name: "Steel & Reinforcement", icon: "⚙️" },
  { id: 7, name: "Paint & Finishes", icon: "🎨" }
];

// Generate sample price history (last 6 months)
const generatePriceHistory = (basePrice, volatility = 0.05) => {
  const months = ['Jul 2024', 'Aug 2024', 'Sep 2024', 'Oct 2024', 'Nov 2024', 'Dec 2024'];
  return months.map(month => ({
    month,
    price: Math.round(basePrice * (1 + (Math.random() - 0.5) * volatility))
  }));
};

const materials = [
  // Cement & Concrete
  {
    id: 1,
    name: "Cement - 50kg",
    category_id: 1,
    unit: "bag",
    description: "PPC Surebuild Cement 50kg bag",
    prices: [
      { supplier_id: 1, price: 125, updated: "2024-12-20" },
      { supplier_id: 2, price: 128, updated: "2024-12-19" },
      { supplier_id: 3, price: 122, updated: "2024-12-21" },
      { supplier_id: 4, price: 130, updated: "2024-12-18" },
      { supplier_id: 5, price: 127, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(125, 0.08)
  },
  {
    id: 2,
    name: "Instant Concrete Mix - 40kg",
    category_id: 1,
    unit: "bag",
    description: "Ready-mix concrete, just add water",
    prices: [
      { supplier_id: 1, price: 95, updated: "2024-12-20" },
      { supplier_id: 2, price: 98, updated: "2024-12-19" },
      { supplier_id: 3, price: 92, updated: "2024-12-21" },
      { supplier_id: 5, price: 97, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(95, 0.06)
  },
  // Bricks & Blocks
  {
    id: 3,
    name: "Clay Stock Brick",
    category_id: 2,
    unit: "per brick",
    description: "Standard clay stock brick 222x106x73mm",
    prices: [
      { supplier_id: 1, price: 3.50, updated: "2024-12-20" },
      { supplier_id: 2, price: 3.75, updated: "2024-12-19" },
      { supplier_id: 3, price: 3.45, updated: "2024-12-21" },
      { supplier_id: 4, price: 3.80, updated: "2024-12-18" },
      { supplier_id: 5, price: 3.60, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(3.5, 0.04)
  },
  {
    id: 4,
    name: "Concrete Block - Hollow",
    category_id: 2,
    unit: "per block",
    description: "140mm hollow concrete block",
    prices: [
      { supplier_id: 1, price: 12.50, updated: "2024-12-20" },
      { supplier_id: 2, price: 13.00, updated: "2024-12-19" },
      { supplier_id: 3, price: 12.20, updated: "2024-12-21" },
      { supplier_id: 5, price: 12.80, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(12.5, 0.05)
  },
  // Roofing
  {
    id: 5,
    name: "IBR Roof Sheeting - 0.4mm",
    category_id: 3,
    unit: "per meter",
    description: "Galvanized IBR roof sheeting, 686mm cover",
    prices: [
      { supplier_id: 1, price: 85, updated: "2024-12-20" },
      { supplier_id: 2, price: 88, updated: "2024-12-19" },
      { supplier_id: 3, price: 82, updated: "2024-12-21" },
      { supplier_id: 4, price: 90, updated: "2024-12-18" },
      { supplier_id: 5, price: 87, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(85, 0.10)
  },
  {
    id: 6,
    name: "Roof Tiles - Concrete",
    category_id: 3,
    unit: "per tile",
    description: "Standard concrete roof tile",
    prices: [
      { supplier_id: 1, price: 18, updated: "2024-12-20" },
      { supplier_id: 2, price: 19, updated: "2024-12-19" },
      { supplier_id: 3, price: 17.50, updated: "2024-12-21" },
      { supplier_id: 5, price: 18.50, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(18, 0.05)
  },
  // Timber
  {
    id: 7,
    name: "Pine Timber - 38x114mm",
    category_id: 4,
    unit: "per meter",
    description: "Treated pine timber, 38x114mm",
    prices: [
      { supplier_id: 1, price: 45, updated: "2024-12-20" },
      { supplier_id: 2, price: 48, updated: "2024-12-19" },
      { supplier_id: 3, price: 43, updated: "2024-12-21" },
      { supplier_id: 4, price: 50, updated: "2024-12-18" },
      { supplier_id: 5, price: 46, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(45, 0.08)
  },
  {
    id: 8,
    name: "Plywood - 18mm",
    category_id: 4,
    unit: "per sheet (2400x1200mm)",
    description: "Marine grade plywood sheet",
    prices: [
      { supplier_id: 1, price: 650, updated: "2024-12-20" },
      { supplier_id: 2, price: 680, updated: "2024-12-19" },
      { supplier_id: 3, price: 640, updated: "2024-12-21" },
      { supplier_id: 5, price: 670, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(650, 0.07)
  },
  // Sand & Aggregates
  {
    id: 9,
    name: "Building Sand",
    category_id: 5,
    unit: "per m³",
    description: "Washed building sand",
    prices: [
      { supplier_id: 1, price: 280, updated: "2024-12-20" },
      { supplier_id: 2, price: 295, updated: "2024-12-19" },
      { supplier_id: 3, price: 270, updated: "2024-12-21" },
      { supplier_id: 4, price: 300, updated: "2024-12-18" },
      { supplier_id: 5, price: 285, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(280, 0.10)
  },
  {
    id: 10,
    name: "19mm Stone",
    category_id: 5,
    unit: "per m³",
    description: "Crushed stone 19mm aggregate",
    prices: [
      { supplier_id: 1, price: 320, updated: "2024-12-20" },
      { supplier_id: 2, price: 335, updated: "2024-12-19" },
      { supplier_id: 3, price: 310, updated: "2024-12-21" },
      { supplier_id: 5, price: 330, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(320, 0.09)
  },
  // Steel
  {
    id: 11,
    name: "Y12 Reinforcement Bar",
    category_id: 6,
    unit: "per 6m length",
    description: "12mm steel reinforcement bar",
    prices: [
      { supplier_id: 1, price: 95, updated: "2024-12-20" },
      { supplier_id: 2, price: 98, updated: "2024-12-19" },
      { supplier_id: 3, price: 92, updated: "2024-12-21" },
      { supplier_id: 4, price: 100, updated: "2024-12-18" },
      { supplier_id: 5, price: 96, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(95, 0.12)
  },
  {
    id: 12,
    name: "BRC Mesh - A193",
    category_id: 6,
    unit: "per sheet (6x2.4m)",
    description: "Welded reinforcement mesh",
    prices: [
      { supplier_id: 1, price: 280, updated: "2024-12-20" },
      { supplier_id: 2, price: 290, updated: "2024-12-19" },
      { supplier_id: 3, price: 275, updated: "2024-12-21" },
      { supplier_id: 5, price: 285, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(280, 0.10)
  },
  // Paint
  {
    id: 13,
    name: "PVA Paint - 20L",
    category_id: 7,
    unit: "per 20L",
    description: "Interior PVA paint, white",
    prices: [
      { supplier_id: 1, price: 450, updated: "2024-12-20" },
      { supplier_id: 2, price: 465, updated: "2024-12-19" },
      { supplier_id: 3, price: 440, updated: "2024-12-21" },
      { supplier_id: 4, price: 475, updated: "2024-12-18" },
      { supplier_id: 5, price: 460, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(450, 0.06)
  },
  {
    id: 14,
    name: "Exterior Acrylic - 20L",
    category_id: 7,
    unit: "per 20L",
    description: "Weather-resistant acrylic paint",
    prices: [
      { supplier_id: 1, price: 680, updated: "2024-12-20" },
      { supplier_id: 2, price: 695, updated: "2024-12-19" },
      { supplier_id: 3, price: 670, updated: "2024-12-21" },
      { supplier_id: 5, price: 690, updated: "2024-12-20" }
    ],
    history: generatePriceHistory(680, 0.07)
  }
];

// API Endpoints
app.get('/api/suppliers', (req, res) => {
  res.json(suppliers);
});

app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.get('/api/materials', (req, res) => {
  const { category, search } = req.query;
  
  let filtered = materials;
  
  if (category) {
    filtered = filtered.filter(m => m.category_id === parseInt(category));
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(m => 
      m.name.toLowerCase().includes(searchLower) ||
      m.description.toLowerCase().includes(searchLower)
    );
  }
  
  // Enrich with supplier info and calculate averages
  const enriched = filtered.map(material => {
    const pricesWithSuppliers = material.prices.map(p => ({
      ...p,
      supplier: suppliers.find(s => s.id === p.supplier_id)
    }));
    
    const avgPrice = Math.round(
      material.prices.reduce((sum, p) => sum + p.price, 0) / material.prices.length * 100
    ) / 100;
    
    const minPrice = Math.min(...material.prices.map(p => p.price));
    const maxPrice = Math.max(...material.prices.map(p => p.price));
    
    return {
      ...material,
      prices: pricesWithSuppliers,
      avgPrice,
      minPrice,
      maxPrice,
      savingsPercent: Math.round(((maxPrice - minPrice) / maxPrice) * 100)
    };
  });
  
  res.json(enriched);
});

app.get('/api/materials/:id', (req, res) => {
  const material = materials.find(m => m.id === parseInt(req.params.id));
  
  if (!material) {
    return res.status(404).json({ error: 'Material not found' });
  }
  
  const pricesWithSuppliers = material.prices.map(p => ({
    ...p,
    supplier: suppliers.find(s => s.id === p.supplier_id)
  }));
  
  res.json({
    ...material,
    prices: pricesWithSuppliers,
    category: categories.find(c => c.id === material.category_id)
  });
});

// Price comparison endpoint
app.post('/api/compare', (req, res) => {
  const { materialIds } = req.body;
  
  const comparison = materialIds.map(id => {
    const material = materials.find(m => m.id === id);
    if (!material) return null;
    
    const bestPrice = Math.min(...material.prices.map(p => p.price));
    const bestSupplier = suppliers.find(s => 
      s.id === material.prices.find(p => p.price === bestPrice).supplier_id
    );
    
    return {
      id: material.id,
      name: material.name,
      unit: material.unit,
      bestPrice,
      bestSupplier: bestSupplier.name,
      allPrices: material.prices.length
    };
  }).filter(Boolean);
  
  res.json(comparison);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🏗️  Construction Tracker API running on http://localhost:${PORT}`);
});
