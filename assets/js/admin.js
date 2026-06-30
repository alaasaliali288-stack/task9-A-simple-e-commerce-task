// Initial Data
let arr1 = JSON.parse(localStorage.getItem("arr1")) || [
    {
        id: 1,
        name: "Nike Air Max 270",
        category: "sneakers",
        price: 150,
        image: "./assets/images/41105.png"
    },
    {
        id: 2,
        name: "Adidas Ultraboost 1.0",
        category: "sneakers",
        price: 180,
        image: "./assets/images/41106.png"
    },
    {
        id: 3,
        name: "New Balance 574",
        category: "sneakers",
        price: 100,
        image: "./assets/images/41107.png"
    },
    {
        id: 4,
        name: "PUMA Ca Match",
        category: "sneakers",
        price: 90,
        image: "./assets/images/41108.png"
    },
    {
        id: 5,
        name: "Reebok Club C 85",
        category: "sneakers",
        price: 85,
        image: "./assets/images/41109.png"
    },
    {
        id: 6,
        name: "Samsung Galaxy Watch Ultra",
        category: "smartwatches",
        price: 649,
        image: "./assets/images/41110.png"
    },
    {
        id: 7,
        name: "Apple Watch Series 10",
        category: "smartwatches",
        price: 399,
        image: "./assets/images/41111.png"
    },
    {
        id: 8,
        name: "Garmin Venu 3",
        category: "smartwatches",
        price: 445,
        image: "./assets/images/41112.png"
    },
    {
        id: 9,
        name: "Fitbit Charge 6",
        category: "smartwatches",
        price: 159,
        image: "./assets/images/41113.png"
    },
    {
        id: 10,
        name: "Sony WH-1000XM5",
        category: "headphones",
        price: 399,
        image: "./assets/images/41114.png"
    },
    {
        id: 11,
        name: "Apple AirPods Max",
        category: "headphones",
        price: 480,
        image: "./assets/images/41115.png"
    },
    {
        id: 12,
        name: "QuietComfort Ultra",
        category: "headphones",
        price: 429,
        image: "./assets/images/41116.png"
    }
]

saveProducts()

// Elements
const tbody = document.querySelector("#tbody-products")
const addProductForm = document.querySelector("#add-product")
const productName = document.querySelector("#product-name")
const productCategory = document.querySelector("#product-category")
const productPrice = document.querySelector("#product-price")
const productImage = document.querySelector("#product-image")

// Save Local Storage
function saveProducts() {
    localStorage.setItem("arr1", JSON.stringify(arr1))
}

// Render Products
function renderProducts() {

    tbody.innerHTML = ""

    arr1.forEach(product => {

        tbody.innerHTML += 
        `
        <tr data-id="${product.id}">

            <td>${product.id}</td>

            <td>
                <span class="view-text">${product.name}</span>
                <input class="edit-input name-input" type="text" value="${product.name}">
            </td>

            <td>
                <span class="view-text">${product.category}</span>

                <select class="edit-input category-input">

                    <option value="sneakers" ${product.category==="sneakers"?"selected":""}>Sneakers</option>
                    <option value="smartwatches" ${product.category==="smartwatches"?"selected":""}>Smartwatches</option>
                    <option value="headphones" ${product.category==="headphones"?"selected":""}>Headphones</option>
                </select>

            </td>

            <td>
                <span class="view-text">$${product.price}</span>

                <input class="edit-input price-input" type="number" value="${product.price}">
            </td>

            <td>
                <img src="${product.image}" class="table-image view-text">

                <input class="edit-input image-input" type="url" value="${product.image}">
            </td>

            <td>

                <button class="btn edit-btn" onclick="enableEdit(${product.id})">Edit</button>

                <button class="btn btn-success save-btn" onclick="saveEdit(${product.id})">Save</button>

                <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
            </td>

        </tr>
        `
    })
}

// Add product
addProductForm.addEventListener("submit", (event) => {
    event.preventDefault()

    const newProduct = {
        id: arr1.length ? arr1[arr1.length - 1].id + 1 : 1,
        name: productName.value,
        category: productCategory.value,
        price: Number(productPrice.value),
        image: productImage.value || "./assets/images/default.png"
    }

    arr1.push(newProduct)
    saveProducts()
    renderProducts()

    addProductForm.reset()
})

// Enable Edit
function enableEdit(id){
    const row = document.querySelector(`tr[data-id="${id}"]`)
    row.classList.add("editing")
}
// Save Edit
function saveEdit(id){

    const row = document.querySelector(`tr[data-id="${id}"]`)

    const newName = row.querySelector(".name-input").value
    const newCategory = row.querySelector(".category-input").value
    const newPrice = Number(row.querySelector(".price-input").value)
    const newImage = row.querySelector(".image-input").value

    arr1 = arr1.map(product => {

        if(product.id === id){

            return {
                ...product,
                name: newName,
                category: newCategory,
                price: newPrice,
                image: newImage
            }
        }
        return product
    })

    saveProducts()
    row.classList.remove("editing")
    renderProducts()
}

// Delete Product
function deleteProduct(id){
    arr1 = arr1.filter(product => product.id !== id)
    saveProducts()
    renderProducts()
}
// Initial Render
renderProducts()