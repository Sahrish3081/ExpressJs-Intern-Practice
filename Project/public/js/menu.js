// ===== Menu Toggle =====
const toggle = document.querySelector('.menu-toggle')
const menu = document.querySelector('.header-menu')

toggle.addEventListener('click', () => {
  menu.classList.toggle('open')
})

// Close menu when a menu item is clicked
menu.querySelectorAll('a, button').forEach(item => {
  item.addEventListener('click', () => {
    menu.classList.remove('open')
  })
})