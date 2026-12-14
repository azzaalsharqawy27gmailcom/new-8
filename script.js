
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f5f5f5;
    color: #171717;
}

/* Hero Section */

.hero {
    height: 190px;
    background:
    linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),
    url("https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1400")
    center/cover;

    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}

.hero h1 {
    color: white;
    font-size: 100px;
    font-weight: 800;
    margin-top: 60px;
}

/* Main Shop */

.shop-container {
    background: white;
    border-radius: 20px 20px 0 0;
    margin-top: -10px;
    position: relative;
    padding: 20px 25px;
    min-height: 600px;
}

/* Header */

.shop-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 35px;
}

.shop-header h2 {
    font-size: 20px;
    font-weight: 700;
}

.search-box {
    width: 320px;
    background: #f4f4f4;
    padding: 12px 15px;
    border-radius: 30px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.search-box input {
    border: none;
    outline: none;
    background: transparent;
    width: 100%;
    font-size: 12px;
}

/* Content Layout */

.shop-content {
    display: flex;
    gap: 30px;
}

/* Sidebar */

.sidebar {
    width: 155px;
    flex-shrink: 0;
}

.sidebar h3 {
    font-size: 13px;
    margin-bottom: 15px;
}

.categories {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.category-btn {
    width: 100%;
    padding: 10px 9px;
    border: none;
    background: white;
    border-radius: 10px;
    cursor: pointer;

    display: flex;
    align-items: center;
    justify-content: space-between;

    color: #777;
    font-size: 12px;
    transition: .3s;
}

.category-btn span {
    background: #f1f1f1;
    border-radius: 20px;
    padding: 3px 7px;
    font-size: 10px;
    color: #777;
    transition: .3s;
}

.category-btn:hover {
    background: #fff2ec;
    color: #222;
}

.category-btn.active {
    background: #f5f5f5;
    color: #111;
}

.category-btn.active span {
    background: #f26742;
    color: white;
}

/* Price Filter */

.price-filter {
    margin-top: 30px;
}

.price-filter h3 {
    margin-bottom: 12px;
}

.price-values {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    margin-bottom: 12px;
}

.price-filter input {
    width: 100%;
    accent-color: #111;
    cursor: pointer;
}

/* Products Section */

.products-section {
    flex: 1;
    min-width: 0;
}

.products-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.products-top p {
    color: #777;
    font-size: 12px;
}

.products-top select {
    border: 1px solid #eee;
    padding: 8px 12px;
    border-radius: 20px;
    background: white;
    outline: none;
    cursor: pointer;
    font-size: 11px;
}

/* Products Grid */

.products-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px 15px;
}

/* Product Card */

.product-card {
    min-width: 0;
    transition: .3s;
}

.product-card:hover {
    transform: translateY(-4px);
}

/* Product Image */

.product-image {
    height: 180px;
    position: relative;
    background: #eee;
    border-radius: 15px;
    overflow: hidden;
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: .4s;
}

.product-card:hover .product-image img {
    transform: scale(1.06);
}

.product-category {
    position: absolute;
    top: 10px;
    right: 10px;
    background: white;
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 10px;
    color: #333;
}

.new-badge {
    position: absolute;
    top: 10px;
    left: 10px;
    background: #f26742;
    color: white;
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 10px;
}

/* Product Details */

.product-card h4 {
    font-size: 12px;
    margin: 10px 0 7px;
}

.product-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 5px;
}

.product-info span {
    color: #888;
    font-size: 10px;
}

.product-info strong {
    font-size: 13px;
    white-space: nowrap;
}

/* Buttons */

.product-buttons {
    display: flex;
    gap: 7px;
    margin-top: 12px;
}

.product-buttons button {
    flex: 1;
    padding: 9px 4px;
    border-radius: 25px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
    font-size: 10px;
    transition: .3s;
}

.product-buttons button:hover {
    background: #f26742;
    border-color: #f26742;
    color: white;
}

.product-buttons .view-btn {
    background: #111;
    color: white;
    border-color: #111;
}

.product-buttons .view-btn:hover {
    background: #f26742;
    border-color: #f26742;
}

/* Hidden Products */

.product-card.hide {
    display: none;
}

/* Empty Message */

.empty-message {
    grid-column: 1 / -1;
    text-align: center;
    padding: 50px 10px;
    color: #888;
    font-size: 14px;
}

/* Tablet */

@media (max-width: 900px) {

    .shop-content {
        gap: 20px;
    }

    .products-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .product-image {
        height: 200px;
    }

    .sidebar {
        width: 140px;
    }

}

/* Mobile */

@media (max-width: 600px) {

    .hero {
        height: 130px;
    }

    .hero h1 {
        font-size: 65px;
    }

    .shop-container {
        padding: 18px 12px;
    }

    .shop-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 25px;
    }

    .search-box {
        width: 100%;
    }

    .shop-content {
        flex-direction: column;
        gap: 25px;
    }

    .sidebar {
        width: 100%;
    }

    .categories {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 7px;
    }

    .category-btn {
        padding: 12px 10px;
        background: #f7f7f7;
    }

    .price-filter {
        margin-top: 20px;
    }

    .products-top {
        margin-bottom: 18px;
    }

    .products-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px 10px;
    }

    .product-image {
        height: 145px;
        border-radius: 12px;
    }

    .product-card h4 {
        font-size: 11px;
    }

    .product-info {
        flex-wrap: wrap;
    }

    .product-info span {
        font-size: 9px;
    }

    .product-info strong {
        font-size: 12px;
    }

    .product-buttons {
        gap: 5px;
    }

    .product-buttons button {
        font-size: 9px;
        padding: 9px 2px;
    }

}

/* Very Small Screens */

@media (max-width: 350px) {

    .products-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .product-image {
        height: 115px;
    }

    .product-buttons button {
        font-size: 8px;
    }

}
