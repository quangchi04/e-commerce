/**
 * ============================================
 * CART - Logic giỏ hàng
 * ============================================
 */

const Cart = {
    // Lấy giỏ hàng từ storage
    getCart: () => {
        return Storage.getCart();
    },

    // Thêm sản phẩm vào giỏ
    addItem: (productId, quantity = 1) => {
        const products = PRODUCTS_DATA;
        const product = products.find(p => p.id === parseInt(productId));
        
        if (!product) {
            UI.showToast('Lỗi', 'Sản phẩm không tồn tại!', 'error');
            return false;
        }

        let cart = Cart.getCart();
        const existingIndex = cart.findIndex(item => item.id === productId);
        
        if (existingIndex > -1) {
            cart[existingIndex].quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity,
                maxStock: product.stock
            });
        }
        
        Storage.saveCart(cart);
        UI.updateCartBadge();
        UI.showToast('Thành công', `Đã thêm "${product.name}" vào giỏ hàng!`, 'success');
        
        return true;
    },

    // Xóa sản phẩm khỏi giỏ
    removeItem: (productId) => {
        let cart = Cart.getCart();
        const productIndex = cart.findIndex(item => item.id === parseInt(productId));
        
        if (productIndex > -1) {
            const productName = cart[productIndex].name;
            cart.splice(productIndex, 1);
            Storage.saveCart(cart);
            UI.updateCartBadge();
            UI.showToast('Đã xóa', `Đã xóa "${productName}" khỏi giỏ hàng!`, 'info');
            return true;
        }
        
        return false;
    },

    // Cập nhật số lượng
    updateQuantity: (productId, quantity) => {
        let cart = Cart.getCart();
        const productIndex = cart.findIndex(item => item.id === parseInt(productId));
        
        if (productIndex > -1) {
            if (quantity <= 0) {
                return Cart.removeItem(productId);
            }
            
            const maxStock = cart[productIndex].maxStock;
            if (quantity > maxStock) {
                UI.showToast('Cảnh báo', `Số lượng vượt quá tồn kho (${maxStock})!`, 'warning');
                quantity = maxStock;
            }
            
            cart[productIndex].quantity = quantity;
            Storage.saveCart(cart);
            return true;
        }
        
        return false;
    },

    // Tăng số lượng
    increaseQuantity: (productId) => {
        let cart = Cart.getCart();
        const product = cart.find(item => item.id === parseInt(productId));
        
        if (product && product.quantity < product.maxStock) {
            return Cart.updateQuantity(productId, product.quantity + 1);
        }
        
        return false;
    },

    // Giảm số lượng
    decreaseQuantity: (productId) => {
        let cart = Cart.getCart();
        const product = cart.find(item => item.id === parseInt(productId));
        
        if (product && product.quantity > 1) {
            return Cart.updateQuantity(productId, product.quantity - 1);
        }
        
        return false;
    },

    // Tính tổng tiền
    getTotal: () => {
        const cart = Cart.getCart();
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    // Đếm tổng sản phẩm
    getTotalItems: () => {
        const cart = Cart.getCart();
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    },

    // Xóa toàn bộ giỏ hàng
    clearCart: () => {
        Storage.saveCart([]);
        UI.updateCartBadge();
        UI.showToast('Đã xóa', 'Giỏ hàng đã được xóa!', 'info');
    }
};

// Wishlist
const Wishlist = {
    getWishlist: () => {
        return Storage.getWishlist();
    },

    toggle: (productId) => {
        let wishlist = Wishlist.getWishlist();
        const index = wishlist.indexOf(parseInt(productId));
        
        if (index > -1) {
            wishlist.splice(index, 1);
            Storage.saveWishlist(wishlist);
            UI.showToast('Đã xóa', 'Đã xóa khỏi danh sách yêu thích!', 'info');
            return false;
        } else {
            wishlist.push(parseInt(productId));
            Storage.saveWishlist(wishlist);
            UI.showToast('Thành công', 'Đã thêm vào danh sách yêu thích!', 'success');
            return true;
        }
    },

    isWishlisted: (productId) => {
        const wishlist = Wishlist.getWishlist();
        return wishlist.includes(parseInt(productId));
    }
};

window.Cart = Cart;
window.Wishlist = Wishlist;
