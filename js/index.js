let price = 500
let qty = parseInt(localStorage.getItem("qty")) || 0

update()

function increase() {
    qty++
    save()
    update()
}

function decrease() {
    if (qty > 0) {
        qty--
        save()
        update()
    }
}

function update() {
    let total = qty * price

    document.getElementById("qty").innerText = qty
    document.getElementById("total").innerText = total
}

function save() {
    localStorage.setItem("qty", qty)
}

function reset() {
    qty = 0
    localStorage.removeItem("qty")
    update()
}