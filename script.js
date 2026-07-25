// ========================================
// MFC PREMIUM WEBSITE JAVASCRIPT
// ========================================


// ========================================
// CART
// ========================================

let cart = [];


// ADD PRODUCT

function addToCart(name, price) {

    const existingProduct =
        cart.find(
            product =>
                product.name === name
        );


    if (existingProduct) {

        existingProduct.quantity++;

    }

    else {

        cart.push({

            name: name,

            price: price,

            quantity: 1

        });

    }


    updateCart();


    // Open cart

    document
        .getElementById("cart")
        .classList
        .add("active");


    document
        .getElementById("cart-overlay")
        .classList
        .add("active");

}


// ========================================
// UPDATE CART
// ========================================

function updateCart() {

    const cartItems =
        document.getElementById(
            "cart-items"
        );


    const cartCount =
        document.getElementById(
            "cart-count"
        );


    const cartTotal =
        document.getElementById(
            "cart-total"
        );


    cartItems.innerHTML = "";


    let total = 0;

    let itemCount = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div>
                    🛒
                </div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add something delicious!
                </p>

            </div>

        `;

    }


    cart.forEach(
        (product, index) => {


            total +=
                product.price *
                product.quantity;


            itemCount +=
                product.quantity;


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "cart-item";


            item.innerHTML = `

                <div>

                    <h4>
                        ${product.name}
                    </h4>

                    <p>

                        £${product.price.toFixed(2)}

                        ×

                        ${product.quantity}

                    </p>

                </div>


                <button
                    onclick="
                    removeFromCart(${index})
                    ">

                    🗑

                </button>

            `;


            cartItems.appendChild(
                item
            );

        }
    );


    cartCount.textContent =
        itemCount;


    cartTotal.textContent =
        "£" +
        total.toFixed(2);

}


// ========================================
// REMOVE FROM CART
// ========================================

function removeFromCart(index) {

    cart.splice(
        index,
        1
    );


    updateCart();

}


// ========================================
// OPEN / CLOSE CART
// ========================================

function toggleCart() {

    document
        .getElementById("cart")
        .classList
        .toggle("active");


    document
        .getElementById(
            "cart-overlay"
        )
        .classList
        .toggle("active");

}


// ========================================
// SCROLL TO MENU
// ========================================

function scrollToMenu() {

    document
        .getElementById("menu")
        .scrollIntoView({

            behavior:
                "smooth"

        });

}


// ========================================
// MOBILE MENU
// ========================================

function toggleMenu() {

    document
        .getElementById("navbar")
        .classList
        .toggle("active");

}


// ========================================
// CHECKOUT
// ========================================

function checkout() {


    if (cart.length === 0) {

        alert(
            "Your cart is empty! Please add some delicious MFC food first."
        );

        return;

    }


    alert(

        "🎉 Thank you for ordering from MFC!\n\n" +

        "Your order has been received " +

        "and is being prepared."

    );


    cart = [];


    updateCart();


    document
        .getElementById("cart")
        .classList
        .remove("active");


    document
        .getElementById(
            "cart-overlay"
        )
        .classList
        .remove("active");

}


// ========================================
// NEWSLETTER
// ========================================

function subscribe(event) {

    event.preventDefault();


    alert(

        "🎉 You're subscribed!\n\n" +

        "You'll now receive the latest " +

        "MFC deals and offers."

    );


    event.target.reset();

}


// ========================================
// CLOSE MOBILE NAV
// ========================================

document
    .querySelectorAll(
        "nav a"
    )
    .forEach(
        link => {

            link.addEventListener(
                "click",
                () => {

                    document
                        .getElementById(
                            "navbar"
                        )
                        .classList
                        .remove(
                            "active"
                        );

                }
            );

        }
    );


// ========================================
// INITIALIZE
// ========================================

updateCart();