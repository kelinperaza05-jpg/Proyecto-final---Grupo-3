// archivo: main.js
document.addEventListener("DOMContentLoaded", () => {
  // ==== Variables ====
  const menuIcon = document.querySelector(".fa-bars");
  const menu = document.querySelector(".menu");
  const cartNumber = document.querySelector(".content_shopping_cart .number");
  const addToCartButtons = document.querySelectorAll(".add_cart");
  const searchForm = document.querySelector(".search_form");
  const searchInput = document.querySelector(".search_form input[type='search']");

  // ==== Estado guardado en localStorage ====
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  // ==== Función para actualizar contador del carrito ====
  const updateCartCount = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartNumber.textContent = `(${totalItems})`;
  };

  updateCartCount();

  // ==== Menú Responsive ====
  if (menuIcon) {
    menuIcon.addEventListener("click", () => {
      menu.classList.toggle("active");
    });
  }

  // ==== Carrito ====
  addToCartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const productCard = btn.closest(".cards_products");
      const title = productCard.querySelector("h3").textContent;
      const price = productCard.querySelector(".price").textContent;
      const img = productCard.querySelector("img").getAttribute("src");

      // Buscar si el producto ya está en el carrito
      const existingProduct = cart.find((item) => item.title === title);

      if (existingProduct) {
        existingProduct.quantity++;
      } else {
        cart.push({
          title,
          price,
          img,
          quantity: 1,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();

      alert(`${title} agregado al carrito 🛒`);
    });
  });

 
  // ==== Buscador ====
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (query) {
        alert(`Buscando: ${query} ☕`);
        searchInput.value = "";
      } else {
        alert("Por favor ingresa un término de búsqueda 🔎");
      }
    });
  }
})


  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartCount = document.getElementById('cart-count');
  const cartItemsList = document.getElementById('cart-items');
  const cartModal = document.getElementById('cart-modal');

  function updateCartCount() {
    cartCount.textContent = `(${cart.length})`;
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
    updateCartCount();
  }

  function renderCart() {
    cartItemsList.innerHTML = '';
    if (cart.length === 0) {
      const li = document.createElement('li');
      li.textContent = "El carrito está vacío.";
      cartItemsList.appendChild(li);
      return;
    }
    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - ${item.price} `;
      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Eliminar';
      removeBtn.style.marginLeft = '10px';
      removeBtn.style.background = '#ff4b4b';
      removeBtn.style.color = 'white';
      removeBtn.style.border = 'none';
      removeBtn.style.padding = '2px 5px';
      removeBtn.style.cursor = 'pointer';
      removeBtn.addEventListener('click', () => removeFromCart(index));
      li.appendChild(removeBtn);
      cartItemsList.appendChild(li);
    });
  }

  document.getElementById('cart-icon').addEventListener('click', () => {
    cartModal.classList.toggle('hidden');
    renderCart();
  });

  document.getElementById('close-cart').addEventListener('click', () => cartModal.classList.add('hidden'));

  document.querySelectorAll('.add_cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const productName = btn.parentElement.querySelector('h3')?.textContent || "Producto Genérico";
      const productPrice = btn.parentElement.querySelector('.price')?.textContent || "0.00 lps";
      cart.push({ name: productName, price: productPrice });
      updateCartCount();
    });
  });

  updateCartCount();

  