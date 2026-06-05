// 1. Comprehensive Database for All Categories (12 Items)
const products = [
    // === FRUITS ===
    { id: 1, category: "fruits", name: "Apple", price: 120, img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200" },
    { id: 2, category: "fruits", name: "Banana", price: 60, img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200" },
    { id: 3, category: "fruits", name: "Mango", price: 150, img: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=200" },
    
    // === DRINKS ===
    { id: 4, category: "drinks", name: "Coca Cola", price: 40, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200" },
    { id: 5, category: "drinks", name: "Orange Juice", price: 70, img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=200" },
    { id: 6, category: "drinks", name: "Water Bottle", price: 20, img: "https://images.unsplash.com/photo-1608885898957-a599fb1698d6?w=200" },
    
    // === SNACKS ===
    { id: 7, category: "snacks", name: "Potato Chips", price: 30, img: "https://images.unsplash.com/photo-1566478431375-704336152a0a?w=200" },
    { id: 8, category: "snacks", name: "Popcorn", price: 50, img: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=200" },
    { id: 9, category: "snacks", name: "Chocolate Bar", price: 40, img: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=200" },
    
    // === DAIRY ===
    { id: 10, category: "dairy", name: "Fresh Milk", price: 35, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200" },
    { id: 11, category: "dairy", name: "Cheese Slices", price: 90, img: "https://images.unsplash.com/photo-1528750955923-30c72d9506c5?w=200" },
    { id: 12, category: "dairy", name: "Butter Pack", price: 60, img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200" }
];

// Global Variables for Cart Calculation
let totalItems = 0;
let totalPrice = 0;
const container = document.getElementById('products-container');

// 2. Function to Render Items on Screen based on Category Buttons
function showCategory(categoryName) {
    };

function searchProducts() {
    const searchText = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    container.innerHTML = "";

    products.forEach(product => {
        if (product.name.toLowerCase().includes(searchText)) {
            container.innerHTML += `
                <div class="product-card">
                    <img src="${product.img}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>Price: ₹${product.price}</p>
                    <button onclick="addToCart(${product.price})">
                        Add to Cart
                    </button>
                </div>
            `;
        }
    });
}
    container.innerHTML = ""; // Clear current products
    
    products.forEach(product => {
        if (categoryName === 'all' || product.category === categoryName) {
            container.innerHTML += `
                <div class="product-card">
                    <img src="${product.img}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>⭐⭐⭐⭐⭐</p>
                    <p>Price: ₹${product.price}</p>
                    <button onclick="addToCart(${product.price})">
    Add to Cart
</button>

<button onclick="orderNow('${product.name}')">
    Order Now
</button>
                    
                </div>
            `;
        }
    });

// 3. Add to Cart Money logic
function addToCart(price) {
    totalItems += 1;
    totalPrice += price;
    
    document.getElementById('cart-count').innerText = totalItems;
    document.getElementById('cart-total').innerText = totalPrice;
}
function placeOrder() {
    alert("🎉 Order Placed Successfully!");
}

// 4. Dark Mode Logic
const darkModeBtn = document.getElementById('dark-mode-btn');
if (darkModeBtn) {
    darkModeBtn.addEventListener('click', () => {
        if (document.body.style.backgroundColor === "rgb(18, 18, 18)" || document.body.style.backgroundColor === "#121212") {
            document.body.style.backgroundColor = "#ffffff";
            document.body.style.color = "#000000";
            darkModeBtn.innerText = "🌙 Dark Mode";
        } else {
            document.body.style.backgroundColor = "#121212";
            document.body.style.color = "#ffffff";
            darkModeBtn.innerText = "☀️ Light Mode";
        }
    });
}

// Initialize application with all items on start
showCategory('all');