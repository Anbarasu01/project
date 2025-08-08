export class ProductManager {
  constructor() {
    this.products = [];
    this.categories = new Set();
    this.brands = new Set();
  }

  async init() {
    await this.loadProducts();
    this.extractMetadata();
  }

  async loadProducts() {
    // Simulate API call - in real app, this would fetch from a backend
    this.products = [
      {
        id: 1,
        name: "Trail Master Pro 29",
        brand: "Trek",
        category: "mountain",
        price: 2299,
        originalPrice: 2599,
        image: "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.8,
        reviews: 124,
        description: "Professional mountain bike designed for challenging trails. Features advanced suspension and lightweight carbon frame.",
        specs: {
          frame: "Carbon Fiber",
          wheels: "29 inch",
          gears: "21 Speed",
          suspension: "Full Suspension",
          weight: "28 lbs"
        }
      },
      {
        id: 2,
        name: "Speed Demon Road",
        brand: "Specialized",
        category: "road",
        price: 1899,
        originalPrice: null,
        image: "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.6,
        reviews: 89,
        description: "Aerodynamic road bike built for speed and efficiency. Perfect for racing and long-distance riding.",
        specs: {
          frame: "Aluminum Alloy",
          wheels: "700c",
          gears: "18 Speed",
          suspension: "None",
          weight: "22 lbs"
        }
      },
      {
        id: 3,
        name: "City Cruiser Hybrid",
        brand: "Cannondale",
        category: "hybrid",
        price: 899,
        originalPrice: 1099,
        image: "https://images.pexels.com/photos/2364204/pexels-photo-2364204.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.4,
        reviews: 203,
        description: "Versatile hybrid bike perfect for city commuting and recreational rides. Comfortable and efficient.",
        specs: {
          frame: "Steel",
          wheels: "26 inch",
          gears: "7 Speed",
          suspension: "Front Fork",
          weight: "32 lbs"
        }
      },
      {
        id: 4,
        name: "Electric Explorer",
        brand: "Giant",
        category: "electric",
        price: 3299,
        originalPrice: null,
        image: "https://images.pexels.com/photos/1753146/pexels-photo-1753146.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.9,
        reviews: 67,
        description: "Premium electric bike with long-range battery and powerful motor. Perfect for effortless commuting.",
        specs: {
          frame: "Aluminum",
          wheels: "28 inch",
          gears: "10 Speed",
          suspension: "Front Fork",
          weight: "45 lbs",
          battery: "500Wh",
          range: "60 miles"
        }
      },
      {
        id: 5,
        name: "Mountain Beast 27.5",
        brand: "Trek",
        category: "mountain",
        price: 1799,
        originalPrice: 1999,
        image: "https://images.pexels.com/photos/1805053/pexels-photo-1805053.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.5,
        reviews: 156,
        description: "Aggressive mountain bike for extreme terrain. Built to handle the toughest trails with confidence.",
        specs: {
          frame: "Aluminum",
          wheels: "27.5 inch",
          gears: "24 Speed",
          suspension: "Full Suspension",
          weight: "31 lbs"
        }
      },
      {
        id: 6,
        name: "Urban Commuter Pro",
        brand: "Specialized",
        category: "hybrid",
        price: 1299,
        originalPrice: null,
        image: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.7,
        reviews: 91,
        description: "Professional commuter bike with integrated lights and cargo rack. Built for daily urban travel.",
        specs: {
          frame: "Aluminum",
          wheels: "700c",
          gears: "8 Speed",
          suspension: "None",
          weight: "26 lbs"
        }
      },
      {
        id: 7,
        name: "Racing Lightning",
        brand: "Cannondale",
        category: "road",
        price: 2799,
        originalPrice: 2999,
        image: "https://images.pexels.com/photos/163407/bicycle-bike-wheel-old-163407.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.8,
        reviews: 78,
        description: "Professional racing bike with ultra-lightweight frame and precision components for competitive cycling.",
        specs: {
          frame: "Carbon Fiber",
          wheels: "700c",
          gears: "22 Speed",
          suspension: "None",
          weight: "18 lbs"
        }
      },
      {
        id: 8,
        name: "E-Mountain Explorer",
        brand: "Giant",
        category: "electric",
        price: 3899,
        originalPrice: 4199,
        image: "https://images.pexels.com/photos/1030870/pexels-photo-1030870.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.9,
        reviews: 45,
        description: "Electric mountain bike combining power assistance with rugged trail capability. Adventure redefined.",
        specs: {
          frame: "Carbon Fiber",
          wheels: "29 inch",
          gears: "12 Speed",
          suspension: "Full Suspension",
          weight: "48 lbs",
          battery: "625Wh",
          range: "50 miles"
        }
      },
      {
        id: 9,
        name: "Classic Road Runner",
        brand: "Trek",
        category: "road",
        price: 1399,
        originalPrice: null,
        image: "https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.3,
        reviews: 112,
        description: "Classic road bike with timeless design and reliable performance. Perfect for recreational road cycling.",
        specs: {
          frame: "Steel",
          wheels: "700c",
          gears: "14 Speed",
          suspension: "None",
          weight: "25 lbs"
        }
      },
      {
        id: 10,
        name: "All-Terrain Explorer",
        brand: "Specialized",
        category: "mountain",
        price: 2099,
        originalPrice: 2299,
        image: "https://images.pexels.com/photos/1838569/pexels-photo-1838569.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.6,
        reviews: 134,
        description: "Versatile mountain bike capable of handling any terrain. From smooth trails to rocky descents.",
        specs: {
          frame: "Aluminum",
          wheels: "29 inch",
          gears: "20 Speed",
          suspension: "Front Fork",
          weight: "29 lbs"
        }
      },
      {
        id: 11,
        name: "E-City Comfort",
        brand: "Cannondale",
        category: "electric",
        price: 2599,
        originalPrice: null,
        image: "https://images.pexels.com/photos/11442499/pexels-photo-11442499.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.5,
        reviews: 87,
        description: "Comfortable electric city bike with step-through frame and integrated features for urban mobility.",
        specs: {
          frame: "Aluminum",
          wheels: "26 inch",
          gears: "7 Speed",
          suspension: "Front Fork",
          weight: "42 lbs",
          battery: "400Wh",
          range: "45 miles"
        }
      },
      {
        id: 12,
        name: "Weekend Warrior",
        brand: "Giant",
        category: "hybrid",
        price: 749,
        originalPrice: 899,
        image: "https://images.pexels.com/photos/1149611/pexels-photo-1149611.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.2,
        reviews: 178,
        description: "Affordable hybrid bike perfect for weekend adventures and casual rides around town.",
        specs: {
          frame: "Aluminum",
          wheels: "700c",
          gears: "21 Speed",
          suspension: "None",
          weight: "28 lbs"
        }
      }
    ];
  }

  extractMetadata() {
    this.categories.clear();
    this.brands.clear();
    
    this.products.forEach(product => {
      this.categories.add(product.category);
      this.brands.add(product.brand);
    });
  }

  getAllProducts() {
    return Promise.resolve([...this.products]);
  }

  getProduct(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) {
      throw new Error(`Product with id ${id} not found`);
    }
    return product;
  }

  getProductsByCategory(category) {
    return this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  getProductsByBrand(brand) {
    return this.products.filter(product => 
      product.brand.toLowerCase() === brand.toLowerCase()
    );
  }

  async filterProducts(filters) {
    let filtered = [...this.products];

    if (filters.category) {
      filtered = filtered.filter(product => 
        product.category === filters.category
      );
    }

    if (filters.brand) {
      filtered = filtered.filter(product => 
        product.brand.toLowerCase() === filters.brand.toLowerCase()
      );
    }

    if (filters.price) {
      const [min, max] = this.parsePriceRange(filters.price);
      filtered = filtered.filter(product => {
        if (max === null) return product.price >= min;
        return product.price >= min && product.price <= max;
      });
    }

    return Promise.resolve(filtered);
  }

  parsePriceRange(priceFilter) {
    switch (priceFilter) {
      case '0-500':
        return [0, 500];
      case '500-1000':
        return [500, 1000];
      case '1000-2000':
        return [1000, 2000];
      case '2000+':
        return [2000, null];
      default:
        return [0, null];
    }
  }

  getCategories() {
    return Array.from(this.categories);
  }

  getBrands() {
    return Array.from(this.brands);
  }

  searchProducts(query) {
    const searchQuery = query.toLowerCase();
    
    return this.products.filter(product => 
      product.name.toLowerCase().includes(searchQuery) ||
      product.brand.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery)
    );
  }

  getFeaturedProducts(limit = 6) {
    return this.products
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  }

  getDiscountedProducts() {
    return this.products.filter(product => product.originalPrice);
  }
}