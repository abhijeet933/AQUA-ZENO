// Simple cart logic for add/remove and render
let cart = [];

// Example: [{ id: 1, name: 'Goldfish', price: 150, qty: 1 }]

function renderCart() {
	const cartList = document.getElementById('cart-list');
	if (!cartList) return;
	cartList.innerHTML = '';
	if (cart.length === 0) {
		cartList.innerHTML = '<div style="padding:20px;text-align:center;color:#888;">Your cart is empty.</div>';
		return;
	}
	cart.forEach(item => {
		const div = document.createElement('div');
		div.className = 'cart-item';
		div.innerHTML = `
			<span>${item.name} (₹${item.price}) x ${item.qty}</span>
			<button class="delete-cart-item" data-id="${item.id}">Delete</button>
		`;
		cartList.appendChild(div);
	});
	// Attach delete listeners
	document.querySelectorAll('.delete-cart-item').forEach(btn => {
		btn.addEventListener('click', function() {
			const id = this.getAttribute('data-id');
			removeFromCart(Number(id));
		});
	});
}

function addToCart(item) {
	const found = cart.find(i => i.id === item.id);
	if (found) {
		found.qty += item.qty || 1;
	} else {
		cart.push({ ...item, qty: item.qty || 1 });
	}
	renderCart();
}

function removeFromCart(id) {
	cart = cart.filter(i => i.id !== id);
	renderCart();
}

// For demo: add a test item on load
// addToCart({ id: 1, name: 'Goldfish', price: 150, qty: 1 });

// Call renderCart() on page load if cart-list exists
document.addEventListener('DOMContentLoaded', function() {
	if (document.getElementById('cart-list')) renderCart();
});
