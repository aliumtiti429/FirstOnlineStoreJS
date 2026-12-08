var links1 = document.getElementById('links-1')
var links2 = document.getElementById('links-2')
var username = document.querySelector('#links-2 h2')
var logout = document.getElementById('logout')
var container = document.getElementById('container')

var totalPriceEl = document.getElementById('total-price')
var totalBox = document.getElementById('total-box')
var countBadge = document.getElementById('count')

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
    location.href = '../index.html'
}

function UpdateBadge() {
    var totalQty = data.reduce((sum, item) => sum + (Number(item.qty) || 1), 0)
    if (countBadge) {
        if (totalQty > 0) {
            countBadge.style.display = 'inline-block'
            countBadge.innerHTML = totalQty
        } else {
            countBadge.style.display = 'none'
        }
    }
}

function CalcTotal() {
    if (!totalPriceEl) return
    var total = data.reduce((sum, item) => {
        var qty = Number(item.qty) || 1
        var price = Number(item.price) || 0
        return sum + (price * qty)
    }, 0)
    totalPriceEl.innerHTML = total
}

function Draw() {
    if (!container) return

    UpdateBadge()

    if (data.length === 0) {
        container.innerHTML = '<p style="text-align:center; grid-column:1/-1; font-size:18px; color:#666;">No products in cart</p>'
        if (totalBox) totalBox.style.display = 'none'
        return
    }

    if (totalBox) totalBox.style.display = 'block'

    var cards = data.map((item, index) => {
        var qty = Number(item.qty) || 1
        var price = Number(item.price) || 0
        var subtotal = price * qty

        return `
            <div class="box">
                <img src="../images/${item.Image}" alt="">
                <div class="info">
                    <h2>${item.title}</h2>
                    <p>${item.text}</p>
                    <p style="color: #374151; font-weight: 600;">Unit Price: $${price} | Qty: ${qty}</p>
                    <h3 style="color: #198754; font-weight: bold;">Subtotal: $${subtotal}</h3>
                    <button onclick="DeleteFromCart(${index})">Delete from Cart</button>
                </div>
            </div>
        `
    })

    container.innerHTML = cards.join('')
    CalcTotal()
}

function DeleteFromCart(index) {
    data.splice(index, 1)
    localStorage.setItem('Products', JSON.stringify(data))
    Draw()
}

Draw()