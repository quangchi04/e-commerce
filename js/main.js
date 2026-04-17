/**
 * ============================================
 * MAIN.JS - Logic chính cho trang index
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // Các biến state
    let allProducts = [];
    let filteredProducts = [];
    let currentPage = 1;
    let itemsPerPage = 8;
    let currentCategory = 'all';
    let currentSort = 'default';
    let minPrice = 0;
    let maxPrice = Infinity;
    let searchQuery = '';
    let showWishlistOnly = false;

    // DOM Elements
    const productsContainer = document.getElementById('productsContainer');
    const productsGrid = document.getElementById('productsGrid');
    const pagination = document.getElementById('pagination');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceSort = document.getElementById('priceSort');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const applyPriceBtn = document.getElementById('applyPriceFilter');
    const themeToggle = document.getElementById('themeToggle');
    const showWishlistBtn = document.getElementById('showWishlist');

    // Khởi tạo
    init();

    async function init() {
        UI.applyTheme();
        UI.updateCartBadge();
        await loadProducts();
        setupEventListeners();
    }

    // Load sản phẩm từ API
    async function loadProducts() {
        try {
            // Hiện skeleton loading
            productsGrid.style.display = 'grid';
            productsContainer.style.display = 'none';
            
            // Giả lập loading delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            allProducts = await ProductAPI.getAll();
            applyFilters();
            
        } catch (error) {
            console.error('Lỗi khi tải sản phẩm:', error);
            UI.showToast('Lỗi', 'Không thể tải sản phẩm. Vui lòng thử lại!', 'error');
        }
    }

    // Áp dụng bộ lọc
    function applyFilters() {
        filteredProducts = [...allProducts];
        const wishlist = Wishlist.getWishlist();

        // Lọc theo wishlist
        if (showWishlistOnly) {
            filteredProducts = filteredProducts.filter(p => wishlist.includes(p.id));
        }

        // Lọc theo danh mục
        if (currentCategory !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
        }

        // Lọc theo khoảng giá
        filteredProducts = filteredProducts.filter(p => 
            p.price >= minPrice && p.price <= maxPrice
        );

        // Lọc theo tìm kiếm
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filteredProducts = filteredProducts.filter(p => 
                p.name.toLowerCase().includes(query) ||
                p.categoryName.toLowerCase().includes(query)
            );
        }

        // Sắp xếp
        if (currentSort === 'low') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'high') {
            filteredProducts.sort((a, b) => b.price - a.price);
        }

        currentPage = 1;
        renderProducts();
    }

    // Render sản phẩm
    function renderProducts() {
        if (filteredProducts.length === 0) {
            productsContainer.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 48px;">
                    <i class="fas fa-search" style="font-size: 48px; color: var(--text-light); margin-bottom: 16px;"></i>
                    <h3>Không tìm thấy sản phẩm</h3>
                    <p>Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
                </div>
            `;
            productsContainer.style.display = 'grid';
            productsGrid.style.display = 'none';
            pagination.innerHTML = '';
            return;
        }

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageProducts = filteredProducts.slice(startIndex, endIndex);
        const wishlist = Wishlist.getWishlist();

        productsContainer.innerHTML = pageProducts.map(product => 
            UI.createProductCard(product, wishlist.includes(product.id))
        ).join('');

        // Ẩn skeleton, hiện sản phẩm
        productsGrid.style.display = 'none';
        productsContainer.style.display = 'grid';

        // Render pagination
        const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
        pagination.innerHTML = UI.createPagination(currentPage, totalPages);

        // Bind events cho các sản phẩm mới
        bindProductEvents();
    }

    // Bind events cho product cards
    function bindProductEvents() {
        // Add to cart buttons
        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                Cart.addItem(productId);
            });
        });

        // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                const isActive = Wishlist.toggle(productId);
                btn.classList.toggle('active', isActive);
                btn.querySelector('i').className = isActive ? 'fas fa-heart' : 'far fa-heart';
            });
        });
    }

    // Setup event listeners
    function setupEventListeners() {
        // Search với debounce
        const debouncedSearch = UI.debounce((value) => {
            searchQuery = value;
            applyFilters();
        }, 300);

        searchInput?.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });

        searchInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchQuery = e.target.value;
                applyFilters();
            }
        });

        // Category filter
        categoryFilter?.addEventListener('change', (e) => {
            currentCategory = e.target.value;
            applyFilters();
        });

        // Price sort
        priceSort?.addEventListener('change', (e) => {
            currentSort = e.target.value;
            applyFilters();
        });

        // Price filter
        applyPriceBtn?.addEventListener('click', () => {
            minPrice = parseInt(minPriceInput?.value) || 0;
            maxPrice = parseInt(maxPriceInput?.value) || Infinity;
            if (minPriceInput?.value === '') minPrice = 0;
            if (maxPriceInput?.value === '') maxPrice = Infinity;
            applyFilters();
        });

        // Clear price filter
        [minPriceInput, maxPriceInput]?.forEach(input => {
            input?.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    minPrice = parseInt(minPriceInput?.value) || 0;
                    maxPrice = parseInt(maxPriceInput?.value) || Infinity;
                    applyFilters();
                }
            });
        });

        // Pagination
        pagination?.addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-page]');
            if (btn && !btn.disabled) {
                currentPage = parseInt(btn.dataset.page);
                renderProducts();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });

        // Theme toggle
        themeToggle?.addEventListener('click', () => {
            UI.toggleTheme();
        });

        // Wishlist toggle
        showWishlistBtn?.addEventListener('click', () => {
            showWishlistOnly = !showWishlistOnly;
            showWishlistBtn.classList.toggle('active', showWishlistOnly);
            showWishlistBtn.innerHTML = showWishlistOnly 
                ? '<i class="fas fa-heart"></i> Đang xem Yêu thích' 
                : '<i class="fas fa-heart"></i> Yêu thích';
            applyFilters();
        });

        // Lazy load images
        const observerOptions = {
            root: null,
            rootMargin: '50px',
            threshold: 0.1
        };

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    UI.lazyLoadImage(img);
                    imageObserver.unobserve(img);
                }
            });
        }, observerOptions);

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
});
