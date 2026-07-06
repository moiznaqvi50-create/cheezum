/* ==========================================================
   CHEEZUM WEBSITE
   HEADER JAVASCRIPT
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       SELECT ELEMENTS
    ========================================== */

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    const navLinks = document.querySelectorAll(".nav-link");

    const searchBtn = document.querySelector(".search-btn");

    const cartCounter = document.querySelector(".cart-count");


    /* ==========================================
       STICKY HEADER
    ========================================== */

    function handleHeader() {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    handleHeader();

    window.addEventListener("scroll", handleHeader);



    /* ==========================================
       MOBILE MENU
    ========================================== */

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");

        navMenu.classList.toggle("active");

    });



    /* ==========================================
       CLOSE MENU AFTER CLICK
    ========================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            menuToggle.classList.remove("active");

            navMenu.classList.remove("active");

        });

    });



    /* ==========================================
       ACTIVE LINK ON CLICK
    ========================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => item.classList.remove("active"));

            this.classList.add("active");

        });

    });



    /* ==========================================
       ACTIVE LINK WHILE SCROLLING
    ========================================== */

    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });



    /* ==========================================
       SEARCH BUTTON
    ========================================== */

    searchBtn.addEventListener("click", () => {

        alert("Search feature coming soon!");

    });



    /* ==========================================
       CART COUNTER
    ========================================== */

    let cartItems = 0;

    function updateCartCounter(value) {

        cartItems += value;

        if (cartItems < 0) {

            cartItems = 0;

        }

        cartCounter.textContent = cartItems;

    }

    // Example
    // updateCartCounter(1);



    /* ==========================================
       CLOSE MENU IF USER RESIZES WINDOW
    ========================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 992) {

            navMenu.classList.remove("active");

            menuToggle.classList.remove("active");

        }

    });



    /* ==========================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ========================================== */

    document.addEventListener("click", (e) => {

        const clickedInsideNav = navMenu.contains(e.target);

        const clickedToggle = menuToggle.contains(e.target);

        if (!clickedInsideNav &&
            !clickedToggle &&
            navMenu.classList.contains("active")) {

            navMenu.classList.remove("active");

            menuToggle.classList.remove("active");

        }

    });



    /* ==========================================
       SMOOTH SCROLL
    ========================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const targetID = this.getAttribute("href");

            if (!targetID.startsWith("#")) return;

            const target = document.querySelector(targetID);

            if (!target) return;

            e.preventDefault();

            const headerHeight = header.offsetHeight;

            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        });

    });

});
/* ==========================================================
            CHEEZUM MENU DATA
========================================================== */

