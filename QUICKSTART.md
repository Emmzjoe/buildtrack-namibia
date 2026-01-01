# 🚀 Quick Start Guide - BuildTrack

## What You Just Got

A complete Construction Material Price Tracker application with:
- ✅ Backend API with sample Namibian supplier data
- ✅ Modern React frontend with industrial design
- ✅ 14 materials across 7 categories
- ✅ Price comparison, history charts, and calculator
- ✅ Fully functional MVP ready to run

## Installation (First Time Only)

### Windows Users:
1. Double-click `setup.bat`
2. Wait for installation to complete

### Mac/Linux Users:
1. Open terminal in the project folder
2. Run: `./setup.sh`

**OR install manually:**
```bash
# Install backend
npm install

# Install frontend
cd client
npm install
```

## Running the Application

### Option 1: Run Both Servers (Recommended)

**Terminal 1 - Backend:**
```bash
npm start
```
Runs on http://localhost:3001

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```
Opens automatically at http://localhost:3000

### Option 2: Quick Commands

```bash
# Backend only
npm start

# Frontend only (from client folder)
cd client && npm start
```

## First Look

Once running, you'll see:

1. **Dashboard** - Overview with statistics and top savings
2. **Materials** - Browse and search all materials
3. **Calculator** - Calculate costs and compare suppliers
4. **Material Details** - Click any material for deep dive

## What's Included

### Sample Data
- **5 Suppliers**: Pupkewitz Megabuild, Builders Warehouse, Cymot, Penny Pinchers, Build It
- **14 Materials**: Cement, bricks, roofing, timber, sand, steel, paint
- **7 Categories**: All major construction material types
- **Price History**: 6 months of data for each material

### Key Features
- Compare prices across suppliers instantly
- See 6-month price trends
- Calculate bulk purchase savings
- Search and filter materials
- Responsive design (works on phone/tablet/desktop)

## Customization

### Change Theme Colors
Edit `client/src/App.css` - look for CSS variables:
```css
:root {
  --concrete-dark: #1a1a1a;
  --safety-orange: #ff6b35;
  --steel-blue: #4a90e2;
  /* etc. */
}
```

### Add New Materials
Edit `server.js` - add to `materials` array:
```javascript
{
  id: 15,
  name: "New Material",
  category_id: 1,
  unit: "bag",
  description: "Description",
  prices: [
    { supplier_id: 1, price: 100, updated: "2024-12-23" }
  ],
  history: generatePriceHistory(100, 0.05)
}
```

### Add New Suppliers
Edit `server.js` - add to `suppliers` array:
```javascript
{ 
  id: 6, 
  name: "New Supplier", 
  location: "Windhoek", 
  contact: "+264 XX XXX XXXX" 
}
```

## Troubleshooting

### "Port 3000 already in use"
Another app is using port 3000. Either:
- Close other React apps
- Or edit `client/package.json` and add to scripts:
  ```json
  "start": "PORT=3006 react-scripts start"
  ```

### "Port 3001 already in use"
Edit `server.js` and change:
```javascript
const PORT = process.env.PORT || 3002; // Changed from 3001
```

### Backend not connecting
Make sure backend is running first before starting frontend.

### Module not found errors
Run the setup script again or manually:
```bash
npm install
cd client && npm install
```

## Next Steps

### Immediate (Today)
1. Run the app and explore features
2. Test all three views (Dashboard, Materials, Calculator)
3. Click through material details
4. Try the calculator with different quantities

### Short Term (This Week)
1. Add more materials relevant to your market
2. Update supplier contact information
3. Customize colors to match your branding
4. Add your business logo

### Medium Term (This Month)
1. Collect real price data from suppliers
2. Set up regular price updates
3. Add more Namibian suppliers
4. Test with potential users

### Long Term (Next Quarter)
1. Connect to real database (PostgreSQL)
2. Build admin panel for price updates
3. Add user authentication
4. Deploy to production server

## File Structure Overview

```
construction-tracker/
├── server.js              # Backend API (modify for new data)
├── package.json           # Backend dependencies
├── client/
│   ├── src/
│   │   ├── App.js        # Main app logic
│   │   ├── App.css       # Main styling (colors here!)
│   │   ├── components/   # Reusable components
│   │   └── pages/        # Dashboard page
│   └── package.json      # Frontend dependencies
└── README.md             # Full documentation
```

## Getting Help

**Issues?**
- Check README.md for detailed info
- Review console errors in browser (F12)
- Ensure both servers are running
- Verify port 3000 and 3001 are free

**Want to Modify?**
- Materials/Suppliers: Edit `server.js`
- Styling: Edit CSS files in `client/src`
- Features: Modify React components in `client/src/components`

## Important Notes

⚠️ **Sample Data**: Current data is for demonstration only
⚠️ **No Database**: Data resets when server restarts
⚠️ **Local Only**: Only accessible on your computer

For production use:
1. Connect to real database
2. Add authentication
3. Deploy to web server
4. Implement data backup

---

**You're all set!** Run the application and start exploring. This is your foundation - customize it to match your exact needs for the Namibian construction market.

Questions? Review the detailed README.md file.
