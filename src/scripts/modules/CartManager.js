export class CartManager {
  constructor() {
    this.items = [];
    this.storageKey = 'bikestore_cart';
  }

  init() {
    this.loadFromStorage();
    this.dispatchCartUpdate();
  }

  addItem(product) {
    const existingItem = this.items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    
    this.saveToStorage();
    this.dispatchCartUpdate();
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveToStorage();
    this.dispatchCartUpdate();
  }

  updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      this.removeItem(productId);
      return;
    }

    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = newQuantity;
      this.saveToStorage();
      this.dispatchCartUpdate();
    }
  }

  getItems() {
    return [...this.items];
  }

  getItemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getTax(taxRate = 0.08) {
    return this.getSubtotal() * taxRate;
  }

  getTotal(taxRate = 0.08) {
    return this.getSubtotal() + this.getTax(taxRate);
  }

  clearCart() {
    this.items = [];
    this.saveToStorage();
    this.dispatchCartUpdate();
  }

  isEmpty() {
    return this.items.length === 0;
  }

  hasItem(productId) {
    return this.items.some(item => item.id === productId);
  }

  getItemQuantity(productId) {
    const item = this.items.find(item => item.id === productId);
    return item ? item.quantity : 0;
  }

  loadFromStorage() {
    try {
      const storedCart = localStorage.getItem(this.storageKey);
      if (storedCart) {
        this.items = JSON.parse(storedCart);
      }
    } catch (error) {
      console.error('Failed to load cart from storage:', error);
      this.items = [];
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (error) {
      console.error('Failed to save cart to storage:', error);
    }
  }

  dispatchCartUpdate() {
    const event = new CustomEvent('cartUpdated', {
      detail: {
        items: this.getItems(),
        itemCount: this.getItemCount(),
        subtotal: this.getSubtotal(),
        total: this.getTotal()
      }
    });
    
    document.dispatchEvent(event);
  }

  // Checkout simulation
  async checkout(customerInfo) {
    if (this.isEmpty()) {
      throw new Error('Cart is empty');
    }

    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.1) { // 90% success rate
          const orderId = this.generateOrderId();
          this.clearCart();
          resolve({
            success: true,
            orderId,
            message: 'Order placed successfully!'
          });
        } else {
          reject(new Error('Payment processing failed. Please try again.'));
        }
      }, 2000);
    });
  }

  generateOrderId() {
    return 'BS-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
  }

  // Export cart for sharing or backup
  exportCart() {
    return {
      items: this.getItems(),
      timestamp: new Date().toISOString(),
      total: this.getTotal()
    };
  }

  // Import cart from backup
  importCart(cartData) {
    if (cartData && Array.isArray(cartData.items)) {
      this.items = cartData.items;
      this.saveToStorage();
      this.dispatchCartUpdate();
      return true;
    }
    return false;
  }
}