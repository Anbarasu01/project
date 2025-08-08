export class UIManager {
  constructor() {
    this.isSearchVisible = false;
    this.isCartVisible = false;
    this.isModalVisible = false;
    this.isMobileMenuVisible = false;
    this.notifications = [];
  }

  init() {
    this.setupNotificationContainer();
    this.setupModalCloseOnEscape();
    this.setupCartCloseOnEscape();
  }

  setupNotificationContainer() {
    if (!document.getElementById('notifications')) {
      const container = document.createElement('div');
      container.id = 'notifications';
      container.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        z-index: 4000;
        max-width: 400px;
        pointer-events: none;
      `;
      document.body.appendChild(container);
    }
  }

  setupModalCloseOnEscape() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.isModalVisible) {
          this.closeModal();
        } else if (this.isCartVisible) {
          this.closeCart();
        } else if (this.isSearchVisible) {
          this.toggleSearch();
        }
      }
    });
  }

  setupCartCloseOnEscape() {
    // Already handled in setupModalCloseOnEscape
  }

  // Search functionality
  toggleSearch() {
    this.isSearchVisible = !this.isSearchVisible;
    const searchSection = document.getElementById('searchSection');
    searchSection.classList.toggle('active', this.isSearchVisible);
    
    if (this.isSearchVisible) {
      document.getElementById('searchInput').focus();
    }
  }

  // Cart functionality
  toggleCart() {
    this.isCartVisible = !this.isCartVisible;
    const cartOverlay = document.getElementById('cartOverlay');
    cartOverlay.classList.toggle('active', this.isCartVisible);
    
    if (this.isCartVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeCart() {
    this.isCartVisible = false;
    const cartOverlay = document.getElementById('cartOverlay');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Modal functionality
  showProductModal(product) {
    this.isModalVisible = true;
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    const discount = product.originalPrice ? 
      Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    modalBody.innerHTML = `
      <div class="modal-product">
        <div class="modal-image">
          <img src="${product.image}" alt="${product.name}">
          ${discount > 0 ? `<div class="product-badge">${discount}% OFF</div>` : ''}
        </div>
        <div class="modal-details">
          <div class="modal-category">${product.category}</div>
          <h2 class="modal-title">${product.name}</h2>
          <div class="modal-brand">${product.brand}</div>
          <div class="modal-price">
            <span class="price-current">$${product.price.toLocaleString()}</span>
            ${product.originalPrice ? `<span class="price-original">$${product.originalPrice.toLocaleString()}</span>` : ''}
          </div>
          <div class="rating">
            <div class="rating-stars">
              ${this.generateStars(product.rating)}
            </div>
            <span class="rating-text">(${product.reviews} reviews)</span>
          </div>
          <div class="modal-description">
            <p>${product.description}</p>
          </div>
          <div class="modal-specs">
            <h4>Specifications</h4>
            <div class="specs-list">
              ${Object.entries(product.specs).map(([key, value]) => `
                <div class="spec-item">
                  <span>${this.formatSpecKey(key)}:</span>
                  <span>${value}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="modal-actions">
            <button class="btn btn-primary" onclick="app.addToCart(${product.id}); app.uiManager.closeModal();">
              Add to Cart - $${product.price.toLocaleString()}
            </button>
            <button class="btn btn-secondary" onclick="app.toggleWishlist(${product.id})">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.isModalVisible = false;
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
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

  formatSpecKey(key) {
    return key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
  }

  // Mobile menu
  toggleMobileMenu() {
    this.isMobileMenuVisible = !this.isMobileMenuVisible;
    const navMenu = document.querySelector('.nav-menu');
    const menuToggle = document.getElementById('menuToggle');
    
    if (this.isMobileMenuVisible) {
      navMenu.style.display = 'flex';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '100%';
      navMenu.style.left = '0';
      navMenu.style.right = '0';
      navMenu.style.backgroundColor = 'white';
      navMenu.style.flexDirection = 'column';
      navMenu.style.padding = '1rem';
      navMenu.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
      menuToggle.classList.add('active');
    } else {
      navMenu.style.display = '';
      navMenu.style.position = '';
      navMenu.style.top = '';
      navMenu.style.left = '';
      navMenu.style.right = '';
      navMenu.style.backgroundColor = '';
      navMenu.style.flexDirection = '';
      navMenu.style.padding = '';
      navMenu.style.boxShadow = '';
      menuToggle.classList.remove('active');
    }
  }

  // Loading states
  showLoading() {
    const loading = document.getElementById('loading');
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    
    loading.classList.add('active');
    productsGrid.style.display = 'none';
    noResults.classList.remove('active');
  }

  hideLoading() {
    const loading = document.getElementById('loading');
    const productsGrid = document.getElementById('productsGrid');
    
    loading.classList.remove('active');
    productsGrid.style.display = 'grid';
  }

  showNoResults() {
    const noResults = document.getElementById('noResults');
    const productsGrid = document.getElementById('productsGrid');
    
    noResults.classList.add('active');
    productsGrid.style.display = 'none';
  }

  hideNoResults() {
    const noResults = document.getElementById('noResults');
    noResults.classList.remove('active');
  }

  // Notifications
  showNotification(message, type = 'success', duration = 3000) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      margin-bottom: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transform: translateX(100%);
      transition: transform 0.3s ease;
      pointer-events: auto;
      cursor: pointer;
      font-weight: 500;
    `;
    
    notification.textContent = message;
    notification.onclick = () => this.removeNotification(notification);
    
    const container = document.getElementById('notifications');
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto-remove
    setTimeout(() => {
      this.removeNotification(notification);
    }, duration);
    
    this.notifications.push(notification);
  }

  removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
      this.notifications = this.notifications.filter(n => n !== notification);
    }, 300);
  }

  showError(message) {
    this.showNotification(message, 'error');
  }

  showSuccess(message) {
    this.showNotification(message, 'success');
  }

  showInfo(message) {
    this.showNotification(message, 'info');
  }

  // Form validation helpers
  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  validateRequired(value) {
    return value && value.trim().length > 0;
  }

  highlightField(field, isValid = true) {
    if (isValid) {
      field.style.borderColor = '';
      field.style.boxShadow = '';
    } else {
      field.style.borderColor = '#ef4444';
      field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    }
  }
}