
// =============================
// VIGIL Shopping Cart
// =============================

// Product Price
const ORIGINAL_PRICE = 449;
const DISCOUNT_RATE = 0.30;
const DRIVER_CODE = "TRUCK30";

let cart = JSON.parse(localStorage.getItem("vigilCart")) || [];

let freeShippingUsed =
    localStorage.getItem("vigilFreeShippingUsed") === "true";

let driverDiscountApplied =
    localStorage.getItem("vigilDriverDiscountApplied") === "true";

// Product Information
const product = {
    id: "wakeup-clip",
    name: "WakeUp Clip",
    originalPrice: ORIGINAL_PRICE,
    price: ORIGINAL_PRICE,
    image: "assets/wakeup-clip.png"
};

// Update old saved products
cart.forEach(item => {
    item.originalPrice = ORIGINAL_PRICE;
    item.price = ORIGINAL_PRICE;
});

// Get current product price
function getProductPrice() {
    if (driverDiscountApplied) {
        return ORIGINAL_PRICE * (1 - DISCOUNT_RATE);
    }

    return ORIGINAL_PRICE;
}

// Save Cart
function saveCart() {
    localStorage.setItem("vigilCart", JSON.stringify(cart));
    updateCartCount();
}

// Update Cart Count
function updateCartCount() {
    const count = document.getElementById("cart-count");

    if (count) {
        count.textContent = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );
    }
}

// =============================
// Add Product To Cart
// =============================

const addButton = document.getElementById("add-to-cart");

if (addButton) {
    addButton.addEventListener("click", function() {

        const existing = cart.find(
            item => item.id === product.id
        );

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        saveCart();

        alert("تمت إضافة WakeUp Clip إلى السلة بنجاح!");
    });
}

// =============================
// Driver Discount Code
// =============================

const applyCodeButton =
    document.getElementById("apply-driver-code");

if (applyCodeButton) {

    applyCodeButton.addEventListener("click", function() {

        const codeInput =
            document.getElementById("driver-code");

        const message =
            document.getElementById("driver-code-message");

        const enteredCode = codeInput.value.trim().toUpperCase();

        if (enteredCode === DRIVER_CODE) {

            driverDiscountApplied = true;

            localStorage.setItem(
                "vigilDriverDiscountApplied",
                "true"
            );

            message.textContent =
                "تم تفعيل خصم سائقي النقل الثقيل بنجاح! 🎉";

            message.style.color = "#159447";

        } else {

            driverDiscountApplied = false;

            localStorage.removeItem(
                "vigilDriverDiscountApplied"
            );

            message.textContent =
                "كود الخصم غير صحيح. يرجى المحاولة مرة أخرى.";

            message.style.color = "#dc3545";
        }

        displayCart();
    });
}

// =============================
// Display Cart
// =============================

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    const quantityElement =
        document.getElementById("cart-quantity");

    const subtotalElement =
        document.getElementById("subtotal");

    const discountElement =
        document.getElementById("discount");

    const shippingElement =
        document.getElementById("shipping-cost");

    const totalElement =
        document.getElementById("total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>سلة المشتريات فارغة</h3>
                <p>لم تقم بإضافة أي منتجات حتى الآن.</p>
                <a href="index.html#product">
                    اكتشف WakeUp Clip
                </a>
            </div>
        `;

        quantityElement.textContent = "0";
        subtotalElement.textContent = "0 جنيه";
        discountElement.textContent = "0 جنيه";
        shippingElement.textContent = "0 جنيه";
        totalElement.textContent = "0 جنيه";

        return;
    }

    let totalQuantity = 0;
    let originalTotal = 0;
    let discountedTotal = 0;

    cart.forEach((item, index) => {

        totalQuantity += item.quantity;

        const itemOriginalPrice = ORIGINAL_PRICE;
        const itemPrice = getProductPrice();

        originalTotal += itemOriginalPrice * item.quantity;
        discountedTotal += itemPrice * item.quantity;

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                ${
                    driverDiscountApplied
                    ? `<p class="old-price">
                        ${ORIGINAL_PRICE} جنيه
                       </p>`
                    : ""
                }

                <p class="new-price">
                    ${itemPrice.toFixed(2)} جنيه
                </p>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                </div>

            </div>

            <button class="remove-btn"
                onclick="removeItem(${index})">
                حذف
            </button>
        `;

        cartItems.appendChild(itemElement);
    });

    const discount = originalTotal - discountedTotal;

    quantityElement.textContent = totalQuantity;

    subtotalElement.textContent =
        originalTotal.toFixed(2) + " جنيه";

    discountElement.textContent =
        "-" + discount.toFixed(2) + " جنيه";

    shippingElement.textContent =
        freeShippingUsed
            ? "يحدد عند تأكيد الطلب"
            : "مجاني 🎉";

    totalElement.textContent =
        freeShippingUsed
            ? discountedTotal.toFixed(2) + " جنيه + الشحن"
            : discountedTotal.toFixed(2) + " جنيه";
}

// =============================
// Change Quantity
// =============================

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

// =============================
// Remove Item
// =============================

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
    displayCart();
}

// =============================
// Confirm Demo Order
// =============================

const confirmButton =
    document.getElementById("confirm-order");

if (confirmButton) {

    confirmButton.addEventListener("click", function() {

        if (cart.length === 0) {
            alert("سلة المشتريات فارغة!");
            return;
        }

        let orderMessage =
            "تم تأكيد طلبك التجريبي بنجاح!";

        if (driverDiscountApplied) {
            orderMessage +=
                "\nتم تطبيق خصم سائقي النقل الثقيل 30%.";
        }

        if (!freeShippingUsed) {

            localStorage.setItem(
                "vigilFreeShippingUsed",
                "true"
            );

            freeShippingUsed = true;

            orderMessage +=
                "\nلقد حصلت على الشحن المجاني في أول طلب 🎉";
        }

        alert(orderMessage);

        cart = [];

        driverDiscountApplied = false;

        localStorage.removeItem(
            "vigilDriverDiscountApplied"
        );

        saveCart();
        displayCart();

        const codeInput =
            document.getElementById("driver-code");

        const message =
            document.getElementById("driver-code-message");

        if (codeInput) codeInput.value = "";
        if (message) message.textContent = "";
    });
}

// =============================
// Contact Form
// =============================

const contactForm =
    document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formMessage =
            document.getElementById("form-message");

        formMessage.textContent =
            "تم استلام بيانات النموذج تجريبيًا. لم يتم إرسال الرسالة فعليًا.";

        formMessage.style.color = "#087db5";

        contactForm.reset();
    });
}

// =============================
// Run Functions
// =============================

updateCartCount();
displayCart();
