
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // ADMIN LOGIN MODAL
    // ==========================================

    const loginBtn = document.getElementById("adminLoginBtn");
    const modal = document.getElementById("adminLoginModal");
    const closeBtn = document.getElementById("closeAdminModal");
    const pinInput = document.getElementById("adminPin");

    if (loginBtn && modal && closeBtn && pinInput) {

        loginBtn.addEventListener("click", function () {

            modal.hidden = false;
            pinInput.value = "";
            pinInput.focus();

        });

        closeBtn.addEventListener("click", function () {

            modal.hidden = true;

        });

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                modal.hidden = true;
            }

        });

    }


    // ==========================================
    // PROFILE BUTTON
    // ==========================================

    const profileBtn = document.getElementById("profileBtn");

    if (profileBtn) {

        profileBtn.addEventListener("click", function () {

            window.location.href = "sin.html";

        });

    }


    // ==========================================
    // LANGUAGE SWITCHER
    // ==========================================

    const languageBtn = document.getElementById("languageBtn");

    let currentLanguage = "ne";

    function changeLanguage(language) {

        currentLanguage = language;

        document.querySelectorAll("[data-en][data-ne]").forEach(function (element) {

            const translation = element.getAttribute(
                language === "en" ? "data-en" : "data-ne"
            );

            element.textContent = translation;

        });


        // Update language button

        if (languageBtn) {

            languageBtn.textContent =
                language === "en" ? "नेपाली" : "English";

        }


        // Update input placeholders

        const placeholders = {

            issueTitle: {
                en: "Enter issue title",
                ne: "समस्याको शीर्षक लेख्नुहोस्"
            },

            issueLocation: {
                en: "Enter the location",
                ne: "स्थान लेख्नुहोस्"
            },

            issueDescription: {
                en: "Describe the problem",
                ne: "समस्याको विवरण लेख्नुहोस्"
            },

            searchIssues: {
                en: "Search issues...",
                ne: "समस्याहरू खोज्नुहोस्..."
            }

        };


        Object.keys(placeholders).forEach(function (id) {

            const element = document.getElementById(id);

            if (element) {

                element.placeholder = placeholders[id][language];

            }

        });


        document.documentElement.lang = language;

    }


    // Language button click

    if (languageBtn) {

        languageBtn.addEventListener("click", function () {

            changeLanguage(
                currentLanguage === "ne" ? "en" : "ne"
            );

        });

    }


    // ==========================================
    // INITIAL SETTINGS
    // ==========================================

    document.documentElement.lang = "en";

});
