/* =====================================================
   SOLEVA E-COMMERCE JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ===================================================
     PRODUCT DATABASE
  =================================================== */

  const products = [
    {
      id: 1,
      name: "Aero Max 01",
      category: "Sneakers",
      price: 189,
      oldPrice: 229,
      rating: 4.9,
      reviews: 284,
      badge: "BESTSELLER",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
      description: "A statement sneaker engineered for everyday movement with responsive cushioning and premium materials.",
      colors: ["#e11d48", "#111111", "#f5f5f4"],
      sizes: [7, 8, 9, 10, 11, 12]
    },

    {
      id: 2,
      name: "Velocity Runner",
      category: "Running",
      price: 159,
      oldPrice: 199,
      rating: 4.8,
      reviews: 192,
      badge: "SALE",
      image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
      description: "Lightweight running footwear built for high-energy days and long-distance comfort.",
      colors: ["#111111", "#64748b", "#ffffff"],
      sizes: [7, 8, 9, 10, 11]
    },

    {
      id: 3,
      name: "Street Form X",
      category: "Lifestyle",
      price: 179,
      oldPrice: 219,
      rating: 4.7,
      reviews: 158,
      badge: "NEW",
      image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
      description: "Minimal streetwear design with a sculpted sole and soft premium upper.",
      colors: ["#f5f5f4", "#171717", "#d4d4d4"],
      sizes: [7, 8, 9, 10, 11, 12]
    },

    {
      id: 4,
      name: "Cloud Motion",
      category: "Running",
      price: 149,
      oldPrice: 179,
      rating: 4.8,
      reviews: 227,
      badge: "POPULAR",
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
      description: "Ultra-comfortable cushioning meets breathable performance construction.",
      colors: ["#e5e7eb", "#0a0a0a", "#c8ff00"],
      sizes: [7, 8, 9, 10, 11]
    },

    {
      id: 5,
      name: "Mono Classic",
      category: "Casual",
      price: 129,
      oldPrice: 159,
      rating: 4.6,
      reviews: 114,
      badge: "",
      image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
      description: "A timeless everyday silhouette designed to pair effortlessly with everything.",
      colors: ["#f5f5f5", "#171717"],
      sizes: [7, 8, 9, 10, 11, 12]
    },

    {
      id: 6,
      name: "Pulse Street",
      category: "Sneakers",
      price: 199,
      oldPrice: 249,
      rating: 4.9,
      reviews: 342,
      badge: "LIMITED",
      image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
      description: "Premium street silhouette with bold proportions and a statement outsole.",
      colors: ["#111111", "#dc2626", "#f5f5f4"],
      sizes: [8, 9, 10, 11, 12]
    },

    {
      id: 7,
      name: "Terra Low",
      category: "Casual",
      price: 139,
      oldPrice: 169,
      rating: 4.7,
      reviews: 96,
      badge: "NEW",
      image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
      description: "A refined low-profile sneaker with earthy tones and premium everyday comfort.",
      colors: ["#78716c", "#292524", "#f5f5f4"],
      sizes: [7, 8, 9, 10, 11]
    },

    {
      id: 8,
      name: "Apex 90",
      category: "Lifestyle",
      price: 219,
      oldPrice: 269,
      rating: 4.9,
      reviews: 301,
      badge: "EDITOR'S PICK",
      image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
      description: "Bold proportions, premium materials and everyday versatility in one elevated silhouette.",
      colors: ["#111111", "#ffffff", "#c8ff00"],
      sizes: [7, 8, 9, 10, 11, 12]
    },

    {
      id: 9,
      name: "Nova Flex",
      category: "Sneakers",
      price: 169,
      oldPrice: 199,
      rating: 4.8,
      reviews: 176,
      badge: "NEW",
      image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
      description: "Flexible construction and lightweight cushioning for all-day city movement.",
      colors: ["#ffffff", "#171717"],
      sizes: [7, 8, 9, 10, 11]
    },

    {
      id: 10,
      name: "Core Runner",
      category: "Running",
      price: 179,
      oldPrice: 209,
      rating: 4.7,
      reviews: 134,
      badge: "NEW",
      image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=85",
      secondaryImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=85",
      description: "Responsive performance runner designed to keep your stride smooth and comfortable.",
      colors: ["#0f172a", "#64748b", "#f8fafc"],
      sizes: [8, 9, 10, 11, 12]
    }
  ];


  /* ===================================================
     TESTIMONIAL DATA
  =================================================== */

  const testimonials = [
    {
      name: "Alex Morgan",
      location: "New York, USA",
      product: "Aero Max 01",
      image: "https://i.pravatar.cc/100?img=12",
      review: "The Aero Max is easily one of the best sneakers I've bought. They look incredible and somehow feel even better."
    },
    {
      name: "Sophia Carter",
      location: "London, UK",
      product: "Cloud Motion",
      image: "https://i.pravatar.cc/100?img=47",
      review: "SOLEVA completely changed what I expect from everyday sneakers. The comfort is unreal."
    },
    {
      name: "Daniel Lee",
      location: "Toronto, Canada",
      product: "Pulse Street",
      image: "https://i.pravatar.cc/100?img=33",
      review: "The design gets compliments everywhere I go. Premium quality, beautiful details and super comfortable."
    }
  ];


  /* ===================================================
     DOM REFERENCES
  =================================================== */

  const navbar = document.getElementById("navbar");
  const productGrid = document.getElementById("productGrid");
  const newArrivalsGrid = document.getElementById("newArrivalsGrid");
  const emptyProducts = document.getElementById("emptyProducts");
  const productResultCount = document.getElementById("productResultCount");

  const cartBtn = document.getElementById("cartBtn");
  const closeCart = document.getElementById("closeCart");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartItems = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");
  const cartCount = document.getElementById("cartCount");

  const searchBtn = document.getElementById("searchBtn");
  const closeSearch = document.getElementById("closeSearch");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  const quickViewModal = document.getElementById("quickViewModal");
  const quickViewContent = document.getElementById("quickViewContent");

  const wishlistBtn = document.getElementById("wishlistBtn");
  const wishlistCount = document.getElementById("wishlistCount");

  const mobileMenu = document.getElementById("mobileMenu");
  const menuBtn = document.getElementById("menuBtn");
  const closeMenu = document.getElementById("closeMenu");


  /* ===================================================
     LOCAL STORAGE
  =================================================== */

  let cart = JSON.parse(localStorage.getItem("solevaCart")) || [];
  let wishlist = JSON.parse(localStorage.getItem("solevaWishlist")) || [];

  let currentCategory = "All";
  let currentSearch = "";
  let currentSort = "featured";


  /* ===================================================
     HELPERS
  =================================================== */

  const formatPrice = price => `$${price.toFixed(2)}`;

  function saveCart() {
    localStorage.setItem("solevaCart", JSON.stringify(cart));
  }

  function saveWishlist() {
    localStorage.setItem("solevaWishlist", JSON.stringify(wishlist));
  }

  function getProduct(id) {
    return products.find(product => product.id === Number(id));
  }


  /* ===================================================
     NAVBAR SCROLL
  =================================================== */

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });


  /* ===================================================
     MOBILE MENU
  =================================================== */

  function openMobileMenu() {
    mobileMenu.classList.add("active");
    document.body.classList.add("no-scroll");
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }

  menuBtn.addEventListener("click", openMobileMenu);
  closeMenu.addEventListener("click", closeMobileMenu);

  document.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });


  /* ===================================================
     PRODUCT CARD
  =================================================== */

  function productCard(product, dark = false) {

    const isWishlisted = wishlist.includes(product.id);

    const badgeHTML = product.badge
      ? `<span class="product-badge ${product.badge === "SALE" ? "sale" : ""}">
           ${product.badge}
         </span>`
      : "";

    return `
      <article class="product-card ${dark ? "dark-product-card" : ""} scroll-reveal">

        <div class="product-image-wrapper">

          <img
            class="product-image primary"
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >

          <img
            class="product-image product-secondary"
            src="${product.secondaryImage}"
            alt="${product.name} alternate view"
            loading="lazy"
          >

          <div class="product-actions">
            ${badgeHTML}

            <button
              class="product-wishlist ${isWishlisted ? "active" : ""}"
              data-wishlist="${product.id}"
              aria-label="Add ${product.name} to wishlist"
            >
              <i data-lucide="heart"></i>
            </button>
          </div>

          <button
            class="quick-view"
            data-quick-view="${product.id}"
          >
            QUICK VIEW
          </button>

        </div>


        <div class="product-meta">

          <p class="product-category">${product.category}</p>

          <h3 class="product-name">${product.name}</h3>

          <div class="product-rating">
            <i data-lucide="star"></i>
            <strong>${product.rating}</strong>
            <span class="${dark ? "text-white/30" : "text-muted"}">
              (${product.reviews})
            </span>
          </div>

          <div class="product-price">
            <span class="product-current-price">
              ${formatPrice(product.price)}
            </span>

            <span class="product-old-price">
              ${formatPrice(product.oldPrice)}
            </span>
          </div>

          <button
            class="add-cart-btn"
            data-add-cart="${product.id}"
          >
            ADD TO BAG
          </button>

        </div>

      </article>
    `;
  }


  /* ===================================================
     RENDER PRODUCTS
  =================================================== */

  function getFilteredProducts() {

    let filtered = [...products];

    if (currentCategory !== "All") {
      filtered = filtered.filter(
        product => product.category === currentCategory
      );
    }

    if (currentSearch.trim()) {

      const query = currentSearch.toLowerCase();

      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }

    switch (currentSort) {

      case "low":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "high":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;

      case "newest":
        filtered.sort((a, b) => b.id - a.id);
        break;

      default:
        break;
    }

    return filtered;
  }


  function renderProducts() {

    const filtered = getFilteredProducts();

    productResultCount.textContent =
      `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`;

    if (!filtered.length) {
      productGrid.innerHTML = "";
      emptyProducts.classList.remove("hidden");
      return;
    }

    emptyProducts.classList.add("hidden");

    productGrid.innerHTML =
      filtered.map(product => productCard(product)).join("");

    refreshIcons();

    observeRevealElements();
  }


  function renderNewArrivals() {

    const newProducts = products
      .filter(product => product.badge === "NEW")
      .slice(0, 4);

    newArrivalsGrid.innerHTML =
      newProducts.map(product => productCard(product, true)).join("");

    refreshIcons();
    observeRevealElements();
  }


  /* ===================================================
     FILTERS
  =================================================== */

  document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

      document.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

      button.classList.add("active");

      currentCategory = button.dataset.filter;

      renderProducts();
    });
  });


  /* ===================================================
     SORTING
  =================================================== */

  document.getElementById("sortProducts")
    .addEventListener("change", event => {

      currentSort = event.target.value;

      renderProducts();
    });


  /* ===================================================
     CATEGORY CARDS
  =================================================== */

  document.querySelectorAll("[data-category-link]").forEach(link => {

    link.addEventListener("click", () => {

      const category = link.dataset.categoryLink;

      const mapping = {
        Men: "All",
        Women: "All",
        Sneakers: "Sneakers",
        Sports: "Running",
        Casual: "Casual"
      };

      currentCategory = mapping[category] || "All";

      document.querySelectorAll(".filter-btn")
        .forEach(btn => {
          btn.classList.toggle(
            "active",
            btn.dataset.filter === currentCategory
          );
        });

      setTimeout(() => renderProducts(), 100);
    });
  });


  /* ===================================================
     EVENT DELEGATION
  =================================================== */

  document.addEventListener("click", event => {

    const addButton = event.target.closest("[data-add-cart]");
    const wishlistButton = event.target.closest("[data-wishlist]");
    const quickViewButton = event.target.closest("[data-quick-view]");

    if (addButton) {
      addToCart(Number(addButton.dataset.addCart));
    }

    if (wishlistButton) {
      toggleWishlist(Number(wishlistButton.dataset.wishlist));
    }

    if (quickViewButton) {
      openQuickView(Number(quickViewButton.dataset.quickView));
    }

  });


  /* ===================================================
     CART
  =================================================== */

  function addToCart(id, quantity = 1) {

    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id,
        quantity
      });
    }

    saveCart();
    updateCartUI();

    showToast(
      "Added to bag",
      `${getProduct(id).name} has been added to your bag.`
    );
  }


  function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCartUI();

    showToast(
      "Removed",
      "Product removed from your bag."
    );
  }


  function updateQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
      removeFromCart(id);
      return;
    }

    saveCart();
    updateCartUI();
  }


  function getCartCount() {
    return cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }


  function getCartSubtotal() {

    return cart.reduce((total, item) => {

      const product = getProduct(item.id);

      return total + product.price * item.quantity;

    }, 0);
  }


  function updateCartUI() {

    cartCount.textContent = getCartCount();

    if (!cart.length) {

      cartItems.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center">

          <div class="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center mb-5">
            <i data-lucide="shopping-bag"></i>
          </div>

          <h3 class="font-extrabold text-lg">
            Your bag is empty
          </h3>

          <p class="text-muted text-xs mt-2 max-w-xs">
            Looks like you haven't added anything yet.
          </p>

          <button
            id="continueShopping"
            class="primary-btn mt-6"
          >
            CONTINUE SHOPPING
          </button>

        </div>
      `;

      cartSummary.innerHTML = "";

      refreshIcons();

      document.getElementById("continueShopping")
        ?.addEventListener("click", closeCartDrawer);

      return;
    }


    cartItems.innerHTML = cart.map(item => {

      const product = getProduct(item.id);

      return `
        <div class="cart-item">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

          <div>

            <p class="text-[9px] uppercase tracking-widest text-muted">
              ${product.category}
            </p>

            <h3 class="text-sm font-extrabold mt-1">
              ${product.name}
            </h3>

            <p class="text-xs font-bold mt-2">
              ${formatPrice(product.price)}
            </p>

            <div class="qty-control mt-3">

              <button
                data-cart-decrease="${product.id}"
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>${item.quantity}</span>

              <button
                data-cart-increase="${product.id}"
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

          </div>

          <button
            data-remove-cart="${product.id}"
            class="text-muted hover:text-red-500 transition"
            aria-label="Remove product"
          >
            <i data-lucide="trash-2"></i>
          </button>

        </div>
      `;

    }).join("");


    const subtotal = getCartSubtotal();

    const shipping = subtotal >= 150 ? 0 : 12;

    const total = subtotal + shipping;

    cartSummary.innerHTML = `

      <div class="flex justify-between text-sm">
        <span class="text-muted">Subtotal</span>
        <strong>${formatPrice(subtotal)}</strong>
      </div>

      <div class="flex justify-between text-sm mt-3">
        <span class="text-muted">Shipping</span>
        <strong>${shipping === 0 ? "FREE" : formatPrice(shipping)}</strong>
      </div>

      <div class="border-t border-black/10 mt-5 pt-5 flex justify-between">
        <span class="font-extrabold">Total</span>
        <strong class="text-lg">${formatPrice(total)}</strong>
      </div>

      <button
        id="checkoutBtn"
        class="checkout-btn mt-6"
      >
        PROCEED TO CHECKOUT
      </button>

      <p class="text-center text-[9px] text-muted mt-4">
        Secure checkout • Easy returns • Premium support
      </p>
    `;

    refreshIcons();

    document.getElementById("checkoutBtn")
      ?.addEventListener("click", () => {

        showToast(
          "Checkout ready",
          "Connect your payment provider to complete checkout."
        );

      });
  }


  document.addEventListener("click", event => {

    const increase = event.target.closest("[data-cart-increase]");
    const decrease = event.target.closest("[data-cart-decrease]");
    const remove = event.target.closest("[data-remove-cart]");

    if (increase) {
      updateQuantity(Number(increase.dataset.cartIncrease), 1);
    }

    if (decrease) {
      updateQuantity(Number(decrease.dataset.cartDecrease), -1);
    }

    if (remove) {
      removeFromCart(Number(remove.dataset.removeCart));
    }
  });


  function openCartDrawer() {

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.classList.add("no-scroll");

    updateCartUI();
  }


  function closeCartDrawer() {

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }


  cartBtn.addEventListener("click", openCartDrawer);
  closeCart.addEventListener("click", closeCartDrawer);
  cartOverlay.addEventListener("click", closeCartDrawer);


  /* ===================================================
     WISHLIST
  =================================================== */

  function toggleWishlist(id) {

    if (wishlist.includes(id)) {

      wishlist = wishlist.filter(
        productId => productId !== id
      );

      showToast(
        "Wishlist updated",
        "Product removed from wishlist."
      );

    } else {

      wishlist.push(id);

      showToast(
        "Added to wishlist",
        `${getProduct(id).name} is now saved.`
      );
    }

    saveWishlist();
    updateWishlistUI();
    renderProducts();
    renderNewArrivals();
  }


  function updateWishlistUI() {

    wishlistCount.textContent = wishlist.length;
  }


  wishlistBtn.addEventListener("click", () => {

    if (!wishlist.length) {

      showToast(
        "Wishlist",
        "Your wishlist is currently empty."
      );

      return;
    }

    currentSearch = "";

    const wishProducts = products.filter(
      product => wishlist.includes(product.id)
    );

    productGrid.innerHTML =
      wishProducts.map(product => productCard(product)).join("");

    productResultCount.textContent =
      `${wishProducts.length} saved products`;

    emptyProducts.classList.add("hidden");

    refreshIcons();
    observeRevealElements();

    document.getElementById("shop")
      .scrollIntoView({ behavior: "smooth" });
  });


  /* ===================================================
     SEARCH
  =================================================== */

  function openSearch() {

    searchOverlay.classList.add("active");
    document.body.classList.add("no-scroll");

    setTimeout(() => {
      searchInput.focus();
    }, 250);
  }


  function closeSearchOverlay() {

    searchOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
    searchInput.value = "";
    searchResults.innerHTML = "";
  }


  searchBtn.addEventListener("click", openSearch);
  closeSearch.addEventListener("click", closeSearchOverlay);


  searchOverlay.addEventListener("click", event => {

    if (event.target === searchOverlay) {
      closeSearchOverlay();
    }

  });


  searchInput.addEventListener("input", event => {

    const query = event.target.value.trim().toLowerCase();

    if (!query) {
      searchResults.innerHTML = `
        <p class="text-center text-sm text-muted py-10">
          Start typing to search products.
        </p>
      `;
      return;
    }

    const matches = products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );

    if (!matches.length) {

      searchResults.innerHTML = `
        <div class="text-center py-12">
          <i data-lucide="search-x" class="mx-auto text-muted"></i>
          <p class="font-bold mt-4">No products found</p>
          <p class="text-xs text-muted mt-2">
            Try searching for sneakers or running shoes.
          </p>
        </div>
      `;

      refreshIcons();
      return;
    }


    searchResults.innerHTML = matches.map(product => `

      <button
        class="search-result w-full text-left"
        data-search-product="${product.id}"
      >

        <img
          src="${product.image}"
          alt="${product.name}"
        >

        <div class="flex-1">

          <p class="text-[9px] uppercase tracking-widest text-muted">
            ${product.category}
          </p>

          <h3 class="font-extrabold text-sm mt-1">
            ${product.name}
          </h3>

          <p class="text-xs font-bold mt-2">
            ${formatPrice(product.price)}
          </p>

        </div>

        <i data-lucide="arrow-up-right"></i>

      </button>

    `).join("");

    refreshIcons();
  });


  document.addEventListener("click", event => {

    const searchProduct =
      event.target.closest("[data-search-product]");

    if (!searchProduct) return;

    closeSearchOverlay();

    openQuickView(
      Number(searchProduct.dataset.searchProduct)
    );
  });


  /* ===================================================
     QUICK VIEW
  =================================================== */

  function openQuickView(id) {

    const product = getProduct(id);

    if (!product) return;

    quickViewContent.innerHTML = `

      <div class="relative">

        <button
          id="closeQuickView"
          class="icon-btn absolute top-4 right-4 z-20 bg-white"
          aria-label="Close product preview"
        >
          <i data-lucide="x"></i>
        </button>

        <div class="grid md:grid-cols-2 gap-0">

          <div class="p-4 sm:p-6">

            <img
              src="${product.image}"
              alt="${product.name}"
              class="quick-image"
            >

          </div>


          <div class="p-7 sm:p-10 flex flex-col justify-center">

            <p class="section-label">
              ${product.category}
            </p>

            <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
              ${product.name}
            </h2>

            <div class="flex items-center gap-2 mt-5">

              <div class="flex text-yellow-400">
                ${[1,2,3,4,5].map(() =>
                  `<i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>`
                ).join("")}
              </div>

              <span class="text-xs text-muted">
                ${product.rating} (${product.reviews} reviews)
              </span>

            </div>

            <div class="flex items-center gap-3 mt-5">

              <strong class="text-2xl font-extrabold">
                ${formatPrice(product.price)}
              </strong>

              <span class="text-sm text-muted line-through">
                ${formatPrice(product.oldPrice)}
              </span>

            </div>

            <p class="text-sm text-muted leading-7 mt-6">
              ${product.description}
            </p>


            <div class="mt-7">

              <div class="flex justify-between mb-3">
                <span class="text-xs font-extrabold">
                  SELECT SIZE
                </span>

                <button class="text-xs underline text-muted">
                  Size Guide
                </button>
              </div>

              <div class="flex flex-wrap gap-2">
                ${product.sizes.map(size => `
                  <button class="size-btn" data-size="${size}">
                    ${size}
                  </button>
                `).join("")}
              </div>

            </div>


            <div class="mt-7">

              <p class="text-xs font-extrabold mb-4">
                SELECT COLOR
              </p>

              <div class="flex gap-4">
                ${product.colors.map((color, index) => `
                  <button
                    class="color-btn ${index === 0 ? "active" : ""}"
                    style="background:${color}"
                    data-color="${color}"
                    aria-label="Select color"
                  ></button>
                `).join("")}
              </div>

            </div>


            <div class="flex gap-3 mt-8">

              <div class="qty-control h-[54px]">
                <button id="modalQtyMinus">−</button>
                <span id="modalQty">1</span>
                <button id="modalQtyPlus">+</button>
              </div>

              <button
                id="modalAddCart"
                class="primary-btn flex-1"
              >
                ADD TO BAG
                <i data-lucide="shopping-bag"></i>
              </button>

            </div>


            <button
              id="modalWishlist"
              class="mt-3 w-full h-12 rounded-full border border-black/10 flex items-center justify-center gap-2 text-xs font-extrabold"
            >
              <i data-lucide="heart"></i>
              ${wishlist.includes(product.id)
                ? "REMOVE FROM WISHLIST"
                : "ADD TO WISHLIST"}
            </button>

          </div>

        </div>

      </div>
    `;


    quickViewModal.classList.add("active");
    document.body.classList.add("no-scroll");

    refreshIcons();


    document.getElementById("closeQuickView")
      .addEventListener("click", closeQuickView);


    quickViewModal.addEventListener(
      "click",
      handleQuickModalOutside
    );


    document.querySelectorAll("[data-size]")
      .forEach(btn => {

        btn.addEventListener("click", () => {

          document.querySelectorAll("[data-size]")
            .forEach(size =>
              size.classList.remove("active")
            );

          btn.classList.add("active");
        });

      });


    document.querySelectorAll("[data-color]")
      .forEach(btn => {

        btn.addEventListener("click", () => {

          document.querySelectorAll("[data-color]")
            .forEach(color =>
              color.classList.remove("active")
            );

          btn.classList.add("active");
        });

      });


    let modalQuantity = 1;

    const modalQty = document.getElementById("modalQty");

    document.getElementById("modalQtyPlus")
      .addEventListener("click", () => {

        modalQuantity++;
        modalQty.textContent = modalQuantity;

      });


    document.getElementById("modalQtyMinus")
      .addEventListener("click", () => {

        if (modalQuantity > 1) {
          modalQuantity--;
          modalQty.textContent = modalQuantity;
        }

      });


    document.getElementById("modalAddCart")
      .addEventListener("click", () => {

        addToCart(product.id, modalQuantity);
        closeQuickView();

      });


    document.getElementById("modalWishlist")
      .addEventListener("click", () => {

        toggleWishlist(product.id);

        document.getElementById("modalWishlist").innerHTML = `
          <i data-lucide="heart"></i>
          ${wishlist.includes(product.id)
            ? "REMOVE FROM WISHLIST"
            : "ADD TO WISHLIST"}
        `;

        refreshIcons();
      });
  }


  function handleQuickModalOutside(event) {

    if (event.target === quickViewModal) {
      closeQuickView();
    }

  }


  function closeQuickView() {

    quickViewModal.classList.remove("active");
    document.body.classList.remove("no-scroll");

    quickViewModal.removeEventListener(
      "click",
      handleQuickModalOutside
    );
  }


  /* ===================================================
     ESCAPE KEY
  =================================================== */

  document.addEventListener("keydown", event => {

    if (event.key !== "Escape") return;

    closeSearchOverlay();
    closeCartDrawer();
    closeQuickView();
    closeMobileMenu();

  });


  /* ===================================================
     COUNTDOWN
  =================================================== */

  const saleEnd = new Date();

  saleEnd.setDate(
    saleEnd.getDate() + 5
  );

  saleEnd.setHours(23, 59, 59, 0);


  function updateCountdown() {

    const now = new Date().getTime();
    const distance = saleEnd.getTime() - now;

    if (distance <= 0) {

      document.getElementById("countdown").innerHTML = `
        <div class="col-span-4 text-center text-lime font-extrabold text-xl">
          OFFER EXPIRED
        </div>
      `;

      return;
    }

    const days = Math.floor(
      distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );

    const minutes = Math.floor(
      (distance % (1000 * 60 * 60)) /
      (1000 * 60)
    );

    const seconds = Math.floor(
      (distance % (1000 * 60)) /
      1000
    );


    document.getElementById("days").textContent =
      String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(seconds).padStart(2, "0");
  }


  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ===================================================
     TESTIMONIAL SLIDER
  =================================================== */

  let currentReview = 0;

  const testimonialTrack =
    document.getElementById("testimonialTrack");

  const testimonialDots =
    document.getElementById("testimonialDots");


  function renderTestimonial() {

    const review = testimonials[currentReview];

    testimonialTrack.innerHTML = `

      <div class="testimonial-card">

        <div class="testimonial-stars">
          ${[1,2,3,4,5].map(() =>
            `<i data-lucide="star"></i>`
          ).join("")}
        </div>

        <blockquote class="testimonial-text">
          “${review.review}”
        </blockquote>

        <div class="flex items-center gap-3">

          <img
            src="${review.image}"
            alt="${review.name}"
            class="testimonial-avatar"
          >

          <div class="text-left">

            <p class="font-extrabold text-sm">
              ${review.name}
            </p>

            <p class="text-xs text-muted mt-1">
              ${review.product} · ${review.location}
            </p>

          </div>

        </div>

      </div>
    `;


    testimonialDots.innerHTML =
      testimonials.map((_, index) => `
        <button
          class="testimonial-dot ${index === currentReview ? "active" : ""}"
          data-review="${index}"
          aria-label="Review ${index + 1}"
        ></button>
      `).join("");

    refreshIcons();
  }


  function nextReview() {

    currentReview =
      (currentReview + 1) % testimonials.length;

    renderTestimonial();
  }


  function previousReview() {

    currentReview =
      (currentReview - 1 + testimonials.length) %
      testimonials.length;

    renderTestimonial();
  }


  document.getElementById("nextReview")
    .addEventListener("click", nextReview);

  document.getElementById("prevReview")
    .addEventListener("click", previousReview);


  document.addEventListener("click", event => {

    const dot =
      event.target.closest("[data-review]");

    if (!dot) return;

    currentReview =
      Number(dot.dataset.review);

    renderTestimonial();
  });


  let testimonialInterval =
    setInterval(nextReview, 6000);


  document
    .querySelector(".testimonial-container")
    .addEventListener("mouseenter", () => {
      clearInterval(testimonialInterval);
    });


  document
    .querySelector(".testimonial-container")
    .addEventListener("mouseleave", () => {
      testimonialInterval =
        setInterval(nextReview, 6000);
    });


  /* ===================================================
     NEWSLETTER
  =================================================== */

  document.getElementById("newsletterForm")
    .addEventListener("submit", event => {

      event.preventDefault();

      const email =
        document.getElementById("emailInput").value.trim();

      const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {

        showToast(
          "Invalid email",
          "Please enter a valid email address."
        );

        return;
      }

      document.getElementById("emailInput").value = "";

      showToast(
        "You're on the list",
        "Your 10% welcome offer is ready."
      );
    });


  /* ===================================================
     TOAST
  =================================================== */

  let toastTimeout;

  function showToast(title, message) {

    const toast =
      document.getElementById("toast");

    document.getElementById("toastTitle")
      .textContent = title;

    document.getElementById("toastMessage")
      .textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }


  /* ===================================================
     SCROLL REVEAL
  =================================================== */

  let revealObserver;

  function observeRevealElements() {

    const elements =
      document.querySelectorAll(".scroll-reveal:not(.observed)");

    if (!revealObserver) {

      revealObserver =
        new IntersectionObserver(entries => {

          entries.forEach(entry => {

            if (entry.isIntersecting) {

              entry.target.classList.add("visible");
              entry.target.classList.add("observed");

              revealObserver.unobserve(entry.target);
            }

          });

        }, {
          threshold: 0.1
        });
    }


    elements.forEach(element => {
      revealObserver.observe(element);
    });
  }


  /* ===================================================
     LUCIDE ICONS
  =================================================== */

  function refreshIcons() {

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }


  
  renderProducts();
  renderNewArrivals();
  updateCartUI();
  updateWishlistUI();
  renderTestimonial();
  observeRevealElements();
  refreshIcons();

});