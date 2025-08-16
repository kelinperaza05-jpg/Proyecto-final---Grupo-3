<script>
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartCount = document.getElementById('cart-count');
  const cartItemsList = document.getElementById('cart-items');
  const cartModal = document.getElementById('cart-modal');

  function updateCartCount() {
    cartCount.textContent = `(${cart.length})`;
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  function renderCart() {
    cartItemsList.innerHTML = '';
    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `${item.name} - ${item.price} <button class="remove-item" data-index="${index}">X</button>`;
      cartItemsList.appendChild(li);
    });

    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const i = e.target.dataset.index;
        cart.splice(i, 1);
        updateCartCount();
        renderCart();
      });
    });
  }

  document.getElementById('cart-icon').addEventListener('click', () => {
    cartModal.classList.toggle('hidden');
    renderCart();
  });

  document.getElementById('close-cart').addEventListener('click', () => {
    cartModal.classList.add('hidden');
  });

  document.querySelectorAll('.add_cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const productName = btn.parentElement.querySelector('h3')?.textContent || "Producto Genérico";
      const productPrice = btn.parentElement.querySelector('.price')?.textContent || "0.00 lps";
      cart.push({ name: productName, price: productPrice });
      updateCartCount();
    });
  });

  updateCartCount();
</script>