const menuItems = [

    // ================= DEALS =================

    {
        category: "deals",
        name: "Deal No. 1",
        image: "img/deal1.png",
        price: "Rs. 1,699",
        rating: "⭐⭐⭐⭐⭐",
        description: "1 Small Pizza • 6 Wings • Fried Wrap • 500ml Drink"
    },

    {
        category: "deals",
        name: "Deal No. 2",
        image: "img/deal2.png",
        price: "Rs. 2,999",
        rating: "⭐⭐⭐⭐⭐",
        description: "Medium Pizza • 2 Burgers • Loaded Fries • 1.5L Drink"
    },

    {
        category: "deals",
        name: "Family Deal",
        image: "img/family-deal.png",
        price: "Rs. 13,449",
        rating: "⭐⭐⭐⭐⭐",
        description: "Perfect for 12 people"
    },

    // ================= PIZZA =================

    {
        category: "pizza",
        name: "Cheezum Special Pizza",
        image: "img/pizza.png",
        price: "From Rs. 1,099",
        rating: "⭐⭐⭐⭐⭐",
        description: "Loaded with cheese & premium chicken."
    },

    {
        category: "pizza",
        name: "Chicken Tikka Pizza",
        image: "img/pizza.png",
        price: "From Rs. 499",
        rating: "⭐⭐⭐⭐⭐",
        description: "Classic chicken tikka flavor."
    },

    // ================= BURGER =================

    {
        category: "burger",
        name: "Chicken Mushroom Burger",
        image: "img/burger.png",
        price: "Rs. 599",
        rating: "⭐⭐⭐⭐⭐",
        description: "Juicy chicken with mushrooms & cheese."
    },

    {
        category: "burger",
        name: "Zinger Burger",
        image: "img/burger.png",
        price: "Rs. 399",
        rating: "⭐⭐⭐⭐⭐",
        description: "Crispy zinger with fresh lettuce."
    },

    // ================= WRAPS =================

    {
        category: "wrap",
        name: "Special Fried Wrap",
        image: "img/wrap.png",
        price: "Rs. 599",
        rating: "⭐⭐⭐⭐⭐",
        description: "Golden crispy chicken wrap."
    },

    // ================= STARTERS =================

    {
        category: "starter",
        name: "Cheesy Loaded Fries",
        image: "img/fries.png",
        price: "Rs. 599",
        rating: "⭐⭐⭐⭐⭐",
        description: "Loaded with cheese and sauces."
    },

    {
        category: "starter",
        name: "Crunchy Wings",
        image: "img/wings.png",
        price: "Rs. 399",
        rating: "⭐⭐⭐⭐⭐",
        description: "6 Pieces crispy chicken wings."
    },

    // ================= DRINKS =================

    {
        category: "drink",
        name: "Oreo Shake",
        image: "img/drinkpng.",
        price: "Rs. 199",
        rating: "⭐⭐⭐⭐⭐",
        description: "Creamy Oreo milkshake."
    },

    {
        category: "drink",
        name: "Lemonade",
        image: "img/drink.png",
        price: "Rs. 149",
        rating: "⭐⭐⭐⭐⭐",
        description: "Fresh homemade lemonade."
    },

    // ================= DESSERT =================

    {
        category: "dessert",
        name: "Three Milk Cake",
        image: "img/dessert.png",
        price: "Rs. 299",
        rating: "⭐⭐⭐⭐⭐",
        description: "Soft & delicious milk cake."
    }

];


/* ==========================================================
            DISPLAY MENU
========================================================== */

const menuGrid = document.getElementById("menuGrid");

function displayMenu(items){

    menuGrid.innerHTML = "";

    items.forEach(item=>{

        menuGrid.innerHTML += `

        <div class="menu-card">

            <div class="menu-image">

                <img src="${item.image}" alt="${item.name}">

                <span class="menu-badge">${item.category}</span>

                <div class="favorite-btn">

                    <i class="fa-regular fa-heart"></i>

                </div>

            </div>

            <div class="menu-content">

                <div class="menu-rating">

                    ${item.rating}

                </div>

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <div class="menu-bottom">

                    <span class="menu-price">

                        ${item.price}

                    </span>

                    <button class="add-cart">

                        <i class="fa-solid fa-cart-plus"></i>

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

displayMenu(menuItems);


/* ==========================================================
            FILTER BUTTONS
========================================================== */

const filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach(button=>{

    button.addEventListener("click",()=>{

        document.querySelector(".filter-btn.active").classList.remove("active");

        button.classList.add("active");

        const category = button.dataset.filter;

        if(category==="all"){

            displayMenu(menuItems);

        }

        else{

            const filtered = menuItems.filter(item=>item.category===category);

            displayMenu(filtered);

        }

    });

});


/* ==========================================================
            ADD TO CART ANIMATION
========================================================== */

document.addEventListener("click",(e)=>{

    if(e.target.closest(".add-cart")){

        const btn = e.target.closest(".add-cart");

        btn.innerHTML = '<i class="fa-solid fa-check"></i>';

        btn.style.background = "#28a745";

        setTimeout(()=>{

            btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';

            btn.style.background = "";

        },1200);

    }

});