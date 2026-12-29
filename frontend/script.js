// Hämtar befintliga HTML-element
const productList = document.getElementById("products");
const productForm = document.getElementById("product-form");

const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const priceInput = document.getElementById("price");
const categoryInput = document.getElementById("category");
const availableInput = document.getElementById("available");
const imageInput = document.getElementById("image");

const messageBox = document.getElementById("message");

const formHeading = productForm.parentElement.querySelector("h2");
const submitButton = productForm.querySelector('button[type="submit"]');

// Skapar en knapp för att avbryta redigering 
const cancelButton = document.createElement("button");

cancelButton.type = "button";
cancelButton.textContent = "Avbryt";
cancelButton.classList.add("btn", "btn-secondary", "ms-2", "d-none");

productForm.appendChild(cancelButton);

// Håller reda på vilken produkt som redigeras 
let editingProductId = null;

// Visar återkoppling till användaren
function showMessage(message, type) {
    messageBox.textContent = message;
    messageBox.className = `alert alert-${type} mt-3`;
}

// Hämtar samtliga produkter via API (GET) 
async function getProducts() {
    try {
        const response = await fetch("/products");
        if (!response.ok) {
            throw new Error("Failed to get products");
        }

        const products = await response.json();
        renderProducts(products);

    } catch (error) {
        console.error(error);
        showMessage("Det gick inte att hämta produkterna.", "danger");
    }
}

// Skapar produktkort dynamiskt med Bootstrap 
function renderProducts(products) {
    productList.innerHTML = "";
    products.forEach((product) => {

        const card = document.createElement("div");
        card.classList.add("card", "mb-3");
        
        if (product.image) {
            const productImage = document.createElement("img");
            productImage.src = product.image;
            productImage.alt = product.name;
            productImage.classList.add("card-img-top", "img-fluid");
            card.appendChild(productImage);
        }

        const cardBody = document.createElement("div");
        cardBody.classList.add("card-body");

        const productName = document.createElement("h3");
        productName.classList.add("card-title");
        productName.textContent = product.name;

        const description = document.createElement("p");
        description.classList.add("card-text");
        description.textContent = product.description;

        const price = document.createElement("p");
        price.textContent = `${product.price} kr`;

        const category = document.createElement("p");
        category.textContent = product.category;

        const available = document.createElement("span");
        available.classList.add("badge");

        if (product.available) {
            available.textContent = "Tillgänglig";
            available.classList.add("text-bg-success");
        } else {
            available.textContent = "Ej tillgänglig";
            available.classList.add("text-bg-danger");
        }

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.classList.add("btn", "btn-outline-danger", "btn-sm");
        deleteButton.textContent = "Ta bort";

        deleteButton.addEventListener("click", () => {
            deleteProduct(product.id);
        });

        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.classList.add("btn", "btn-outline-primary", "btn-sm");
        editButton.textContent = "Ändra";

        editButton.addEventListener("click", () => {
            editProduct(product);
        });

        cardBody.appendChild(productName);
        cardBody.appendChild(description);
        cardBody.appendChild(price);
        cardBody.appendChild(category);

        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("d-flex", "align-items-center", "flex-wrap", "gap-2");

        buttonContainer.appendChild(available);
        buttonContainer.appendChild(editButton);
        buttonContainer.appendChild(deleteButton);

        cardBody.appendChild(buttonContainer);

        card.appendChild(cardBody);
        productList.appendChild(card);
    });
}

// Förifyller formuläret vid redigering 
function editProduct(product) {
    editingProductId = product.id;

    nameInput.value = product.name;
    descriptionInput.value = product.description;
    priceInput.value = product.price;
    categoryInput.value = product.category;
    availableInput.checked = product.available;
    imageInput.value = product.image || ""; // Förifyller bildfältet med produktens bild eller lämnar det tomt om ingen bild finns

    formHeading.textContent = "Ändra produkt";
    submitButton.textContent = "Uppdatera produkt";

    cancelButton.classList.remove("d-none");

    productForm.scrollIntoView({ behavior: "smooth" });
}

// Återställer formuläret och redigeringsläget 
function resetForm() {
    productForm.reset();

    editingProductId = null;

    formHeading.textContent = "Lägg till produkt";
    submitButton.textContent = "Spara produkt";

    cancelButton.classList.add("d-none");
}

// Hanterar klick på Avbryt 
cancelButton.addEventListener("click", () => {
    resetForm();
});

// Tar bort en produkt via API (DELETE)
async function deleteProduct(id) {
    try {
        const response = await fetch(`/products/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error);
        }

        showMessage("Produkten har tagits bort!", "success");

        if (editingProductId === id) {
            resetForm();
        }

        await getProducts();
    } catch (error) {
        console.error(error);
        showMessage(error.message, "danger");
    }
}

// Hanterar skapande och uppdatering (POST och PUT) 
productForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const product = {
        name: nameInput.value,
        description: descriptionInput.value,
        price: Number(priceInput.value),
        category: categoryInput.value,
        available: availableInput.checked,
        image: imageInput.value || null
    };

    const isEditing = editingProductId !== null;
    const method = isEditing ? "PUT" : "POST";
    const url = isEditing ? `/products/${editingProductId}` : "/products";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        if (isEditing) {
            showMessage("Produkten har uppdaterats!", "success");
        } else {
            showMessage("Produkten har skapats!", "success");
        }

        resetForm();

        await getProducts();

    } catch (error) {
        console.error(error);
        showMessage(error.message, "danger");
    }
});

// Hämtar produkter när webbsidan öppnas
getProducts(); 