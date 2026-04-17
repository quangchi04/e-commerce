/**
 * ============================================
 * PRODUCTS DATA - Trang sức (mock, có thể thay API)
 * ============================================
 */

const PRODUCTS_DATA = [
    {
        id: 1,
        name: "Nhẫn nữ vàng 18K đính đá CZ",
        category: "gold",
        categoryName: "Trang sức vàng",
        price: 18990000,
        originalPrice: 21990000,
        rating: 4.9,
        reviews: 856,
        image: "https://www.tierra.vn/wp-content/uploads/2024/12/1-new-2.webp",
        images: [
            "https://www.tierra.vn/wp-content/uploads/2024/12/3-new-2.webp",
            "https://www.tierra.vn/wp-content/uploads/2024/12/4-new-2.webp",
            "https://www.tierra.vn/wp-content/uploads/2024/12/5-new-2.webp"
        ],
        description: "Nhẫn nữ chất liệu vàng 18K, đính đá CZ cắt giác sáng. Thiết kế tinh tế, phù hợp làm quà hoặc đeo hàng ngày. Có giấy kiểm định hàm lượng vàng.",
        stock: 32,
        badge: "hot"
    },
    {
        id: 2,
        name: "Mặt dây chuyền DLM2103",
        category: "gold",
        categoryName: "Trang sức vàng",
        price: 32500000,
        originalPrice: 35900000,
        rating: 4.8,
        reviews: 412,
        image: "https://www.tierra.vn/wp-content/uploads/2025/08/DLM2103-VT-1.webp",
        images: [
            "https://www.tierra.vn/wp-content/uploads/2025/08/DLM2103-VT-1.webp",
            
        ],
        description: "Dây chuyền vàng 18K dạng mắt xích mảnh, bề mặt bóng cao. Khóa gài chắc chắn, chiều dài chuẩn 42cm. Bảo hành đánh bóng 12 tháng.",
        stock: 18,
        badge: "new"
    },
    {
        id: 3,
        name: "Lắc tay vàng 14K charm tim",
        category: "gold",
        categoryName: "Trang sức vàng",
        price: 12450000,
        originalPrice: null,
        rating: 4.7,
        reviews: 1203,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
        images: [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800"
        ],
        description: "Lắc tay vàng 14K với charm hình tim, phù hợp phong cách trẻ trung. Có thể điều chỉnh size cổ tay nhờ mắt nối dài.",
        stock: 45,
        badge: "sale"
    },
    {
        id: 4,
        name: "Bông tai vàng 18K cổ điển",
        category: "gold",
        categoryName: "Trang sức vàng",
        price: 8750000,
        originalPrice: 9990000,
        rating: 4.6,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
        images: [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800",
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800"
        ],
        description: "Bông tai vàng 18K thiết kế cổ điển, nhẹ tai, bề mặt phủ sáng. Đóng gói hộp quà cao cấp.",
        stock: 60,
        badge: "sale"
    },
    {
        id: 5,
        name: "Nhẫn nữ KC DLN4301",
        category: "silver",
        categoryName: "Trang sức bạc",
        price: 1890000,
        originalPrice: 2290000,
        rating: 4.5,
        reviews: 2341,
        image: "https://www.tierra.vn/wp-content/uploads/2026/03/DLN4301_3-T.webp",
        images: [
            "https://www.tierra.vn/wp-content/uploads/2026/03/DLN4301_1-T.webp",
            "https://www.tierra.vn/wp-content/uploads/2026/03/DLN4301_4-T.webp"
        ],
        description: "Nhẫn bạc 925 xi bạch kim, đính đá Opal tổng hợp ánh xanh. Chống oxy hóa, dễ vệ sinh tại cửa hàng.",
        stock: 88,
        badge: "hot"
    },
    {
        id: 6,
        name: "Vòng tay bạc charm cỏ bốn lá",
        category: "silver",
        categoryName: "Trang sức bạc",
        price: 1290000,
        originalPrice: null,
        rating: 4.8,
        reviews: 990,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
        images: [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800",
            "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800"
        ],
        description: "Vòng tay bạc 925 với charm cỏ bốn lá may mắn. Dây rút linh hoạt, phù hợp cổ tay 14–18cm.",
        stock: 120,
        badge: "new"
    },
    {
        id: 7,
        name: "Dây chuyền bạc nữ đính kim cương Moissanite tròn cách điệu LILI_413898",
        category: "silver",
        categoryName: "Trang sức bạc",
        price: 2150000,
        originalPrice: 2490000,
        rating: 4.4,
        reviews: 445,
        image: "https://lili.vn/wp-content/uploads/2022/06/Mat-day-chuyen-bac-nu-dinh-kim-cuong-Moissanite-tron-cach-dieu-LILI_413898_6-400x400.jpg.webp",
        images: [
            "https://lili.vn/wp-content/uploads/2022/06/Mat-day-chuyen-bac-nu-dinh-kim-cuong-Moissanite-tron-cach-dieu-LILI_413898_6.jpg.webp",
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800"
        ],
        description: "Dây chuyền bạc 925 mặt trăng khắc laser tinh xảo. Dây snake chain mảnh, dài 45cm.",
        stock: 72,
        badge: "sale"
    },
    {
        id: 8,
        name: "Nhẫn kim cương tự nhiên 0.3 carat",
        category: "diamond",
        categoryName: "Kim cương & đá quý",
        price: 89900000,
        originalPrice: 99900000,
        rating: 5.0,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
        images: [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800",
            "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=800",
            "https://images.unsplash.com/photo-1589674787739-79c1e8c64f27?w=800"
        ],
        description: "Nhẫn solitaire kim cương tự nhiên 0.3ct, kiểm định GIA kèm theo. Chấu vàng trắng 14K giữ đá chắc chắn.",
        stock: 8,
        badge: "hot"
    },
    {
        id: 9,
        name: "Bông tai kim cương tổng hợp halo",
        category: "diamond",
        categoryName: "Kim cương & đá quý",
        price: 45600000,
        originalPrice: 49900000,
        rating: 4.9,
        reviews: 301,
        image: "https://lili.vn/wp-content/uploads/2023/12/Bong-tai-bac-nu-dinh-kim-cuong-Moissanite-bong-tuyet-Giavanna-LILI_102158_1.jpg.webp",
        images: [
            "https://lili.vn/wp-content/uploads/2023/12/Bong-tai-bac-nu-dinh-kim-cuong-Moissanite-bong-tuyet-Giavanna-LILI_102158_1.jpg.webp",
            "https://lili.vn/wp-content/uploads/2023/12/Bong-tai-bac-nu-dinh-kim-cuong-Moissanite-bong-tuyet-Giavanna-LILI_102158_4-400x400.jpg.webp"
        ],
        description: "Bông tai halo đính kim cương tổng hợp chất lượng cao, viền vàng trắng 14K. Lấp lánh dưới ánh đèn.",
        stock: 15,
        badge: "new"
    },
    {
        id: 10,
        name: "Mặt dây Ruby miếng oval vàng 18K",
        category: "diamond",
        categoryName: "Kim cương & đá quý",
        price: 28900000,
        originalPrice: 31900000,
        rating: 4.7,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=400",
        images: [
            "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=800",
            "https://images.unsplash.com/photo-1515562140577-55530288e092?w=800"
        ],
        description: "Mặt dây đá Ruby tổng hợp oval, bao bọc vàng 18K. Kèm dây chuyền box chain cùng bộ.",
        stock: 22,
        badge: "sale"
    },
    {
        id: 11,
        name: "Nhẫn cưới vàng trắng 14K khắc tên",
        category: "wedding",
        categoryName: "Trang sức cưới",
        price: 15900000,
        originalPrice: 17900000,
        rating: 4.9,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=400",
        images: [
            "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800",
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800"
        ],
        description: "Nhẫn cưới vàng trắng 14K, có dịch vụ khắc tên / ngày cưới trong 7 ngày. Miễn phí đo size tại cửa hàng.",
        stock: 40,
        badge: "hot"
    },
    {
        id: 12,
        name: "Bộ trang sức cưới: nhẫn + bông + dây chuyền",
        category: "wedding",
        categoryName: "Trang sức cưới",
        price: 52900000,
        originalPrice: 59900000,
        rating: 4.8,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
        images: [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800",
            "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
            "https://images.unsplash.com/photo-1589674787739-79c1e8c64f27?w=800"
        ],
        description: "Bộ ba trang sức cưới đồng bộ: nhẫn, bông tai, dây chuyền vàng 18K đính đá. Hộp quà velvet kèm giấy chứng nhận.",
        stock: 12,
        badge: "new"
    }
];

const ProductAPI = {
    getAll: () => Promise.resolve(PRODUCTS_DATA),

    getById: (id) => {
        const product = PRODUCTS_DATA.find(p => p.id === parseInt(id));
        return Promise.resolve(product);
    },

    getByCategory: (category) => {
        if (category === 'all') return Promise.resolve(PRODUCTS_DATA);
        const filtered = PRODUCTS_DATA.filter(p => p.category === category);
        return Promise.resolve(filtered);
    },

    search: (query) => {
        const lowerQuery = query.toLowerCase();
        const results = PRODUCTS_DATA.filter(p =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.categoryName.toLowerCase().includes(lowerQuery)
        );
        return Promise.resolve(results);
    }
};

window.ProductAPI = ProductAPI;
window.PRODUCTS_DATA = PRODUCTS_DATA;
