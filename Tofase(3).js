let productName = document.getElementById("productName");
let saveButton = document.getElementById("saveBtn");
let message = document.getElementById("message");
let productprice = document.getElementById("productPrice");
let productquantity = document.getElementById("productQuantity");
let productlist = document.getElementById("productList");

let products = [];
let editIndex = null;

// 1. استرجاع البيانات وعرضها فوراً عند تحميل الصفحة
let savedName = localStorage.getItem("products");
if (savedName !== null) {
    products = JSON.parse(savedName);
    displayProducts(); // إصلاح: عرض المنتجات المخزنة تلقائياً عند فتح الصفحة
}

function saveProduct() {
    localStorage.setItem("products", JSON.stringify(products));
}

function displayProducts() {
    productlist.innerHTML = "";
    products.forEach(function(product, index) {
        productlist.innerHTML += `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>Quantity: ${product.quantity}</p>
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="deleteProduct(${index})">Delete</button>
        </div>
        `;
    });
}

saveButton.addEventListener("click", function() {
    let nameValue = productName.value.trim();
    let priceValue = productprice.value;
    let quantityValue = productquantity.value;

    // التحقق من المدخلات
    if (nameValue === "" || priceValue === "" || quantityValue === "") {
        message.textContent = "Please fill in all fields!";
        return; // إصلاح: إيقاف الدالة هنا لمنع استمرار الكود بالحفظ والمسح
    }

    let product = {
        name: nameValue,
        price: priceValue,
        quantity: quantityValue
    };

    // إصلاح مشكلة الإضافة والتعديل:
    if (editIndex === null) {
        // حالة إضافة منتج جديد تماماً
        products.push(product);
        message.textContent = "Product added successfully!";
    } else {
        // حالة تعديل منتج موجود مسبقاً
        products[editIndex] = product;
        editIndex = null; // إعادة تعيين مؤشر التعديل
        saveButton.textContent = "Save Product"; // إرجاع نص الزر لحالته الأصلية
        message.textContent = "Product updated successfully!";
    }

    // حفظ وتحديث الشاشة وتفريغ الحقول (يتم فقط في حال نجاح العملية)
    saveProduct();
    displayProducts();
    
    productName.value = "";
    productprice.value = "";
    productquantity.value = "";
});

function editProduct(index) {
    productName.value = products[index].name;
    productprice.value = products[index].price;
    productquantity.value = products[index].quantity;
    editIndex = index;
    saveButton.textContent = "Update Product";
    message.textContent = "Editing product...";
}

function deleteProduct(index) {
    // تأكيد الحذف من المستخدم لضمان تجربة أفضل
    if (confirm("Are you sure you want to delete this product?")) {
        products.splice(index, 1);
        
        // إذا كان المستخدم يعدل هذا المنتج وقام بحذفه فجأة، نلغي وضع التعديل
        if (editIndex === index) {
            editIndex = null;
            saveButton.textContent = "Save Product";
        }

        saveProduct();
        displayProducts();
        message.textContent = "Product deleted successfully!";
    }
}