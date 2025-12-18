// Check authentication
window.addEventListener('DOMContentLoaded', function() {
    const user = sessionStorage.getItem('user');
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    const userData = JSON.parse(user);
    document.getElementById('userName').textContent = userData.name;
    document.getElementById('userRole').textContent = userData.role;
    
    // Set today's date as default
    document.getElementById('orderDate').valueAsDate = new Date();
    
    // Load existing orders
    loadOrders();
});

// Logout function
function logout() {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
}

// Calculate total amount automatically
document.getElementById('quantity').addEventListener('input', calculateTotal);
document.getElementById('unitPrice').addEventListener('input', calculateTotal);

function calculateTotal() {
    const quantity = parseFloat(document.getElementById('quantity').value) || 0;
    const unitPrice = parseFloat(document.getElementById('unitPrice').value) || 0;
    const total = quantity * unitPrice;
    document.getElementById('totalAmount').value = total.toFixed(2);
}

// Handle form submission
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formError = document.getElementById('formError');
    formError.classList.remove('show');
    
    // Get form data
    const orderData = {
        orderDate: document.getElementById('orderDate').value,
        schoolName: document.getElementById('schoolName').value,
        emisNo: document.getElementById('emisNo').value,
        district: document.getElementById('district').value,
        areaOffice: document.getElementById('areaOffice').value,
        itemDescription: document.getElementById('itemDescription').value,
        quantity: document.getElementById('quantity').value,
        unitPrice: document.getElementById('unitPrice').value,
        totalAmount: document.getElementById('totalAmount').value,
        supplier: document.getElementById('supplier').value,
        orderStatus: document.getElementById('orderStatus').value,
        createdBy: JSON.parse(sessionStorage.getItem('user')).username,
        createdAt: new Date().toISOString()
    };
    
    // Validate required fields
    if (!orderData.orderDate || !orderData.schoolName || !orderData.district || 
        !orderData.areaOffice || !orderData.itemDescription || !orderData.quantity) {
        formError.textContent = 'Please fill in all required fields';
        formError.classList.add('show');
        return;
    }
    
    // Save to localStorage (in production, this would be sent to backend)
    saveOrder(orderData);
    
    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.classList.add('show');
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
    
    // Reset form
    document.getElementById('orderForm').reset();
    document.getElementById('orderDate').valueAsDate = new Date();
    
    // Reload orders table
    loadOrders();
});

// Save order to localStorage
function saveOrder(orderData) {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orderData.id = Date.now(); // Simple ID generation
    orders.unshift(orderData); // Add to beginning of array
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Load and display orders
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const tableBody = document.getElementById('ordersTableBody');
    
    if (orders.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 20px; color: #999;">No orders found. Add your first order above.</td></tr>';
        return;
    }
    
    tableBody.innerHTML = orders.map(order => `
        <tr>
            <td>${formatDate(order.orderDate)}</td>
            <td>${order.schoolName}</td>
            <td>${order.district}</td>
            <td>${order.itemDescription.substring(0, 50)}${order.itemDescription.length > 50 ? '...' : ''}</td>
            <td>${order.quantity}</td>
            <td>R ${parseFloat(order.totalAmount || 0).toFixed(2)}</td>
            <td><span class="status-badge status-${order.orderStatus.toLowerCase()}">${order.orderStatus}</span></td>
        </tr>
    `).join('');
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Add some sample data for demonstration (optional)
function addSampleData() {
    const sampleOrders = [
        {
            id: 1,
            orderDate: '2025-01-15',
            schoolName: 'Malusi Primary School',
            emisNo: '640101412',
            district: 'Ndubanala',
            areaOffice: 'Edumbe',
            itemDescription: 'A4 Paper, Pens (Blue & Black), Staplers, Paper Clips',
            quantity: 50,
            unitPrice: 25.50,
            totalAmount: 1275.00,
            supplier: 'Office Supplies Co.',
            orderStatus: 'Delivered',
            createdBy: 'admin1',
            createdAt: new Date().toISOString()
        },
        {
            id: 2,
            orderDate: '2025-01-20',
            schoolName: 'Nkosi High School',
            emisNo: '640101413',
            district: 'Ndubanala',
            areaOffice: 'Edumbe',
            itemDescription: 'Exercise Books, Rulers, Erasers, Pencils',
            quantity: 100,
            unitPrice: 15.00,
            totalAmount: 1500.00,
            supplier: 'School Supplies Ltd',
            orderStatus: 'Pending',
            createdBy: 'principal1',
            createdAt: new Date().toISOString()
        }
    ];
    
    // Only add sample data if no orders exist
    const existingOrders = localStorage.getItem('orders');
    if (!existingOrders) {
        localStorage.setItem('orders', JSON.stringify(sampleOrders));
        loadOrders();
    }
}

// Uncomment to add sample data on first load
// addSampleData();
