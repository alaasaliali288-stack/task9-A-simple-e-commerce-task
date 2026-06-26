
const productsContainer = document.querySelector("#products-container")
const searchInput = document.querySelector("#search-input")
const categoryFilter = document.querySelector("#category-filter")
const sortSelect = document.querySelector("#sort-select")

function getProductsFromStorage() {
    const storedProducts = localStorage.getItem("arr1")
    return storedProducts ? JSON.parse(storedProducts) : []
}

let allProducts = getProductsFromStorage();

function renderProducts(productsList) {
    productsContainer.innerHTML = ""

    if (productsList.length === 0) {
        productsContainer.innerHTML = "<p>No products found.</p>"
        return;
    }

    productsList.forEach(product => {
        productsContainer.innerHTML +=
        `
            <div class="card">
                <img class="my-icon"
                    src="${product.image || './assets/images/default.png'}"
                    alt="${product.name}">
                <h2>${product.name}</h2>
                <p class="category">${product.category}</p>
                <p class="price">$${product.price}</p>
            </div>
        `
    })
}

function filterAndSortProducts() {
    let filtered = [...allProducts]

    // Search
    const searchValue = searchInput.value.toLowerCase().trim()

    if (searchValue) {
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        )
    }

    // Category Filter
    const selectedCategory = categoryFilter.value;

    if (selectedCategory !== "all") {
        filtered = filtered.filter(product =>
            (product.category || "").trim().toLowerCase() === selectedCategory.toLowerCase()
        )
    }

    // Sorting
    const sortValue = sortSelect.value;

    if (sortValue === "low-to-high") {
        filtered.sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sortValue === "hight-to-low") {
        filtered.sort((a, b) => Number(b.price) - Number(a.price))
    }

    renderProducts(filtered);
}

// Event Listeners
searchInput.addEventListener("input", filterAndSortProducts)
categoryFilter.addEventListener("change", filterAndSortProducts)
sortSelect.addEventListener("change", filterAndSortProducts)

renderProducts(allProducts);

