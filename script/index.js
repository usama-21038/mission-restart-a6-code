document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Get sections
    const bannerSection = document.querySelector('.banner-section');
    const facilitiesSection = document.querySelector('.facilities');
    const trendingSection = document.getElementById('trending-section');
    const productsSection = document.querySelector('.products');
    const aboutSection = document.getElementById('about-section');
    const contactSection = document.getElementById('contact-section');
    
    // Hide all sections except banner and facilities by default
    productsSection.style.display = 'none';
    aboutSection.style.display = 'none';
    contactSection.style.display = 'none';
    
    // Show trending section by default
    trendingSection.style.display = 'block';
    
    // Set the first nav link (Home) as active by default
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
    
    // Add click event listeners to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to the clicked link
            this.classList.add('active');
            
            // Handle section visibility based on clicked nav link
            const navType = this.dataset.nav;
            
            if (navType === 'home') {
                // Show banner, facilities, and trending; hide products, about, contact
                bannerSection.style.display = 'block';
                facilitiesSection.style.display = 'block';
                trendingSection.style.display = 'block';
                productsSection.style.display = 'none';
                aboutSection.style.display = 'none';
                contactSection.style.display = 'none';
            } else if (navType === 'products') {
                // Hide banner, facilities, and trending; show products
                bannerSection.style.display = 'none';
                facilitiesSection.style.display = 'none';
                trendingSection.style.display = 'none';
                productsSection.style.display = 'block';
                aboutSection.style.display = 'none';
                contactSection.style.display = 'none';
            } else if (navType === 'about') {
                // Show only about section
                bannerSection.style.display = 'none';
                facilitiesSection.style.display = 'none';
                trendingSection.style.display = 'none';
                productsSection.style.display = 'none';
                aboutSection.style.display = 'block';
                contactSection.style.display = 'none';
            } else if (navType === 'contact') {
                // Show only contact section
                bannerSection.style.display = 'none';
                facilitiesSection.style.display = 'none';
                trendingSection.style.display = 'none';
                productsSection.style.display = 'none';
                aboutSection.style.display = 'none';
                contactSection.style.display = 'block';
            }
        });
    });
});

// Global variable to store all products
let allProducts = [];

// Cart management functions
const addToCart = (productId) => {
    const product = allProducts.find(p => p.id == productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('swiftcart_items_v1')) || [];
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id == productId);
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            qty: 1
        });
    }
    
    localStorage.setItem('swiftcart_items_v1', JSON.stringify(cart));
    updateCartDisplay();
};

const removeFromCart = (productId) => {
    let cart = JSON.parse(localStorage.getItem('swiftcart_items_v1')) || [];
    
    // Remove the item from cart
    cart = cart.filter(item => item.id != productId);
    
    localStorage.setItem('swiftcart_items_v1', JSON.stringify(cart));
    updateCartDisplay();
};

const updateCartDisplay = () => {
    const cart = JSON.parse(localStorage.getItem('swiftcart_items_v1')) || [];
    const cartItemsList = document.getElementById('cart-items-list');
    const badge = document.querySelector('.badge.badge-sm.indicator-item');
    const itemsCountSpan = document.getElementById('cart-items-count');
    const totalSpan = document.getElementById('cart-total');
    
    // Clear the list
    cartItemsList.innerHTML = '';
    
    // Calculate totals
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    // Display each item
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="text-gray-500 text-center py-4">Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'border border-gray-200 p-3 rounded-lg bg-gray-50';
            itemDiv.innerHTML = `
                <div class="flex justify-between items-start gap-2">
                    <div class="flex-1">
                        <p class="font-semibold text-sm truncate">${item.title}</p>
                        <p class="text-gray-600 text-xs">$${item.price.toFixed(2)} x ${item.qty}</p>
                        <p class="text-purple-600 font-bold text-sm">$${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                    <div class="flex gap-1">
                        <button class="btn btn-sm btn-ghost view-btn" data-id="${item.id}">
                            <i class="fa-regular fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-ghost btn-error remove-btn" data-id="${item.id}">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsList.appendChild(itemDiv);
        });
    }
    
    // Update counts and total
    badge.textContent = totalItems;
    itemsCountSpan.textContent = totalItems;
    totalSpan.textContent = totalPrice.toFixed(2);
    
    // Add event listeners to Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = this.dataset.id;
            removeFromCart(productId);
        });
    });
    
    // Add event listeners to View buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = this.dataset.id;
            showProductDetail(productId);
        });
    });
};

const showProductDetail = (productId) => {
    // Fetch product details from API
    fetch(`https://fakestoreapi.com/products/${productId}`)
        .then(res => res.json())
        .then(product => {
            // Populate modal with product details
            document.getElementById('modal-title').textContent = product.title;
            document.getElementById('modal-image').src = product.image;
            document.getElementById('modal-description').textContent = product.description;
            document.getElementById('modal-category').textContent = product.category;
            document.getElementById('modal-price').textContent = product.price.toFixed(2);
            document.getElementById('modal-rating').textContent = `${product.rating.rate} (${product.rating.count} reviews)`;
            
            // Show the modal
            document.getElementById('my_modal_1').showModal();
        })
        .catch(error => {
            console.error('Error fetching product details:', error);
            alert('Error loading product details');
        });
};


