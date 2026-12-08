var links1 = document.getElementById('links-1')
var links2 = document.getElementById('links-2')
var username = document.querySelector('#links-2 h2')
var logout = document.getElementById('logout')
var container = document.getElementById('container')

var cartIcon = document.getElementById('cart-icon')
var cartDropdown = document.getElementById('cart')
var cartItemsDiv = document.getElementById('cart-items')
var countBadge = document.getElementById('count')

// مصفوفة المنتجات مع السعر
var products = [
    { id: 1, title: 'Product 1', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. In consequuntur harum illum veritatis fugiat vel!', Image: 'hore.webp', price: 50 },
    { id: 2, title: 'Product 2', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. In consequuntur harum illum veritatis fugiat vel!', Image: 'hore.webp', price: 120 },
    { id: 3, title: 'Product 3', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. In consequuntur harum illum veritatis fugiat vel!', Image: 'hore.webp', price: 85 },
    { id: 4, title: 'Product 4', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. In consequuntur harum illum veritatis fugiat vel!', Image: 'hore.webp', price: 75 },
    { id: 5, title: 'Product 5', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. In consequuntur harum illum veritatis fugiat vel!', Image: 'hore.webp', price: 20 }
]

var data = JSON.parse(localStorage.getItem('Products')) || []
data = data.map(item => ({ ...item, qty: Number(item.qty) || 1, price: Number(item.price) || 0 }))

if (localStorage.getItem('FirstName') && localStorage.getItem('isLoggedIn') === 'true') {
    links1.style.display = 'none'
    links2.style.display = 'block'
    if (username) username.innerHTML = localStorage.getItem('FirstName')
} else {
    links1.style.display = 'flex'
    links2.style.display = 'none'
}

if (logout) {
    logout.addEventListener('click', Out)
}

function Out(e) {
    if (e) e.preventDefault()
    localStorage.setItem('isLoggedIn', 'false')
    location.href = 'index.html'
}

if (cartIcon && cartDropdown) {
    cartIcon.addEventListener('click', function () {
        cartDropdown.style.display = (cartDropdown.style.display === 'block') ? 'none' : 'block'
    })
}

function Draw() {
    if (!container) return

    var cards = products.map((item) => {
        return `
            <div class="box">
                <img src="images/${item.Image}" alt="">
                <div class="info">
                    <h2>${item.title}</h2>
                    <p>${item.text}</p>
                    <h3 style="color: #198754; font-weight: bold;">Price: $${item.price}</h3>
                    <button onclick="AddToCart(${item.id})">Add to Cart</button>
                </div>
            </div>
        `
    })

    container.innerHTML = cards.join('')
}

function AddToCart(id) {
    var chosenProduct = products.find(p => p.id === id)
    if (!chosenProduct) return

    var existingItem = data.find(item => item.id === id)
    if (existingItem) {
        existingItem.qty = (Number(existingItem.qty) || 1) + 1
    } else {
        data.push({
            ...chosenProduct,
            price: Number(chosenProduct.price) || 0,
            qty: 1
        })
    }

    localStorage.setItem('Products', JSON.stringify(data))
    UpdateCartUI()
}

function UpdateCartUI() {
    var totalQty = data.reduce((sum, item) => sum + (Number(item.qty) || 1), 0)
    var totalAmount = data.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.qty) || 1)), 0)

    if (countBadge) {
        if (totalQty > 0) {
            countBadge.style.display = 'inline-block'
            countBadge.innerHTML = totalQty
        } else {
            countBadge.style.display = 'none'
        }
    }

    if (cartItemsDiv) {
        if (data.length === 0) {
            cartItemsDiv.innerHTML = '<p>Cart is empty</p>'
        } else {
            var itemsHtml = data.map(item => {
                var itemQty = Number(item.qty) || 1
                var itemPrice = Number(item.price) || 0
                return `<p>${item.title} × ${itemQty} — $${itemPrice * itemQty}</p>`
            }).join('')

            cartItemsDiv.innerHTML = itemsHtml + `<hr style="margin:6px 0; opacity:0.3;"><strong>Total: $${totalAmount}</strong>`
        }
    }
}

Draw()
UpdateCartUI()