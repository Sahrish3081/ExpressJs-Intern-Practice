// ===== Load cart from localStorage =====
export async function loadCart(dom) {
  const cart = JSON.parse(localStorage.getItem('cart')) || []
  
  if (cart.length === 0) {
    dom.userMessage.textContent = 'Your basket is empty'
    dom.cartList.innerHTML = ''
    dom.cartTotal.textContent = ''
    return
  }

  const cartItems = cart.map(item => `
    <li class="cart-item">
      <img src="./images/${item.image}" alt="${item.title}" class="cart-item-image">
      <div class="cart-item-details">
        <h3>${item.title}</h3>
        <p>${item.artist}</p>
        <p>$${item.price} x ${item.quantity}</p>
      </div>
      <button class="remove-btn" data-id="${item.id}">Remove</button>
    </li>
  `).join('')

  dom.cartList.innerHTML = cartItems

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  dom.cartTotal.textContent = `Total: $${total.toFixed(2)}`
}

// ===== Remove item from cart =====
export function removeItem(id, dom) {
  let cart = JSON.parse(localStorage.getItem('cart')) || []
  cart = cart.filter(item => item.id != id)
  localStorage.setItem('cart', JSON.stringify(cart))
  loadCart(dom)
}

// ===== Remove all items from cart =====
export function removeAll(dom) {
  localStorage.setItem('cart', JSON.stringify([]))
}

// ===== Add button listeners for "Add to Cart" =====
export function addBtnListeners() {
  const addButtons = document.querySelectorAll('.add-btn')
  
  addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productCard = e.target.closest('.product-card')
      const id = e.target.dataset.id
      const title = productCard.querySelector('h2').textContent
      const artist = productCard.querySelector('h3').textContent
      const price = parseFloat(productCard.querySelector('p').textContent.replace('$', ''))
      const image = productCard.querySelector('img').src.replace('./images/', '')
      
      addToCart(id, title, artist, price, image)
      e.target.textContent = 'Added!'
      setTimeout(() => {
        e.target.textContent = 'Add to Cart'
      }, 1500)
    })
  })
}

// ===== Add item to cart =====
function addToCart(id, title, artist, price, image) {
  let cart = JSON.parse(localStorage.getItem('cart')) || []
  
  const existingItem = cart.find(item => item.id == id)
  
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ id, title, artist, price, image, quantity: 1 })
  }
  
  localStorage.setItem('cart', JSON.stringify(cart))
  updateCartIcon()
}

// ===== Update cart icon in top banner =====
export async function updateCartIcon() {
  const cart = JSON.parse(localStorage.getItem('cart')) || []
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartBanner = document.getElementById('cart-banner')
  
  if (cartBanner) {
    cartBanner.textContent = `🛒 Cart (${totalItems})`
  }
 }