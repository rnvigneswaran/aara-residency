document.addEventListener("DOMContentLoaded", function () {

    /* ================= NAVIGATION SCROLL ================= */

    document.querySelectorAll(".nav-section").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });

        // 🔥 ADD THIS BELOW
        const navbarCollapse = document.querySelector(".navbar-collapse");
        if (navbarCollapse.classList.contains("show")) {
            new bootstrap.Collapse(navbarCollapse).hide();
        }
    });
    });

    /* ================= BOOKING OVERLAY ================= */

    const overlay = document.getElementById("bookingOverlay");
    const bookingForm = document.getElementById("bookingForm");
    const paymentSection = document.getElementById("paymentSection");
    const successSection = document.getElementById("successSection");
    const roomsContent = document.getElementById("roomsContent");

    document.getElementById("openBooking")?.addEventListener("click", () => {
        overlay.classList.remove("d-none");
        document.body.style.overflow = "hidden";
    });

    document.getElementById("closeBooking")?.addEventListener("click", resetBookingUI);

    document.querySelectorAll(".book-room-btn").forEach(btn => {
        btn.addEventListener("click", function () {

            const selectedRoom = this.getAttribute("data-room");

            roomsContent?.classList.add("rooms-blur");

            overlay.classList.remove("d-none");
            document.body.style.overflow = "hidden";

            document.getElementById("roomCategory").value = selectedRoom;

        });
    });

    bookingForm?.addEventListener("submit", function (e) {

        e.preventDefault();

        const checkin = new Date(document.getElementById("checkin").value);
        const checkout = new Date(document.getElementById("checkout").value);

        if (checkout <= checkin) {
            alert("Check-Out must be after Check-In.");
            return;
        }

        bookingForm.classList.add("d-none");
        paymentSection.classList.remove("d-none");

    });

    document.getElementById("payGpay")?.addEventListener("click", sendBooking);
    document.getElementById("payPhonepe")?.addEventListener("click", sendBooking);

    function sendBooking() {

        const bookingData = {
            fullname: document.getElementById("fullname").value,
            email: document.getElementById("email").value,
            room: document.getElementById("roomCategory").value,
            checkin: document.getElementById("checkin").value,
            checkout: document.getElementById("checkout").value
        };

        fetch("/send-booking-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookingData)
        })
        .then(res => res.json())
        .then(data => {

            if (data.success) {

                paymentSection.classList.add("d-none");
                successSection.classList.remove("d-none");

                setTimeout(resetBookingUI, 3000);

            } else {

                alert("Booking failed.");

            }

        })
        .catch(() => alert("Server error."));

    }

    /* ================= FAQ SECTION ================= */

    document.querySelectorAll("[data-faq]").forEach(card => {

    card.addEventListener("click", function () {

        const currentAnswer = this.querySelector(".faq-answer");

        // 🔥 Close all other answers
        document.querySelectorAll(".faq-answer").forEach(ans => {
            if (ans !== currentAnswer) {
                ans.classList.add("d-none");
            }
        });

        // 🔥 Toggle current answer
        currentAnswer.classList.toggle("d-none");

    });

    });

    const faqContent = document.getElementById("faqContent");
    const questionFormCard = document.getElementById("questionFormCard");
    const questionSuccessCard = document.getElementById("questionSuccessCard");
    const questionForm = document.getElementById("questionForm");

    document.getElementById("openQuestionForm")?.addEventListener("click", () => {

        faqContent?.classList.add("faq-blur");
        questionFormCard?.classList.remove("d-none");

    });

    document.getElementById("cancelQuestionForm")?.addEventListener("click", () => {

        questionFormCard?.classList.add("d-none");
        faqContent?.classList.remove("faq-blur");

    });

    questionForm?.addEventListener("submit", function (e) {

        e.preventDefault();

        const questionData = {
            name: document.getElementById("qName").value,
            phone: document.getElementById("qPhone").value,
            email: document.getElementById("qEmail").value,
            message: document.getElementById("qMessage").value
        };

        fetch("/send-question-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(questionData)
        })
        .then(res => res.json())
        .then(data => {

            if (data.success) {

                questionFormCard.classList.add("d-none");
                questionSuccessCard.classList.remove("d-none");

                questionForm.reset();

                setTimeout(() => {

                    questionSuccessCard.classList.add("d-none");
                    faqContent.classList.remove("faq-blur");

                }, 2500);

            } else {

                alert("Failed to send question.");

            }

        })
        .catch(() => alert("Server error."));

    });

    /* ================= SIGNUP ================= */

    const signupOverlay = document.getElementById("signupOverlay");
    const signupForm = document.getElementById("signupForm");
    const signupSuccessCard = document.getElementById("signupSuccessCard");

    document.getElementById("openSignup")?.addEventListener("click", () => {

        signupOverlay.classList.remove("d-none");
        document.body.style.overflow = "hidden";

    });

    document.getElementById("closeSignup")?.addEventListener("click", () => {

        signupOverlay.classList.add("d-none");
        document.body.style.overflow = "auto";

    });

    signupForm?.addEventListener("submit", function (e) {

        e.preventDefault();

        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("signupConfirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match.");
            return;

        }

        const userData = {
            fullname: document.getElementById("signupName").value,
            phone: document.getElementById("signupPhone").value,
            email: document.getElementById("signupEmail").value,
            address: document.getElementById("signupAddress").value,
            password: password
        };

        fetch("/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        })
        .then(res => res.json())
        .then(data => {

            if (data.success) {

                signupSuccessCard.classList.remove("d-none");

                signupForm.reset();

                setTimeout(() => {

                    signupOverlay.classList.add("d-none");
                    signupSuccessCard.classList.add("d-none");

                    document.body.style.overflow = "auto";

                    document.getElementById("signinOverlay")?.classList.remove("d-none");

                }, 2500);

            } else {

                alert(data.message || "Signup failed.");

            }

        })
        .catch(() => alert("Server error."));

    });

    /* ================= SIGNIN ================= */

    const signinOverlay = document.getElementById("signinOverlay");
    const signinForm = document.getElementById("signinForm");

    document.getElementById("openSignin")?.addEventListener("click", () => {

        signinOverlay?.classList.remove("d-none");
        document.body.style.overflow = "hidden";

    });

    document.getElementById("closeSignin")?.addEventListener("click", () => {

        signinOverlay?.classList.add("d-none");
        document.body.style.overflow = "auto";

    });

    signinForm?.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("signinEmail").value;
        const password = document.getElementById("signinPassword").value;

        fetch("/signin", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })
        .then(res => res.json())
        .then(data => {

            if (!data.success) {

                alert("Invalid login credentials.");
                return;

            }

            if (data.role === "admin") {

                window.location.href = "admin-dashboard.html";

            } else {

                window.location.href = "customer-dashboard.html";

            }

        })
        .catch(() => alert("Server error."));

    });

    /* ================= PASSWORD TOGGLE ================= */

    document.querySelectorAll(".password-toggle").forEach(icon => {

        icon.addEventListener("click", function () {

            const targetId = this.getAttribute("data-target");
            const input = document.getElementById(targetId);

            if (input.type === "password") {

                input.type = "text";
                this.classList.replace("bi-eye-slash", "bi-eye");

            } else {

                input.type = "password";
                this.classList.replace("bi-eye", "bi-eye-slash");

            }

        });

    });

    /* ================= RESET BOOKING ================= */

    function resetBookingUI() {

        overlay.classList.add("d-none");
        document.body.style.overflow = "auto";

        bookingForm?.reset();
        bookingForm?.classList.remove("d-none");

        paymentSection?.classList.add("d-none");
        successSection?.classList.add("d-none");

        roomsContent?.classList.remove("rooms-blur");

    }

});