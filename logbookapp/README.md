# Stationary Logbook System

A web-based logbook system for managing LTSM (Learning and Teaching Support Materials) stationary orders for schools.

## Features

- **Role-based login** for Principals, Administrators, and EAs
- **Modern UI** with your education.png logo
- **Order form** matching your logbook image with fields for:
  - Date, School Name, EMIS No, District, Area Office
  - Item Description, Quantity, Unit Price, Total Amount
  - Supplier, Order Status
- **Auto-calculation** of total amount
- **Recent orders table** showing all logged entries
- **Responsive design** works on all devices
- **Data persistence** using localStorage (no database needed!)

## Default Login Credentials

| Username    | Password     | Role          |
|-------------|--------------|---------------|
| principal1  | password123  | Principal     |
| admin1      | password123  | Administrator |
| ea1         | password123  | EA            |

## Quick Start (No Installation Required!)

### Option 1: Direct Browser Access
1. Simply open `index.html` in your web browser
2. Login with any of the credentials above
3. Start logging orders - data saves to browser localStorage

That's it! No server, no database, no installation needed!

## Files Included

- **index.html** - Login page
- **logbook.html** - Order entry and viewing page
- **styles.css** - All styling
- **login.js** - Login functionality
- **logbook.js** - Order management
- **database.sql** - MySQL schema (optional, for future use)
- **education.png** - Your logo
- **README.md** - This file

## How It Works

### Login Page
- Select your role (Principal/Administrator/EA)
- Enter username and password
- Click Login to access the logbook

### Logbook Page
- Fill in order details in the form
- Quantity × Unit Price = Total Amount (auto-calculated)
- Click "Submit Order" to save
- View all orders in the table below

### Data Storage
- All data is stored in your browser's localStorage
- Data persists even after closing the browser
- Each user's browser has its own data
- No internet connection required

## Customization

### Change Colors
Edit `styles.css` and modify the gradient colors:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Users
Edit `login.js` and add to the `validCredentials` object:
```javascript
'newuser': { password: 'password', role: 'Principal', name: 'New User' }
```

### Change Logo
Replace `education.png` with your own logo image


## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Data Not Saving?
- Check if localStorage is enabled in your browser
- Try a different browser
- Clear cache and reload

### Login Not Working?
- Make sure you selected the correct role
- Check username/password spelling
- Try clearing browser cache

### Page Not Loading?
- Make sure all files are in the same folder
- Check browser console for errors (F12)
- Ensure `education.png` exists

## Sample Data

To add sample data for testing, uncomment this line in `logbook.js`:
```javascript
// addSampleData();
```

This will add 2 sample orders on first load.

## Security Notes

**Current Implementation:**
- Client-side authentication (for demo/testing)
- Data stored locally in browser
- No server-side validation

**For Production Use:**
- Implement proper backend authentication
- Use HTTPS
- Hash passwords properly
- Add server-side validation
- Use a real database

## Future Enhancements

- [ ] Export orders to Excel/PDF
- [ ] Advanced filtering and search
- [ ] Email notifications
- [ ] User management interface
- [ ] Order approval workflow
- [ ] Dashboard with statistics
- [ ] Print functionality

## Support

This is a standalone web application that works entirely in your browser. No installation or server setup required!

## License

This project is for educational institution use.
