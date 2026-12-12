
/* =====================================
   OUTFIT ERA - COMBINED JAVASCRIPT
   Applies to all 16 HTML pages
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. MOBILE NAVIGATION MENU
    // =================================

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

    }


    // =================================
    // 2. FORM MESSAGE FUNCTION
    // =================================

    function showMessage(form, message, type = "success") {

        let output = form.querySelector(".form-message");

        if (!output) {

            output = document.createElement("p");

            output.className = "form-message";

            output.setAttribute("role", "status");

            form.appendChild(output);

        }

        output.textContent = message;

        output.style.color =
            type === "error" ? "#a33b3b" : "#39704e";

    }


    // =================================
    // 3. ORDER FORM
    // =================================

    const orderForm = document.getElementById("orderForm");

    if (orderForm) {

        orderForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!orderForm.reportValidity()) {
                return;
            }

            showMessage(
                orderForm,
                "Thank you! Your clothing request has been validated. This is a demo; no order was sent."
            );

            orderForm.reset();

        });

    }


    // =================================
    // 4. CONTACT FORM
    // =================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            showMessage(
                contactForm,
                "Thank you for contacting Outfit Era! This is a demo; your message was not sent."
            );

            contactForm.reset();

        });

    }


    // =================================
    // 5. LOGIN FORM
    // =================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!loginForm.reportValidity()) {
                return;
            }

            showMessage(
                loginForm,
                "Login form validated successfully. Real account authentication is not connected."
            );

        });

    }


    // =================================
    // 6. SIGNUP FORM
    // =================================

    const signupForm = document.getElementById("signupForm");

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!signupForm.reportValidity()) {
                return;
            }

            const password =
                signupForm.elements.password.value;

            const confirmPassword =
                signupForm.elements.confirmPassword.value;

            // CHECK PASSWORD LENGTH

            if (password.length < 6) {

                showMessage(
                    signupForm,
                    "Password must contain at least 6 characters.",
                    "error"
                );

                return;

            }

            // CHECK PASSWORD MATCH

            if (password !== confirmPassword) {

                showMessage(
                    signupForm,
                    "Passwords do not match. Please try again.",
                    "error"
                );

                return;

            }

            showMessage(
                signupForm,
                "Signup form validated successfully! No account or password was saved."
            );

            signupForm.reset();

        });

    }


    // =================================
    // 7. PASSWORD SHOW / HIDE
    // =================================

    document.querySelectorAll("[data-toggle]").forEach(function (button) {

        button.addEventListener("click", function () {

            const field = document.getElementById(
                button.dataset.toggle
            );

            if (!field) {
                return;
            }

            const showPassword = field.type === "password";

            field.type = showPassword ? "text" : "password";

            button.textContent = showPassword ? "Hide" : "Show";

        });

    });


    // =================================
    // 8. CURRENT YEAR IN FOOTER
    // =================================

    document.querySelectorAll(".copyright").forEach(function (footer) {

        footer.textContent =
            "© " + new Date().getFullYear() + " Outfit Era";

    });


    console.log("Outfit Era Website JavaScript Loaded Successfully!");

});
