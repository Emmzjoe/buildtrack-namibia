# 🏗️ BuildTrack - Namibia Construction Material Price Tracker

A full-stack web application for tracking and comparing construction material prices across Namibian suppliers.

## Features

### ✅ Completed MVP Features
- **Material Price Comparison**: Compare prices from 5 major Namibian suppliers
- **14 Construction Materials**: Cement, bricks, roofing, timber, sand, steel, paint
- **7 Material Categories**: Organized by construction type
- **Price History Charts**: 6-month price trends visualization
- **Material Calculator**: Calculate total costs and compare suppliers
- **Savings Analysis**: See potential savings by choosing the best supplier
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Industrial Aesthetic**: Custom construction-themed UI design

## Tech Stack

### Backend
- **Node.js** with Express
- RESTful API architecture
- In-memory data storage (sample data)
- CORS enabled for development

### Frontend
- **React 18** with Hooks
- Custom CSS (no frameworks)
- Distinctive industrial/construction design aesthetic
- Responsive grid layouts
- Interactive charts and visualizations

## Project Structure

```
construction-tracker/
├── server.js              # Backend API server
├── package.json           # Backend dependencies
├── client/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── MaterialList.js
│   │   │   ├── MaterialDetail.js
│   │   │   └── Calculator.js
│   │   ├── pages/
│   │   │   └── Dashboard.js
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Main styles
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json       # Frontend dependencies
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Quick Start

1. **Install Backend Dependencies**
```bash
cd construction-tracker
npm install
```

2. **Install Frontend Dependencies**
```bash
cd client
npm install
```

3. **Start the Backend Server** (Terminal 1)
```bash
# From the root directory
npm start
```
Server will run on http://localhost:3001

4. **Start the Frontend** (Terminal 2)
```bash
# From the client directory
cd client
npm start
```
Frontend will open automatically at http://localhost:3000

## API Endpoints

### Suppliers
- `GET /api/suppliers` - Get all suppliers

### Categories
- `GET /api/categories` - Get all material categories

### Materials
- `GET /api/materials` - Get all materials
- `GET /api/materials?category=1` - Filter by category
- `GET /api/materials?search=cement` - Search materials
- `GET /api/materials/:id` - Get specific material details

### Comparison
- `POST /api/compare` - Compare multiple materials
  ```json
  {
    "materialIds": [1, 2, 3]
  }
  ```

## Sample Data

The application includes realistic sample data for:

### Suppliers (5 total)
- Pupkewitz Megabuild
- Builders Warehouse
- Cymot
- Penny Pinchers
- Build It

### Categories (7 total)
- Cement & Concrete
- Bricks & Blocks
- Roofing
- Timber
- Sand & Aggregates
- Steel & Reinforcement
- Paint & Finishes

### Materials (14 total)
Each material includes:
- Name and description
- Unit of measurement
- Prices from multiple suppliers
- 6-month price history
- Category assignment

## Usage Guide

### Dashboard
- View overview statistics
- See best savings opportunities
- Browse by category
- Find budget-friendly options

### Materials View
- Search for specific materials
- Filter by category
- View all available materials
- Click any material for detailed view

### Material Detail
- Compare prices across all suppliers
- View 6-month price history chart
- See bulk purchase savings calculator
- Get supplier contact information

### Calculator
- Select a material
- Enter desired quantity
- See total costs from each supplier
- Identify best deal instantly

## Customization

### Adding New Materials

Edit `server.js` and add to the `materials` array:

```javascript
{
  id: 15,
  name: "Your Material",
  category_id: 1,
  unit: "unit type",
  description: "Description here",
  prices: [
    { supplier_id: 1, price: 100, updated: "2024-12-23" }
  ],
  history: generatePriceHistory(100, 0.05)
}
```

### Adding New Suppliers

Add to the `suppliers` array in `server.js`:

```javascript
{ 
  id: 6, 
  name: "New Supplier", 
  location: "Windhoek", 
  contact: "+264 XX XXX XXXX" 
}
```

### Styling Changes

- Main theme colors: `client/src/App.css` (CSS variables)
- Component styles: Individual component `.css` files
- Global styles: `client/src/index.css`

## Design Philosophy

The app uses an **industrial/construction aesthetic**:
- **Typography**: Outfit (bold, modern) + JetBrains Mono (data/prices)
- **Colors**: Concrete gray, safety orange, steel blue
- **Layout**: Data-dense but organized
- **Animations**: Subtle, professional transitions

## Future Enhancements

### Phase 2 Features
- [ ] User authentication
- [ ] Save favorite materials
- [ ] Price alerts/notifications
- [ ] Real supplier data integration
- [ ] Admin panel for updating prices
- [ ] Export price comparisons to PDF
- [ ] Mobile app (React Native)

### Phase 3 Features
- [ ] Multiple locations (Windhoek, Walvis Bay, Oshakati)
- [ ] Supplier reviews and ratings
- [ ] Project cost estimator
- [ ] Integration with accounting software
- [ ] API for third-party access
- [ ] Historical price analytics

## Database Migration

When ready for production, migrate from in-memory storage to:

**Recommended**: PostgreSQL
```sql
CREATE TABLE suppliers (...);
CREATE TABLE categories (...);
CREATE TABLE materials (...);
CREATE TABLE prices (...);
CREATE TABLE price_history (...);
```

## Deployment

### Backend
- Deploy to: Heroku, DigitalOcean, AWS EC2
- Add environment variables
- Use production database

### Frontend
- Build: `npm run build`
- Deploy to: Netlify, Vercel, AWS S3 + CloudFront
- Update API URL in production

## Contributing

This is a personal project by Emmanuel Kakahala for Ketu Kakahala Trading Enterprises.

## License

Proprietary - All rights reserved

## Contact

Emmanuel Kakahala
- Business: Ketu Kakahala Trading Enterprises
- Email: [Your email]
- Location: Windhoek, Namibia

## Acknowledgments

Built with:
- React
- Node.js
- Express
- Google Fonts (Outfit, JetBrains Mono)

---

**Note**: This application currently uses sample data for demonstration purposes. For production use, integrate with real supplier data sources or implement a data entry system.
