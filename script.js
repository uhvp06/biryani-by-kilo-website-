
/* MOBILE NAVIGATION */

function toggleMenu() {
    var nav = document.getElementById("navLinks");
    nav.classList.toggle("show");
}

/* MENU CATEGORY FILTER */

function filterMenu(category, button) {
    var items = document.getElementsByClassName("menu-item");
    var buttons = document.getElementsByClassName("filter-btn");

    for (var i = 0; i < items.length; i++) {
        if (category === "all") {
            items[i].classList.remove("hide");
        } else {
            var itemCategory = items[i].getAttribute("data-category");

            if (itemCategory.includes(category)) {
                items[i].classList.remove("hide");
            } else {
                items[i].classList.add("hide");
            }
        }
    }

    for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove("active");
    }

    button.classList.add("active");
}

/* CONTACT FORM */

var enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var name = document.getElementById("name").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var message = document.getElementById("message").value.trim();
        var formMessage = document.getElementById("formMessage");

        if (name !== "" && phone !== "" && message !== "") {
            formMessage.textContent =
                "Thank you, " + name + "! Your enquiry has been recorded for this demo.";

            enquiryForm.reset();
        } else {
            formMessage.textContent = "Please fill in all the fields.";
        }
    });
}
/* CUSTOMER REVIEW SCROLL */

function scrollReviews(direction) {
    var container = document.getElementById("reviewsContainer");

    container.scrollBy({
        left: direction * 325,
        behavior: "smooth"
    });
}

