const purchaseButtons = document.querySelectorAll('.purchased')
const deleteButtons = document.querySelectorAll('.remove')

purchaseButtons.forEach((button) => {
    button.addEventListener('click', markPurchased)
})

deleteButtons.forEach((button) => {
    button.addEventListener('click', deleteItem)
})

async function markPurchased() {
    const id = this.dataset.id

    try {
        const response = await fetch(`/purchased/${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'}
        })
        const data = await response.json()
        console.log(data)
        location.reload()
    } catch (err) {
        console.log(err)
    }
}

async function deleteItem() {
    const id = this.dataset.id

    try {
        const response = await fetch(`/remove/${id}`, {
            method: 'DELETE',
            headers: {'Content-Type': 'application/json'}
        })
        const data = await response.json()
        console.log(data)
        location.reload()
    } catch (err) {
        console.log(err)
    }
}