/**
 * ============================================
 * CART PAGE - Trang giỏ hàng
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const cartItemsList = document.getElementById('cartItemsList');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');
    const checkoutModal = document.getElementById('checkoutModal');
    const successModal = document.getElementById('successModal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const closeModal = document.getElementById('closeModal');
    const checkoutForm = document.getElementById('checkoutForm');

    init();

    function init() {
        UI.applyTheme();
        UI.updateCartBadge();
        renderCart();
        setupEventListeners();
    }

    function renderCart() {
        const cart = Cart.getCart();

        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            cartItemsList.style.display = 'none';
            cartSummary.style.display = 'none';
            return;
        }

        emptyCart.style.display = 'none';
        cartItemsList.style.display = 'flex';
        cartSummary.style.display = 'block';

        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">${UI.formatPrice(item.price)}</span>
                </div>
                <div class="cart-item-quantity">
                    <button class="decrease-qty" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-qty" data-id="${item.id}">+</button>
                </div>
                <div class="cart-item-total">${UI.formatPrice(item.price * item.quantity)}</div>
                <button class="cart-item-remove" data-id="${item.id}" title="Xóa sản phẩm">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `).join('');

        updateSummary();
        bindCartEvents();
    }

    function updateSummary() {
        const cart = Cart.getCart();
        const totalItems = Cart.getTotalItems();
        const subtotal = Cart.getTotal();

        document.getElementById('totalItems').textContent = `${totalItems} sản phẩm`;
        document.getElementById('subtotal').textContent = UI.formatPrice(subtotal);
        document.getElementById('totalPrice').textContent = UI.formatPrice(subtotal);
    }

    function bindCartEvents() {
        // Decrease quantity
        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                Cart.decreaseQuantity(btn.dataset.id);
                renderCart();
            });
        });

        // Increase quantity
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                Cart.increaseQuantity(btn.dataset.id);
                renderCart();
            });
        });

        // Remove item
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                Cart.removeItem(btn.dataset.id);
                renderCart();
            });
        });
    }

    function setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle')?.addEventListener('click', () => {
            UI.toggleTheme();
        });

        // Checkout button
        checkoutBtn?.addEventListener('click', openCheckoutModal);

        // Close modal
        closeModal?.addEventListener('click', closeCheckoutModal);
        
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal-overlay')) {
                    closeCheckoutModal();
                    closeSuccessModal();
                }
            });
        });

        // Form submission
        checkoutForm?.addEventListener('submit', handleCheckout);

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeCheckoutModal();
                closeSuccessModal();
            }
        });
    }

    function openCheckoutModal() {
        const cart = Cart.getCart();
        if (cart.length === 0) return;

        // Update modal summary
        document.getElementById('modalTotalItems').textContent = `${Cart.getTotalItems()} sản phẩm`;
        document.getElementById('modalTotalPrice').textContent = UI.formatPrice(Cart.getTotal());

        checkoutModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCheckoutModal() {
        checkoutModal.classList.remove('active');
        document.body.style.overflow = '';
        checkoutForm.reset();
        clearFormErrors();
    }

    function closeSuccessModal() {
        successModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function handleCheckout(e) {
        e.preventDefault();

        const name = document.getElementById('customerName');
        const phone = document.getElementById('customerPhone');
        const address = document.getElementById('customerAddress');

        // Validate
        let isValid = true;
        clearFormErrors();

        if (!name.value.trim()) {
            showFormError(name, 'Vui lòng nhập họ và tên');
            isValid = false;
        }

        if (!phone.value.trim() || !/^[0-9]{10,11}$/.test(phone.value.trim())) {
            showFormError(phone, 'Số điện thoại không hợp lệ (10-11 số)');
            isValid = false;
        }

        if (!address.value.trim()) {
            showFormError(address, 'Vui lòng nhập địa chỉ giao hàng');
            isValid = false;
        }

        if (!isValid) return;

        // Tạo order ID giả lập
        const orderId = 'ORD' + Date.now().toString().slice(-8);
        
        // Đóng modal checkout, mở modal thành công
        closeCheckoutModal();
        document.getElementById('orderId').textContent = orderId;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Xóa giỏ hàng
        Cart.clearCart();
        setTimeout(() => {
            closeSuccessModal();
            renderCart();
        }, 5000);
    }

    function showFormError(input, message) {
        input.classList.add('error');
        const errorSpan = input.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains('error-message')) {
            errorSpan.textContent = message;
            errorSpan.style.display = 'block';
        }
    }

    function clearFormErrors() {
        document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    }
});
