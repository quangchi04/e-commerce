/**
 * ============================================
 * STORAGE - Quản lý LocalStorage
 * ============================================
 */

const Storage = {
    KEYS: {
        CART: 'kimngoc_cart',
        WISHLIST: 'kimngoc_wishlist',
        THEME: 'kimngoc_theme'
    },

    // Lưu giỏ hàng
    saveCart: (cart) => {
        try {
            localStorage.setItem(Storage.KEYS.CART, JSON.stringify(cart));
            return true;
        } catch (e) {
            console.error('Lỗi khi lưu giỏ hàng:', e);
            return false;
        }
    },

    // Lấy giỏ hàng
    getCart: () => {
        try {
            const cart = localStorage.getItem(Storage.KEYS.CART);
            return cart ? JSON.parse(cart) : [];
        } catch (e) {
            console.error('Lỗi khi đọc giỏ hàng:', e);
            return [];
        }
    },

    // Lưu wishlist
    saveWishlist: (wishlist) => {
        try {
            localStorage.setItem(Storage.KEYS.WISHLIST, JSON.stringify(wishlist));
            return true;
        } catch (e) {
            console.error('Lỗi khi lưu wishlist:', e);
            return false;
        }
    },

    // Lấy wishlist
    getWishlist: () => {
        try {
            const wishlist = localStorage.getItem(Storage.KEYS.WISHLIST);
            return wishlist ? JSON.parse(wishlist) : [];
        } catch (e) {
            console.error('Lỗi khi đọc wishlist:', e);
            return [];
        }
    },

    // Lưu theme
    saveTheme: (theme) => {
        try {
            localStorage.setItem(Storage.KEYS.THEME, theme);
            return true;
        } catch (e) {
            console.error('Lỗi khi lưu theme:', e);
            return false;
        }
    },

    // Lấy theme
    getTheme: () => {
        try {
            return localStorage.getItem(Storage.KEYS.THEME) || 'light';
        } catch (e) {
            return 'light';
        }
    },

    // Xóa tất cả
    clearAll: () => {
        try {
            Object.values(Storage.KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
            return true;
        } catch (e) {
            console.error('Lỗi khi xóa localStorage:', e);
            return false;
        }
    }
};

window.Storage = Storage;
