// ===============================
// Mobile Menu
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// ===============================
// Dark Mode
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }

});

// ===============================
// Search Blogs
// ===============================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const blogCards = document.querySelectorAll(".blog-card");

function searchBlogs() {

    const value = searchInput.value.toLowerCase();

    blogCards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

searchBtn.addEventListener("click", searchBlogs);

searchInput.addEventListener("keyup", searchBlogs);

// ===============================
// Category Buttons
// ===============================

const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.innerText.toLowerCase();

        blogCards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (
                category === "all" ||
                text.includes(category)
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

// ===============================
// Like Button
// ===============================

const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("liked");

        const icon = button.querySelector("i");

        if (button.classList.contains("liked")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

            button.style.background = "#ef4444";
            button.style.color = "#fff";

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

            button.style.background = "";
            button.style.color = "";

        }

    });

});

// ===============================
// Read More Popup
// ===============================

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const readButtons = document.querySelectorAll(".read-btn");

readButtons.forEach(button => {

    button.addEventListener("click", () => {

        popup.style.display = "flex";

    });

});

closePopup.addEventListener("click", () => {

    popup.style.display = "none";

});

window.addEventListener("click", (event) => {

    if (event.target === popup) {

        popup.style.display = "none";

    }

});

// ===============================
// Contact Form
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Thank you! Your message has been sent successfully.");

    contactForm.reset();

});

// ===============================
// Scroll To Top
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ===============================
// Close Mobile Menu After Click
// ===============================

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});

// ===============================
// Welcome Message
// ===============================

window.addEventListener("load", () => {

    console.log("Full Stack Blog Loaded Successfully!");

});