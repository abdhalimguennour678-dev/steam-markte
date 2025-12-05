// Main Logic

const productsContainer = document.getElementById('products');
const cartCountElement = document.querySelector('.cart-count');
let cart = 0;

function renderProducts(filter = 'all') {
    productsContainer.innerHTML = '';

    // access global variable 'accounts' from mockData.js
    const filteredAccounts = filter === 'all'
        ? accounts
        : accounts.filter(acc => acc.tags.includes(filter));

    filteredAccounts.forEach((account, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s backwards`;

        const badgesHtml = account.tags.map(tag => `<span class="badge">${tag}</span>`).join('');

        card.innerHTML = `
            <div class="card-image" style="background-image: url('${account.image}');">
                <div class="card-badges">
                    ${badgesHtml}
                </div>
            </div>
            <div class="card-content">
                <h3 class="card-title">${account.title}</h3>
                <div class="card-details">
                    <span><i class="fa-solid fa-trophy"></i> Lvl ${account.level}</span>
                    <span><i class="fa-solid fa-gamepad"></i> ${account.games} Jeux</span>
                    <span><i class="fa-regular fa-clock"></i> ${account.hours}</span>
                </div>
                <div class="card-footer">
                    <div class="price">${account.price.toFixed(2)} €</div>
                    <button class="buy-btn" onclick="addToCart(${account.id})">AJOUTER</button>
                </div>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

function addToCart(id) {
    cart++;
    cartCountElement.textContent = cart;
    cartCountElement.style.transform = 'scale(1.2)';
    setTimeout(() => cartCountElement.style.transform = 'scale(1)', 200);

    // Simulate "Added" feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = "AJOUTÉ !";
    btn.style.background = "linear-gradient(to bottom, #66c0f4 5%, #4196c9 95%)";
    btn.style.color = "white";

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = "";
        btn.style.color = "";
    }, 2000);
}

function filterProducts(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (event.target === btn) {
            btn.classList.add('active');
        }
    });

    renderProducts(category);
}

function toggleCart() {
    alert(`Votre panier contient ${cart} articles. (Fonctionnalité complète à venir)`);
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
