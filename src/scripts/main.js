import { ProductManager } from './modules/ProductManager.js';
import { CartManager } from './modules/CartManager.js';
import { UIManager } from './modules/UIManager.js';
import { SearchManager } from './modules/SearchManager.js';

class BikeStoreApp {
  constructor() {
    this.productManager = new ProductManager();
    this.cartManager = new CartManager();
    this.uiManager = new UIManager();
    this.searchManager = new SearchManager();
    
    this.init();
  }

  async init() {
    try {
      // Initialize managers
      await this.productManager.init();
      this.cartManager.init();
      this.uiManager.init();
      this.searchManager.init();
      
      // Set up event listeners
      this.setupEventListeners();
      
      // Load initial products
      await this.loadProducts();
      
      console.log('BikeStore app initialized successfully');
    } catch (error) {
      console.error('Failed to initialize app:', error);
    }
  }

  setupEventListeners() {
    // Navigation
    document.getElementById('shopNowBtn').addEventListener('click', () => {
      document.getElementById('bikes').scrollIntoView({ behavior: 'smooth' });
    });

    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', () => {
      this.uiManager.toggleSearch();
    });

    document.getElementById('searchSubmit').addEventListener('click', () => {
      this.performSearch();
    });

    document.getElementById('searchInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.performSearch();
      }
    });

    // Filters
    document.getElementById('categoryFilter').addEventListener('change', () => {
      this.applyFilters();
    });

    document.getElementById('priceFilter').addEventListener('change', () => {
      this.applyFilters();
    });

    document.getElementById('brandFilter').addEventListener('change', () => {
      this.applyFilters();
    });

    // Cart
    document.getElementById('cartBtn').addEventListener('click', () => {
      this.uiManager.toggleCart();
    });

    document.getElementById('cartClose').addEventListener('click', () => {
      this.uiManager.closeCart();
    });

    document.getElementById('cartOverlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        this.uiManager.closeCart();
      }
    });

    // Modal
    document.getElementById('modalClose').addEventListener('click', () => {
      this.uiManager.closeModal();
    });

    document.getElementById('productModal').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        this.uiManager.closeModal();
      }
    });

    // Mobile menu
    document.getElementById('menuToggle').addEventListener('click', () => {
      this.uiManager.toggleMobileMenu();
    });

    // Cart events
    document.addEventListener('cartUpdated', () => {
      this.updateCartDisplay();
    });

    // Product events
    document.addEventListener('click', (e) => {
      if (e.target.matches('.add-to-cart-btn')) {
        const productId = parseInt(e.target.dataset.productId);
        this.addToCart(productId);
      }

      if (e.target.matches('.view-details-btn')) {
        const productId = parseInt(e.target.dataset.productId);
        this.showProductDetails(productId);
      }

      if (e.target.matches('.wishlist-btn')) {
        const productId = parseInt(e.target.dataset.productId);
        this.toggleWishlist(productId);
      }
    });

    // Scroll effects
    window.addEventListener('scroll', () => {
      this.handleScroll();
    });
  }

  async loadProducts() {
    this.uiManager.showLoading();
    
    try {
      const products = await this.productManager.getAllProducts();
      this.displayProducts(products);
    } catch (error) {
      console.error('Failed to load products:', error);
      this.uiManager.showError('Failed to load products');
    } finally {
      this.uiManager.hideLoading();
    }
  }

  displayProducts(products) {
    const grid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
      this.uiManager.showNoResults();
      return;
    }

    this.uiManager.hideNoResults();
    
    grid.innerHTML = products.map(product => this.createProductCard(product)).join('');
  }

  createProductCard(product) {
    const discount = product.originalPrice ? 
      Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return `
      <div class="product-card" data-product-id="${product.id}">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          ${discount > 0 ? `<div class="product-badge">${discount}% OFF</div>` : ''}
          <button class="wishlist-btn" data-product-id="${product.id}" title="Add to wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-brand">${product.brand}</div>
          <div class="product-price">
            <span class="price-current">$${product.price.toLocaleString()}</span>
            ${product.originalPrice ? `<span class="price-original">$${product.originalPrice.toLocaleString()}</span>` : ''}
          </div>
          <div class="rating">
            <div class="rating-stars">
              ${this.generateStars(product.rating)}
            </div>
            <span class="rating-text">(${product.reviews} reviews)</span>
          </div>
          <div class="product-actions">
            <button class="add-to-cart-btn" data-product-id="${product.id}">
              Add to Cart
            </button>
            <button class="view-details-btn" data-product-id="${product.id}">
              Details
            </button>
          </div>
        </div>
      </div>
    `;
  }

  generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
      stars += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"></polygon></svg>';
    }
    
    if (hasHalfStar) {
      stars += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><defs><linearGradient id="half"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="url(#half)"></polygon></svg>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
      stars += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"></polygon></svg>';
    }
    
    return stars;
  }

  async performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (!query) {
      await this.loadProducts();
      return;
    }

    this.uiManager.showLoading();
    
    try {
      const results = await this.searchManager.search(query);
      this.displayProducts(results);
    } catch (error) {
      console.error('Search failed:', error);
      this.uiManager.showError('Search failed');
    } finally {
      this.uiManager.hideLoading();
    }
  }

  async applyFilters() {
    const category = document.getElementById('categoryFilter').value;
    const price = document.getElementById('priceFilter').value;
    const brand = document.getElementById('brandFilter').value;

    this.uiManager.showLoading();
    
    try {
      const filtered = await this.productManager.filterProducts({ category, price, brand });
      this.displayProducts(filtered);
    } catch (error) {
      console.error('Filtering failed:', error);
      this.uiManager.showError('Filtering failed');
    } finally {
      this.uiManager.hideLoading();
    }
  }

  addToCart(productId) {
    try {
      const product = this.productManager.getProduct(productId);
      this.cartManager.addItem(product);
      this.uiManager.showNotification(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      this.uiManager.showError('Failed to add item to cart');
    }
  }

  showProductDetails(productId) {
    try {
      const product = this.productManager.getProduct(productId);
      this.uiManager.showProductModal(product);
    } catch (error) {
      console.error('Failed to show product details:', error);
      this.uiManager.showError('Failed to load product details');
    }
  }

  toggleWishlist(productId) {
    const btn = document.querySelector(`[data-product-id="${productId}"].wishlist-btn`);
    btn.classList.toggle('active');
    
    const isActive = btn.classList.contains('active');
    const product = this.productManager.getProduct(productId);
    
    this.uiManager.showNotification(
      isActive ? 
      `${product.name} added to wishlist!` : 
      `${product.name} removed from wishlist!`
    );
  }

  updateCartDisplay() {
    const items = this.cartManager.getItems();
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartCount = document.getElementById('cartCount');
    cartCount.textContent = itemCount;
    cartCount.classList.toggle('show', itemCount > 0);

    this.renderCartItems();
  }

  renderCartItems() {
    const items = this.cartManager.getItems();
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');

    if (items.length === 0) {
      cartItems.style.display = 'none';
      cartEmpty.style.display = 'flex';
      cartFooter.style.display = 'none';
      return;
    }

    cartItems.style.display = 'block';
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    cartItems.innerHTML = items.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-brand">${item.brand}</div>
          <div class="cart-item-controls">
            <div class="quantity-controls">
              <button class="quantity-btn" onclick="app.cartManager.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
              <span class="quantity-display">${item.quantity}</span>
              <button class="quantity-btn" onclick="app.cartManager.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
            <button class="remove-item-btn" onclick="app.cartManager.removeItem(${item.id})" title="Remove item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="3,6 5,6 21,6"></polyline>
                <path d="m19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1,2-2h4a2,2 0 0,1,2,2v2"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    const subtotal = this.cartManager.getSubtotal();
    document.getElementById('cartSubtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('cartTotal').textContent = `$${subtotal.toLocaleString()}`;
  }

  handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
  }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new BikeStoreApp();
});