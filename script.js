
// =========================
// Product Data
// =========================

const products = [
    {
        id: 1,
        name: 'Gaming Headset',
        category: 'Audio',
        price: 49.99,
        image: './headset.png'
    },
    {
        id: 2,
        name: 'Smartphone',
        category: 'Mobile',
        price: 399.99,
        image: './smartphone.png'
    },
    {
        id: 3,
        name: 'Smart Watch',
        category: 'Wearables',
        price: 79.99,
        image: './smartwatch.png'
    },
    {
        id: 4,
        name: 'Wireless Earbuds',
        category: 'Audio',
        price: 39.99,
        image: './earbuds.png'
    },
    {
        id: 5,
        name: 'Gaming Mouse',
        category: 'Gaming',
        price: 29.99,
        image: './mouse.png'
    },
    {
        id: 6,
        name: 'DSLR Camera',
        category: 'Camera',
        price: 599.99,
        image: './camera.png'
    },
    {
        id: 7,
        name: 'Laptop',
        category: 'Computing',
        price: 899.99,
        image: './laptop.png'
    },
    {
        id: 8,
        name: 'Gaming Controller',
        category: 'Gaming',
        price: 59.99,
        image: './controller.png'
    }
];

// =========================
// Helper Functions
// =========================

const $ = id => document.getElementById(id);

const money = n => '$' + n.toFixed(2);

// =========================
// Load Saved Cart
// =========================

let cart = {};

try {
    const saved = JSON.parse(
        localStorage.getItem('topDrawerCart') || '{}'
    );

    for (const p of products) {
        if (
            Number.isInteger(saved?.[p.id]) &&
            saved[p.id] > 0 &&
            saved[p.id] <= 99
        ) {
            cart[p.id] = saved[p.id];
        }
    }
} catch (e) {
    console.log('Cart storage unavailable.');
}

// =========================
// Display Products
// =========================

function renderProducts() {

    const q = $('search').value.trim().toLowerCase();

    const cat = $('category').value;

    const list = products.filter(p =>
        p.name.toLowerCase().includes(q) &&
        (cat === 'All' || p.category === cat)
    );

    $('productGrid').innerHTML = list.map(p => `

        <div class="col-12 col-sm-6 col-lg-4 col-xl-3">

            <article class="product-card">

                <img
                    src="${p.image}"
                    alt="${p.name}"
                    loading="lazy"
                >

                <div class="card-body">

                    <p class="eyebrow mb-2">
                        ${p.category}
                    </p>

                    <h3>${p.name}</h3>

                    <p class="price">
                        ${money(p.price)}
                    </p>

                    <button
                        class="btn btn-accent"
                        data-add="${p.id}">

                        Add to cart

                    </button>

                </div>

            </article>

        </div>

    `).join('');

    $('empty').classList.toggle(
        'd-none',
        list.length !== 0
    );
}

// =========================
// Display Shopping Cart
// =========================

function renderCart() {

    let count = 0;
    let total = 0;

    $('cartItems').innerHTML = products
        .filter(p => cart[p.id])
        .map(p => {

            const n = cart[p.id];

            count += n;
            total += p.price * n;

            return `

                <div class="border-bottom py-3">

                    <strong>${p.name}</strong>

                    <div>
                        ${money(p.price)} × ${n}
                    </div>

                    <div class="d-flex gap-2 mt-2">

                        <button
                            class="btn btn-sm btn-outline-light"
                            data-change="${p.id}"
                            data-delta="-1"
                            aria-label="Decrease ${p.name}">

                            −

                        </button>

                        <button
                            class="btn btn-sm btn-outline-light"
                            data-change="${p.id}"
                            data-delta="1"
                            aria-label="Increase ${p.name}">

                            +

                        </button>

                        <button
                            class="btn btn-sm btn-outline-light"
                            data-change="${p.id}"
                            data-delta="-99">

                            Remove

                        </button>

                    </div>

                </div>

            `;
        }).join('') || '<p>Your cart is empty.</p>';

    $('cartCount').textContent = count;

    $('cartTotal').textContent =
        'Total: ' + money(total);

    // Save cart in browser
    try {
        localStorage.setItem(
            'topDrawerCart',
            JSON.stringify(cart)
        );
    } catch (e) {
        console.log('Unable to save cart.');
    }
}

// =========================
// Add to Cart
// =========================

$('productGrid').addEventListener('click', e => {

    const b = e.target.closest('[data-add]');

    if (!b) return;

    const id = b.dataset.add;

    cart[id] = Math.min(
        99,
        (cart[id] || 0) + 1
    );

    renderCart();

    b.textContent = 'Added ✓';

    setTimeout(() => {
        b.textContent = 'Add to cart';
    }, 900);
});

// =========================
// Update Cart Quantity
// =========================

$('cartItems').addEventListener('click', e => {

    const b = e.target.closest('[data-change]');

    if (!b) return;

    const id = b.dataset.change;

    cart[id] = Math.min(
        99,
        (cart[id] || 0) + Number(b.dataset.delta)
    );

    if (cart[id] <= 0) {
        delete cart[id];
    }

    renderCart();
});

// =========================
// Clear Cart
// =========================

$('clearCart').addEventListener('click', () => {

    cart = {};

    renderCart();
});

// =========================
// Search Products
// =========================

$('search').addEventListener(
    'input',
    renderProducts
);

// =========================
// Category Filter
// =========================

$('category').addEventListener(
    'change',
    renderProducts
);

// =========================
// Mobile Navbar
// =========================

document.querySelectorAll('#menu .nav-link')
    .forEach(link => {

        link.addEventListener('click', () => {

            if (window.innerWidth < 992 && window.bootstrap) {

                bootstrap.Collapse
                    .getOrCreateInstance($('menu'))
                    .hide();
            }
        });
    });

// =========================
// Initialize Website
// =========================

renderProducts();
renderCart();
