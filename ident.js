/* =====================================================
   ident.js
   JAVASCRIPT SAMO ZA ident.html
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
       KONTAKT MODAL
    ================================================= */

    const contactButton =
        document.getElementById("identContactButton");

    const contactModal =
        document.getElementById("identContactModal");

    const closeContact =
        document.getElementById("identCloseContact");

    const contactForm =
        document.getElementById("identContactForm");

    const clearContact =
        document.getElementById("identClearContact");

    const contactName =
        document.getElementById("identContactName");

    const contactEmail =
        document.getElementById("identContactEmail");

    const contactMessage =
        document.getElementById("identContactMessage");

    const messageCounter =
        document.getElementById("identMessageCounter");

    const contactStatus =
        document.getElementById("identContactStatus");


    /* =================================================
       OTVARANJE MODALA
    ================================================= */

    if (contactButton && contactModal) {

        contactButton.addEventListener("click", function () {

            contactModal.classList.add("ident-modal-open");

            contactModal.setAttribute(
                "aria-hidden",
                "false"
            );

            if (contactName) {
                setTimeout(function () {
                    contactName.focus();
                }, 100);
            }

        });

    }


    /* =================================================
       ZATVARANJE MODALA
    ================================================= */

    function closeModal() {

        if (!contactModal) return;

        contactModal.classList.remove(
            "ident-modal-open"
        );

        contactModal.setAttribute(
            "aria-hidden",
            "true"
        );

    }


    if (closeContact) {

        closeContact.addEventListener(
            "click",
            closeModal
        );

    }


    /* =================================================
       KLIK IZVAN MODALA
    ================================================= */

    if (contactModal) {

        contactModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === contactModal
                ) {
                    closeModal();
                }

            }
        );

    }


    /* =================================================
       ESC
    ================================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                contactModal &&
                contactModal.classList.contains(
                    "ident-modal-open"
                )
            ) {

                closeModal();

            }

        }
    );


    /* =================================================
       BROJAČ PORUKE
    ================================================= */

    function updateMessageCounter() {

        if (
            !contactMessage ||
            !messageCounter
        ) {
            return;
        }

        messageCounter.textContent =
            contactMessage.value.length;

    }


    if (contactMessage) {

        contactMessage.addEventListener(
            "input",
            updateMessageCounter
        );

        updateMessageCounter();

    }


    /* =================================================
       OBRIŠI
    ================================================= */

    if (clearContact) {

        clearContact.addEventListener(
            "click",
            function () {

                if (contactForm) {
                    contactForm.reset();
                }

                if (contactStatus) {
                    contactStatus.textContent = "";
                }

                updateMessageCounter();

            }
        );

    }


    /* =================================================
       SLANJE KONTAKT FORME
       ISTI BACKEND /api/contact
    ================================================= */

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                const name =
                    contactName
                        ? contactName.value.trim()
                        : "";

                const email =
                    contactEmail
                        ? contactEmail.value.trim()
                        : "";

                const message =
                    contactMessage
                        ? contactMessage.value.trim()
                        : "";


                /* -----------------------------------------
                   VALIDACIJA
                ----------------------------------------- */

                if (
                    !name ||
                    !email ||
                    !message
                ) {

                    if (contactStatus) {
                        contactStatus.textContent =
                            "Molimo ispunite sva polja.";
                    }

                    return;
                }


                const emailRegex =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (!emailRegex.test(email)) {

                    if (contactStatus) {
                        contactStatus.textContent =
                            "Unesite ispravnu e-mail adresu.";
                    }

                    return;
                }


                if (message.length > 500) {

                    if (contactStatus) {
                        contactStatus.textContent =
                            "Poruka može sadržavati najviše 500 znakova.";
                    }

                    return;
                }


                if (contactStatus) {

                    contactStatus.textContent =
                        "Slanje poruke...";

                }


                try {

                    const response =
                        await fetch(
                            "/api/contact",
                            {
                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body: JSON.stringify({
                                    name: name,
                                    email: email,
                                    message: message,
                                    to: "marijana.slave@gmail.com"
                                })
                            }
                        );


                    const data =
                        await response.json();


                    if (!response.ok) {

                        throw new Error(
                            data.message ||
                            "Došlo je do greške."
                        );

                    }


                    if (contactStatus) {

                        contactStatus.textContent =
                            data.message ||
                            "Poruka je uspješno poslana.";

                    }


                    contactForm.reset();

                    updateMessageCounter();


                    setTimeout(
                        function () {
                            closeModal();
                        },
                        1800
                    );


                } catch (error) {

                    console.error(
                        "Greška pri slanju poruke:",
                        error
                    );


                    if (contactStatus) {

                        contactStatus.textContent =
                            error.message ||
                            "Došlo je do greške pri slanju poruke.";

                    }

                }

            }
        );

    }


    /* =================================================
       POVRATAK NA VRH
    ================================================= */

    const topButton =
        document.querySelector(
            ".ident-top-button"
        );


    if (topButton) {

        topButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }

});