export class SearchManager {
  constructor() {
    this.searchHistory = [];
    this.maxHistoryLength = 10;
    this.storageKey = 'bikestore_search_history';
  }

  init() {
    this.loadSearchHistory();
  }

  async search(query) {
    if (!query || query.trim().length === 0) {
      return [];
    }

    const trimmedQuery = query.trim();
    this.addToHistory(trimmedQuery);

    // Get products from the global app instance
    const products = await window.app.productManager.getAllProducts();
    
    return this.performSearch(products, trimmedQuery);
  }

  performSearch(products, query) {
    const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 0);
    
    return products.filter(product => {
      const searchableText = [
        product.name,
        product.brand,
        product.category,
        product.description,
        ...Object.values(product.specs || {})
      ].join(' ').toLowerCase();

      // Check if all search terms are found
      return searchTerms.every(term => searchableText.includes(term));
    }).sort((a, b) => {
      // Sort by relevance - prioritize matches in name and brand
      const aScore = this.calculateRelevanceScore(a, query);
      const bScore = this.calculateRelevanceScore(b, query);
      return bScore - aScore;
    });
  }

  calculateRelevanceScore(product, query) {
    let score = 0;
    const queryLower = query.toLowerCase();
    
    // Name matches get highest score
    if (product.name.toLowerCase().includes(queryLower)) {
      score += 10;
      // Exact name match gets bonus
      if (product.name.toLowerCase() === queryLower) {
        score += 20;
      }
    }
    
    // Brand matches get high score
    if (product.brand.toLowerCase().includes(queryLower)) {
      score += 8;
    }
    
    // Category matches get medium score
    if (product.category.toLowerCase().includes(queryLower)) {
      score += 5;
    }
    
    // Description matches get low score
    if (product.description.toLowerCase().includes(queryLower)) {
      score += 2;
    }
    
    // Specs matches get low score
    const specsText = Object.values(product.specs || {}).join(' ').toLowerCase();
    if (specsText.includes(queryLower)) {
      score += 1;
    }
    
    // Boost score based on rating
    score += product.rating;
    
    return score;
  }

  addToHistory(query) {
    // Remove if already exists
    this.searchHistory = this.searchHistory.filter(item => item !== query);
    
    // Add to beginning
    this.searchHistory.unshift(query);
    
    // Limit history length
    if (this.searchHistory.length > this.maxHistoryLength) {
      this.searchHistory = this.searchHistory.slice(0, this.maxHistoryLength);
    }
    
    this.saveSearchHistory();
  }

  getSearchHistory() {
    return [...this.searchHistory];
  }

  clearSearchHistory() {
    this.searchHistory = [];
    this.saveSearchHistory();
  }

  loadSearchHistory() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.searchHistory = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load search history:', error);
      this.searchHistory = [];
    }
  }

  saveSearchHistory() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.searchHistory));
    } catch (error) {
      console.error('Failed to save search history:', error);
    }
  }

  // Advanced search functionality
  searchWithFilters(query, filters = {}) {
    return this.search(query).then(results => {
      if (!filters || Object.keys(filters).length === 0) {
        return results;
      }

      return results.filter(product => {
        // Category filter
        if (filters.category && product.category !== filters.category) {
          return false;
        }

        // Brand filter
        if (filters.brand && product.brand.toLowerCase() !== filters.brand.toLowerCase()) {
          return false;
        }

        // Price range filter
        if (filters.priceMin !== undefined && product.price < filters.priceMin) {
          return false;
        }
        if (filters.priceMax !== undefined && product.price > filters.priceMax) {
          return false;
        }

        // Rating filter
        if (filters.minRating !== undefined && product.rating < filters.minRating) {
          return false;
        }

        return true;
      });
    });
  }

  // Search suggestions
  getSuggestions(query, limit = 5) {
    if (!query || query.length < 2) {
      return this.getSearchHistory().slice(0, limit);
    }

    const products = window.app?.productManager?.products || [];
    const suggestions = new Set();

    // Add matching product names
    products.forEach(product => {
      if (product.name.toLowerCase().includes(query.toLowerCase())) {
        suggestions.add(product.name);
      }
      if (product.brand.toLowerCase().includes(query.toLowerCase())) {
        suggestions.add(product.brand);
      }
    });

    // Add from search history
    this.searchHistory.forEach(historyItem => {
      if (historyItem.toLowerCase().includes(query.toLowerCase())) {
        suggestions.add(historyItem);
      }
    });

    return Array.from(suggestions).slice(0, limit);
  }

  // Popular searches
  getPopularSearches() {
    // In a real app, this would come from analytics
    return [
      'mountain bike',
      'electric bike',
      'road bike',
      'hybrid bike',
      'Trek',
      'Specialized',
      'Cannondale',
      'Giant'
    ];
  }

  // Search analytics (mock)
  recordSearchAnalytics(query, resultsCount, selectedProduct = null) {
    const analytics = {
      query,
      resultsCount,
      selectedProduct,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent
    };

    // In a real app, send this to analytics service
    console.log('Search Analytics:', analytics);
  }
}