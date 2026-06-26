let arr1 =  [
        {
        id : 1 ,
        name : "Nike Air Max 270",
        category : "sneakers" ,
        price : 150 ,
        image : "./assets/images/41105.png"
    }
    ,
    {
        id : 2 ,
        name : "Adidas Ultraboost 1.0",
        category : "sneakers" ,
        price : 180 ,
        image : "./assets/images/41106.png"
    }
    ,
    {
        id : 3 ,
        name : "New Balance 574",
        category : "sneakers" ,
        price : 100 ,
        image : "./assets/images/41107.png"
    }
    ,
    {
        id : 4 ,
        name : "PUMA Ca Match",
        category : "sneakers" ,
        price : 90 ,
        image : "./assets/images/41108.png"
    }
    ,
    {
        id : 5 ,
        name : "Reebok Club C 85",
        category : "sneakers" ,
        price : 85 ,
        image : "./assets/images/41109.png"
    }
    ,
    {
        id : 6 ,
        name : "Samsung Galaxy Watch Ultra",
        category : "smartwatches" ,
        price : 649 ,
        image : "./assets/images/41110.png"
    }
    ,
    {
        id : 7 ,
        name : "Apple Watch Series 10",
        category : "smartwatches" ,
        price : 399 ,
        image : "./assets/images/41111.png"
    }
    ,
    {
        id : 8 ,
        name : "Garmin Venu 3",
        category : "smartwatches" ,
        price : 445 ,
        image : "./assets/images/41112.png"
    }
    ,
    {
        id : 9 ,
        name : "Fitbit Charge 6",
        category : "smartwatches" ,
        price : 159 ,
        image : "./assets/images/41113.png"
    }
    ,
    {
        id : 10 ,
        name : "Sony WH-1000XM5",
        category : "headphones" ,
        price : 399 ,
        image : "./assets/images/41114.png"
    }
    ,
    {
        id : 11 ,
        name : "Apple AirPods Max",
        category : "headphones" ,
        price : 480 ,
        image : "./assets/images/41115.png"
    }
    ,
    {
        id : 12 ,
        name : "QuitComfort Ultra ",
        category : "headphones" ,
        price : 429 ,
        image : "./assets/images/41116.png"
    }
]

localStorage.setItem("arr1" , JSON.stringify(arr1))
arr1  = JSON.parse(localStorage.getItem("arr1"))


// Elements
const tbody = document.querySelector("tbody")
const addProductForm = document.querySelector("#addProduct")
const productName = document.querySelector("#productName")
const productCategory = document.querySelector("#productCategory")
const productPrice = document.querySelector("#productPrice")
const productImage= document.querySelector("#productImage")

// Save to localStorage
function saveProducts() {
    localStorage.setItem("arr1", JSON.stringify(arr1))
}

function renderProducts() {
    tbody.innerHTML = ""

    arr1.forEach(product => {
        tbody.innerHTML += `
            <tr>
                <td><span>${product.id}</span></td>

                <td>
                    <span id="name-${product.id}">${product.name}</span>
                    <input id="input-name-${product.id}" type="text" value="${product.name}"  class="hidden nameInput edit-input">
                </td>

                <td>
                    <span id="category-${product.id}">${product.category}</span>
                    <select id="input-category-${product.id}" class="hidden edit-input">
                        <option value="sneakers">Sneakers</option>
                        <option value="headphones">Headphones</option>
                        <option value="smartwatches">Smartwatches</option>
                    </select>
                </td>

                <td>
                    <span id="price-${product.id}">$${product.price}</span>
                    <input id="input-price-${product.id}" type="number" value="${product.price}" class="hidden edit-input">
                </td>
                        <td>                   
                    <div id="image-preview-${product.id}">
                        <img src="${product.image}" alt="${product.name}" class="tabel-image">
                    </div>
                    <input id="input-image-${product.id}" type="url" value="${product.image}" class="hidden edit-input ">
                </td>

                <td>
                    <button class="btn" onclick="enableEdit(${product.id})">Edit</button>
                    <button class="btn btn-success" onclick="saveEdit(${product.id})">Save</button>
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
        image: "./assets/images/default.png"
    }

    arr1.push(newProduct)
    saveProducts()
    renderProducts()

    addProductForm.reset()
})

// Enable edit mode
function enableEdit(id) {
    document.querySelector(`#name-${id}`).style.display = "none"
    document.querySelector(`#category-${id}`).style.display = "none"
    document.querySelector(`#price-${id}`).style.display = "none"

    document.querySelector(`#input-name-${id}`).style.display = "block"
    document.querySelector(`#input-category-${id}`).style.display = "block"
    document.querySelector(`#input-price-${id}`).style.display = "block"
}

// Save edit

const saveEdit = (id) => {
    const newName = document.querySelector(`#input-name-${id}`).value
    const newCategory = document.querySelector(`#input-category-${id}`).value
    const newPrice = document.querySelector(`#input-price-${id}`).value

    arr1 = arr1.map(product => {
        if(product.id === id) {
            return { ...product, name: newName, category: newCategory, price: newPrice}
        }
        return product
    })
    saveProducts()
    renderProducts()
}

// Delete product
const deleteProduct = (id) => {
    arr1 = arr1.filter(product => {
        return product.id != id
    })
    saveProducts()
    renderProducts()
}


// Initial render
renderProducts()