const loadCategories=()=>{
    fetch("https://fakestoreapi.com/products/categories")
    .then(res => res.json())
    .then(data=>displayCategories(data))
}

const displayCategories=(categories)=>{
    //get the container
       const container= document.getElementById("categories");
    //    container.innerHTML="";
    
    // Create and add "All" button first
    const allBtnDiv = document.createElement("div");
    allBtnDiv.innerHTML = `
    <button class="category-btn border p-1 px-4 rounded-2xl hover:bg-[#570DF8] hover:text-white active" data-category="all">All</button>
    `;
    container.appendChild(allBtnDiv);
    
    // Load all products by default
    loadCards();
    
    //itarate lessons
    for(const category of categories) {
        // create element node and set innerHTML
        const createDiv=document.createElement("div");
        createDiv.innerHTML=`
        <button class="category-btn border p-1 px-4 rounded-2xl hover:bg-[#570DF8] hover:text-white" data-category="${category}">${category}</button>
        `
        container.appendChild(createDiv); 
    }
    
    // Add event listeners to category buttons
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach((btn) => {
        // Add click event listener
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all buttons
            categoryBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Load products for this category
            if (this.dataset.category === 'all') {
                loadCards();
            } else {
                loadCardByCategory(this.dataset.category);
            }
        });
    });
    
}

const loadCards=()=>{
    fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(data=> {
    allProducts = data;
    displayCards(data);
})
}
const displayCards=(cards)=>{
    const container=document.getElementById('cards-container');
    container.innerHTML="";
    for(const card of cards){
        const createDivCard=document.createElement("div");
        createDivCard.innerHTML=`
         <div class="border border-gray-200 mb-10 rounded-lg w-[300px]">
    <img class="w-[300px]  rounded-t-lg-lg mx-auto" src="${card.image}" alt="">
    <div class="mx-3">
        <div class="flex justify-between my-5">
            <p class="bg-[#570DF8]/10 rounded-xl p-1">${card.category}</p>
            <p><i class="fa-solid fa-star text-yellow-400"></i> <span class="text-gray-600">${card.rating.rate} (${card.rating.count})</span></p>
        </div>
        <h1 class="font-bold text-xl text-left mx-2">${card.title}</h1>
        <h1 class="text-2xl font-extrabold text-left m-2">$${card.price}</h1>
        <div class="flex gap-5 justify-between m-5">
            <button class="btn text-left px-5 text-center items-center rounded-lg details-btn" data-id="${card.id}"><i class="fa-regular fa-eye"></i> Details</button>
            <button class="btn btn-outline rounded-lg btn-primary px-7 add-to-cart-btn" data-id="${card.id}"><i class="fa-solid fa-cart-shopping"></i> Add</button>
        </div>
    </div>
</div>

        `
        container.appendChild(createDivCard);
    }

    
    
    // Add event listeners to all Add buttons
    const addBtns = document.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.id;
            addToCart(productId);
        });
    });
    
    // Add event listeners to all Details buttons
    const detailsBtns = document.querySelectorAll('.details-btn');
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.id;
            showProductDetail(productId);
        });
    });
}


const loadTrendingProducts = () => {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {
            // Sort by rating and get top 3
            const trendingProducts = data.sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 3);
            displayTrendingCards(trendingProducts);
        });
};

const displayTrendingCards = (cards) => {
    const container = document.getElementById('trending-container');
    container.innerHTML = "";
    
    for (const card of cards) {
        const createDivCard = document.createElement("div");
        createDivCard.innerHTML = `
         <div class="border border-gray-200 mb-10 rounded-lg w-[300px]">
    <img class="w-[300px]  rounded-t-lg-lg mx-auto" src="${card.image}" alt="">
    <div class="mx-3">
        <div class="flex justify-between my-5">
            <p class="bg-[#570DF8]/10 rounded-xl p-1">${card.category}</p>
            <p><i class="fa-solid fa-star text-yellow-400"></i> <span class="text-gray-600">${card.rating.rate} (${card.rating.count})</span></p>
        </div>
        <h1 class="font-bold text-xl text-left mx-2">${card.title}</h1>
        <h1 class="text-2xl font-extrabold text-left m-2">$${card.price}</h1>
        <div class="flex gap-5 justify-between m-5">
            <button class="btn text-left px-5 text-center items-center rounded-lg details-btn-trending" data-id="${card.id}"><i class="fa-regular fa-eye"></i> Details</button>
            <button class="btn btn-outline rounded-lg btn-primary px-7 add-to-cart-btn-trending" data-id="${card.id}"><i class="fa-solid fa-cart-shopping"></i> Add</button>
        </div>
    </div>
</div>
        `;
        container.appendChild(createDivCard);
    }
    
    // Add event listeners to trending Add buttons
    const addBtns = document.querySelectorAll('.add-to-cart-btn-trending');
    addBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.id;
            addToCart(productId);
        });
    });
    
    // Add event listeners to trending Details buttons
    const detailsBtns = document.querySelectorAll('.details-btn-trending');
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.id;
            showProductDetail(productId);
        });
    });
};


const loadCardByCategory=(category)=>{
const url=`https://fakestoreapi.com/products/category/${category}`
fetch(url)
.then(res=>res.json())
.then(data=> {
    allProducts = data;
    displayCards(data);
})
}

// Initialize cart display on page load
updateCartDisplay();
loadCategories();
loadTrendingProducts();
