document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const cartIcon = document.getElementById('cartIcon');
    const closeSidebar = document.getElementById('closeSidebar');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    // Cart data
    let cart = [];

    // Open sidebar
    cartIcon.addEventListener('click', () => {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close sidebar
    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close sidebar when clicking on overlay
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Add to cart functionality
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const name = button.getAttribute('data-name');
            const price = parseFloat(button.getAttribute('data-price').replace('$', ''));
            const image = button.getAttribute('data-image');

            addToCart(id, name, price, image);
        });
    });

    // Add item to cart
    function addToCart(id, name, price, image) {
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id,
                name,
                price,
                image,
                quantity: 1
            });
        }
        
        updateCart();

        // Open sidebar when adding an item
        if (!sidebar.classList.contains('active')) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Remove item from cart
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    // Update quantity
    function updateQuantity(id, newQuantity) {
        if (newQuantity < 1) {
            removeFromCart(id);
            return;
        }

        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity = newQuantity;
            updateCart();
        }
    }

    // Update cart display 
    function updateCart() {
        // Update cart items
        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            cartItems.innerHTML = '';
        } else {
            emptyCart.style.display = 'none';

            cartItems.innerHTML = cart.map(item => `
                <li class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity('${item.id}', parseInt(this.value))">
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart('${item.id}')">🗑️</button>
                </li>
            `).join('');
        }

        // Update total 
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `$${total.toFixed(2)}`;

        // Update cart count
        const itemCount = cart.reduce((count, item) => count + item.quantity, 0);
        cartCount.textContent = itemCount;
    }

    // Make functions globally available
    window.removeFromCart = removeFromCart;
    window.updateQuantity = updateQuantity;

    // Initialize cart
    updateCart();
});