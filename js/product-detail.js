/**
 * ============================================
 * PRODUCT DETAIL - Trang chi tiết sản phẩm
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // Lấy product ID từ URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        window.location.href = 'index.html';
        return;
    }

    // DOM Elements
    const productDetail = document.getElementById('productDetail');
    const relatedGrid = document.getElementById('relatedGrid');
    const breadcrumbCategory = document.getElementById('breadcrumbCategory');
    const breadcrumbProduct = document.getElementById('breadcrumbProduct');

    // State
    let currentProduct = null;
    let selectedQuantity = 1;
    let selectedImageIndex = 0;

    init();

    async function init() {
        UI.applyTheme();
        UI.updateCartBadge();
        await loadProduct();
        setupEventListeners();
    }

    async function loadProduct() {
        try {
            // Giả lập loading
            await new Promise(resolve => setTimeout(resolve, 500));

            currentProduct = await ProductAPI.getById(productId);

            if (!currentProduct) {
                productDetail.innerHTML = `
                    <div style="text-align: center; padding: 48px;">
                        <i class="fas fa-exclamation-triangle" style="font-size: 48px; color: var(--text-light);"></i>
                        <h3>Sản phẩm không tồn tại</h3>
                        <a href="index.html" class="btn btn-primary"> Quay lại trang chủ</a>
                    </div>
                `;
                return;
            }

            renderProductDetail();
            loadRelatedProducts();

        } catch (error) {
            console.error('Lỗi khi tải sản phẩm:', error);
            UI.showToast('Lỗi', 'Không thể tải sản phẩm!', 'error');
        }
    }

    function renderProductDetail() {
        const product = currentProduct;
        const discount = product.originalPrice 
            ? Math.round((1 - product.price / product.originalPrice) * 100) 
            : 0;
        const isWishlisted = Wishlist.isWishlisted(product.id);

        // Update breadcrumb
        breadcrumbCategory.textContent = product.categoryName;
        breadcrumbProduct.textContent = product.name;

        // Update page title
        document.title = `${product.name} - Kim Ngọc`;

        productDetail.innerHTML = `
            <div class="product-gallery">
                <div class="product-main-image">
                    <img src="${product.images[selectedImageIndex]}" alt="${product.name}" id="mainImage">
                </div>
                <div class="product-thumbnails">
                    ${product.images.map((img, index) => `
                        <div class="thumb ${index === selectedImageIndex ? 'active' : ''}" data-index="${index}">
                            <img src="${img}" alt="${product.name}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="product-info-detail">
                <h1 class="product-title">${product.name}</h1>
                
                <div class="product-meta">
                    <div class="meta-item">
                        <span class="stars">${UI.createStars(product.rating)}</span>
                        <span>${product.rating}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-comment-alt"></i>
                        <span>${UI.formatReviews(product.reviews)} đánh giá</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-box"></i>
                        <span>${product.stock} sản phẩm có sẵn</span>
                    </div>
                </div>
                
                <div class="product-price-detail">
                    <span class="price-detail-current">${UI.formatPrice(product.price)}</span>
                    ${product.originalPrice ? `
                        <span class="price-detail-old">${UI.formatPrice(product.originalPrice)}</span>
                        <span class="price-discount">-${discount}%</span>
                    ` : ''}
                </div>
                
                <p class="product-description">${product.description}</p>
                
                <div class="product-options">
                    <label class="option-label">Số lượng:</label>
                    <div class="quantity-selector">
                        <button class="qty-btn" id="decreaseQty">-</button>
                        <input type="number" class="qty-input" id="quantityInput" value="1" min="1" max="${product.stock}">
                        <button class="qty-btn" id="increaseQty">+</button>
                        <span class="stock-info">Còn ${product.stock} sản phẩm</span>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <button class="btn-add-cart-detail" id="addToCartBtn">
                        <i class="fas fa-cart-plus"></i> Thêm vào giỏ hàng
                    </button>
                    <button class="btn-wishlist-detail ${isWishlisted ? 'active' : ''}" id="wishlistBtn" title="Yêu thích">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
    }

    function loadRelatedProducts() {
        const relatedProducts = PRODUCTS_DATA
            .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
            .slice(0, 4);

        const wishlist = Wishlist.getWishlist();

        relatedGrid.innerHTML = relatedProducts.map(product => 
            UI.createProductCard(product, wishlist.includes(product.id))
        ).join('');

        // Bind events
        relatedGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                Cart.addItem(btn.dataset.productId);
            });
        });

        relatedGrid.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                const isActive = Wishlist.toggle(productId);
                btn.classList.toggle('active', isActive);
                btn.querySelector('i').className = isActive ? 'fas fa-heart' : 'far fa-heart';
            });
        });
    }

    function setupEventListeners() {
        // Quantity controls
        const decreaseBtn = document.getElementById('decreaseQty');
        const increaseBtn = document.getElementById('increaseQty');
        const quantityInput = document.getElementById('quantityInput');

        decreaseBtn?.addEventListener('click', () => {
            if (selectedQuantity > 1) {
                selectedQuantity--;
                quantityInput.value = selectedQuantity;
            }
        });

        increaseBtn?.addEventListener('click', () => {
            if (selectedQuantity < currentProduct.stock) {
                selectedQuantity++;
                quantityInput.value = selectedQuantity;
            }
        });

        quantityInput?.addEventListener('change', (e) => {
            let value = parseInt(e.target.value) || 1;
            if (value < 1) value = 1;
            if (value > currentProduct.stock) value = currentProduct.stock;
            selectedQuantity = value;
            e.target.value = value;
        });

        // Add to cart
        document.getElementById('addToCartBtn')?.addEventListener('click', () => {
            Cart.addItem(currentProduct.id, selectedQuantity);
        });

        // Wishlist
        document.getElementById('wishlistBtn')?.addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const isActive = Wishlist.toggle(currentProduct.id);
            btn.classList.toggle('active', isActive);
            btn.querySelector('i').className = isActive ? 'fas fa-heart' : 'far fa-heart';
        });

        // Thumbnail clicks
        document.querySelectorAll('.thumb').forEach(thumb => {
            thumb.addEventListener('click', () => {
                selectedImageIndex = parseInt(thumb.dataset.index);
                document.getElementById('mainImage').src = currentProduct.images[selectedImageIndex];
                document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });

        // Theme toggle
        document.getElementById('themeToggle')?.addEventListener('click', () => {
            UI.toggleTheme();
        });
    }
});
