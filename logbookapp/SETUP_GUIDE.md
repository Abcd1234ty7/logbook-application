# Stationary Logbook - Setup Guide

## How to Use This System

**Simple browser-based application**

- No installation required
- Just open `index.html` in browser
- Uses `login.js` and `logbook.js`
- Data saved in browser localStorage

---

## Setup Instructions

### Step 1: Open the Application

1. Navigate to `C:\Users\ASUS\Documents\Bongiweweb`
2. Double-click `index.html`
3. Login with default credentials

### Default Credentials

| Username   | Password    | Role          |
| ---------- | ----------- | ------------- |
| principal1 | password123 | Principal     |
| admin1     | password123 | Administrator |
| ea1        | password123 | EA            |

**That's it! You're ready to use the system.**

---

## File Structure

```
Bongiweweb/
├── index.html              # Login page
├── logbook.html            # Order entry page
├── styles.css              # All styling
│
├── login.js                # Login functionality
├── logbook.js              # Logbook functionality
│
├── database.sql            # MySQL database schema (optional)
├── education.png           # Logo image
├── README.md               # Documentation
└── SETUP_GUIDE.md          # This file
```

---

---

## Default Login Credentials

The system comes with 3 pre-configured users:

| Username   | Password    | Role          | Full Name      |
| ---------- | ----------- | ------------- | -------------- |
| principal1 | password123 | Principal     | John Principal |
| admin1     | password123 | Administrator | Jane Admin     |
| ea1        | password123 | EA            | Bob EA         |

**Important:** Change these passwords in production!

---

## Troubleshooting

**Problem: Data not saving**

- Check if localStorage is enabled in browser
- Try a different browser
- Clear cache and reload

**Problem: Login not working**

- Verify you selected the correct role
- Check username/password spelling

**Problem: Page not loading**

- Make sure all files are in the same folder
- Check browser console (F12) for errors

---

## Features

### Login Page

- Role-based authentication
- Three user types: Principal, Administrator, EA
- Session management
- Error handling

### Logbook Page

- Add new stationary orders
- Auto-calculate total amount
- View all orders in table
- Filter by status
- Responsive design

### Order Fields

- Date
- School Name
- EMIS Number
- District
- Area Office
- Item Description
- Quantity
- Unit Price
- Total Amount (auto-calculated)
- Supplier
- Order Status (Pending/Approved/Delivered/Cancelled)

---

## Security Notes

### Current Implementation

- Client-side authentication (for demo/testing)
- Data stored locally in browser
- No server-side validation

### For Production

- [ ] Implement proper backend authentication
- [ ] Use HTTPS
- [ ] Hash passwords properly
- [ ] Add server-side validation
- [ ] Use a real database

---

## Next Steps

1. **Test the system** with sample data
2. **Customize** as needed (colors, fields, etc.)
3. **Train users** on how to use it
4. **Backup** your data regularly
5. **Monitor** for any issues

---

## Tips

- **Backup your data** regularly (export from browser localStorage)
- **Use strong passwords** in production
- **Test before deploying** to production
- **Document any customizations** you make

---

## Support

If you encounter issues:

1. Check this guide first
2. Review the README.md file
3. Check browser console for errors (F12)
4. Clear browser cache and try again
5. Ensure localStorage is enabled in your browser

---
