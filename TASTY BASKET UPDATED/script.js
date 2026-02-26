function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('sweetCart')) || [];
    cart.push({ name: name, price: price });
    localStorage.setItem('sweetCart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${name} added to cart!`);
}

function loadCartDisplay() {
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotal');
    
    if (!container) return; // Not on checkout page

    let cart = JSON.parse(localStorage.getItem('sweetCart')) || [];
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty. <a href="menu.html">Go to Menu</a></p>';
        totalEl.innerText = '$0.00';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>
                    $${item.price.toFixed(2)}
                    <button class="btn-remove" onclick="removeFromCart(${index})" title="Remove Item">&times;</button>
                </span>
            </div>
        `;
        total += item.price;
    });

    container.innerHTML = html;
    totalEl.innerText = '$' + total.toFixed(2);
}

function toggleAddress(show) {
    const addressGroup = document.getElementById('addressGroup');
    const paymentLabel = document.getElementById('paymentLabel');
    const paymentNote = document.getElementById('paymentNote');
    const cashOption = document.getElementById('cash-option');

    if (show) {
        // Delivery Mode
        addressGroup.classList.remove('hidden');
        addressGroup.querySelector('textarea').required = true;
        if (paymentLabel) paymentLabel.innerText = "Payment Method (50% Downpayment Required)";
        if (paymentNote) paymentNote.innerText = "To confirm your delivery, please transfer 50% of the total amount to one of the accounts below.";
        
        // Hide Cash Option for Delivery
        if (cashOption) {
            cashOption.classList.add('hidden');
            // If Cash was selected, uncheck it so user must pick a bank
            const cashInput = cashOption.querySelector('input');
            if (cashInput && cashInput.checked) {
                cashInput.checked = false;
                // Reset reference group visibility since we deselected Cash
                const refGroup = document.getElementById('refGroup');
                if(refGroup) refGroup.classList.remove('hidden');
            }
        }
    } else {
        // Pickup Mode
        addressGroup.classList.add('hidden');
        addressGroup.querySelector('textarea').required = false;
        if (paymentLabel) paymentLabel.innerText = "Payment Method";
        if (paymentNote) paymentNote.innerText = "Select your preferred payment method.";
        
        // Show Cash Option for Pickup
        if (cashOption) cashOption.classList.remove('hidden');
    }
}

function showPaymentDetails(type) {
    // Hide all payment details first
    document.querySelectorAll('.payment-details').forEach(el => el.classList.add('hidden'));
    // Show the selected one
    const el = document.getElementById(type + '-details');
    if(el) el.classList.remove('hidden');

    // Handle Reference Number Field
    const refGroup = document.getElementById('refGroup');
    const refInput = document.querySelector('input[name="paymentRef"]');
    
    if (type === 'cash') {
        // If Cash, hide reference number and make it not required
        if (refGroup) refGroup.classList.add('hidden');
        if (refInput) {
            refInput.required = false;
            refInput.value = "N/A"; // Auto-fill so form submits
        }
    } else {
        // If Bank/GCash, show reference number and make it required
        if (refGroup) refGroup.classList.remove('hidden');
        if (refInput) {
            refInput.required = true;
            if (refInput.value === "N/A") refInput.value = ""; // Clear auto-fill
        }
    }
}

function submitOrder(e) {
    e.preventDefault();
    
    // 1. Get Form Data
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    const orderType = form.querySelector('input[name="orderType"]:checked').value;
    const address = form.querySelector('textarea').value;
    const scheduledDate = form.querySelector('input[type="date"]').value;
    const scheduledTime = form.querySelector('input[type="time"]').value;
    const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked').value;
    const paymentRef = form.querySelector('input[name="paymentRef"]').value;

    // 2. Get Cart Data
    const cart = JSON.parse(localStorage.getItem('sweetCart')) || [];
    
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // 3. Create Order Object
    const newOrder = {
        id: Date.now(), // Unique ID based on timestamp
        customer: name,
        phone: phone,
        items: cart.map(item => item.name).join(", "),
        total: cart.reduce((sum, item) => sum + item.price, 0),
        status: 'Pending',
        type: orderType,
        address: orderType === 'delivery' ? address : 'N/A',
        scheduledDate: scheduledDate,
        scheduledTime: scheduledTime,
        paymentMethod: paymentMethod,
        paymentRef: paymentRef,
        date: new Date().toLocaleDateString()
    };

    // 4. Save to "Database" (LocalStorage)
    const orders = JSON.parse(localStorage.getItem('sweetOrders')) || [];
    orders.unshift(newOrder); // Add new order to the top of the list
    localStorage.setItem('sweetOrders', JSON.stringify(orders));

    // 5. Clear Cart and Redirect
    showOrderModal();
}

// --- New Features ---

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('sweetCart')) || [];
    const count = cart.length;
    const badges = document.querySelectorAll('.cart-count');
    
    badges.forEach(badge => {
        badge.innerText = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    });
}

function showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notification';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('sweetCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('sweetCart', JSON.stringify(cart));
    loadCartDisplay();
    updateCartCount();
}

function showOrderModal() {
    document.getElementById('orderModal').classList.add('show');
}

function closeOrderModal() {
    localStorage.removeItem('sweetCart');
    window.location.href = 'index.html';
}

// Initialize count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);