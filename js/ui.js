/**
 * ============================================
 * UI HELPERS - Các hàm tiện ích UI
 * ============================================
 */

const UI = {
    // Format tiền VND
    formatPrice: (price) => {
        return new Intl.NumberFormat('vi-VN').format(price) + ' ₫';
    },

    // Format số đánh giá
    formatReviews: (count) => {
        if (count >= 1000) {
            return (count / 1000).toFixed(1) + 'k';
        }
        return count.toString();
    },

    // Tạo star rating HTML
    createStars: (rating) => {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 >= 0.5;
        
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars && hasHalf) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return stars;
    },

    // Tạo badge HTML
    createBadge: (badge) => {
        if (!badge) return '';
        const badgeClass = badge === 'new' ? 'badge-new' : 
                          badge === 'hot' ? 'badge-hot' : 'badge-sale';
        const badgeText = badge === 'new' ? 'Mới' : 
                         badge === 'hot' ? 'Hot' : 'Giảm giá';
        return `<span class="badge ${badgeClass}">${badgeText}</span>`;
    },

    // Tạo product card HTML
    createProductCard: (product, isWishlist = false) => {
        const discount = product.originalPrice 
            ? Math.round((1 - product.price / product.originalPrice) * 100) 
            : 0;
        
        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <div class="product-badges">
                        ${UI.createBadge(product.badge)}
                        ${discount > 0 ? `<span class="badge badge-sale">-${discount}%</span>` : ''}
                    </div>
                    <button class="wishlist-btn ${isWishlist ? 'active' : ''}" data-product-id="${product.id}" title="Yêu thích">
                        <i class="${isWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.categoryName}</span>
                    <h3 class="product-name" onclick="window.location.href='product.html?id=${product.id}'">${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${UI.createStars(product.rating)}</span>
                        <span class="rating-count">(${UI.formatReviews(product.reviews)})</span>
                    </div>
                    <div class="product-price">
                        <span class="price-current">${UI.formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="price-old">${UI.formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                    <button class="btn-add-cart" data-product-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Thêm vào giỏ
                    </button>
                </div>
            </div>
        `;
    },

    // Tạo pagination HTML
    createPagination: (currentPage, totalPages) => {
        if (totalPages <= 1) return '';
        
        let html = '';
        
        // Previous button
        html += `<button ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">
                    <i class="fas fa-chevron-left"></i>
                 </button>`;
        
        // Page numbers
        const maxVisible = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        let endPage = Math.min(totalPages, startPage + maxVisible - 1);
        
        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }
        
        if (startPage > 1) {
            html += `<button data-page="1">1</button>`;
            if (startPage > 2) {
                html += `<span class="dots">...</span>`;
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            html += `<button data-page="${i}" ${i === currentPage ? 'class="active"' : ''}>${i}</button>`;
        }
        
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                html += `<span class="dots">...</span>`;
            }
            html += `<button data-page="${totalPages}">${totalPages}</button>`;
        }
        
        // Next button
        html += `<button ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">
                    <i class="fas fa-chevron-right"></i>
                 </button>`;
        
        return html;
    },

    // Hiển thị toast notification
    showToast: (title, message, type = 'success') => {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        
        const iconMap = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas ${iconMap[type] || iconMap.success}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close"><i class="fas fa-times"></i></button>
        `;
        
        container.appendChild(toast);
        
        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        });
        
        // Auto remove after 3s
        setTimeout(() => {
            if (toast.parentElement) {
                toast.classList.add('removing');
                setTimeout(() => toast.remove(), 300);
            }
        }, 3000);
    },

    // Cập nhật cart badge
    updateCartBadge: () => {
        const badge = document.getElementById('cartBadge');
        if (!badge) return;
        
        const cart = Storage.getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    },

    // Toggle theme
    toggleTheme: () => {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        Storage.saveTheme(newTheme);
        
        const icon = document.querySelector('#themeToggle i');
        if (icon) {
            icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    },

    // Apply saved theme
    applyTheme: () => {
        const savedTheme = Storage.getTheme();
        document.body.setAttribute('data-theme', savedTheme);
        
        const icon = document.querySelector('#themeToggle i');
        if (icon) {
            icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    },

    // Lazy load image
    lazyLoadImage: (img) => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    },

    // Debounce function
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

window.UI = UI;
