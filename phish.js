/* =====================================================
   phish.js

   JAVASCRIPT SAMO ZA phish.html

   Postojeći script.js se NE MIJENJA.
===================================================== */


document.addEventListener(
    "DOMContentLoaded",
    function () {



    /* =================================================
       KONTAKTNI PROZOR
       Isti backend kao index.html
    ================================================= */

    const contactButton =
        document.getElementById(
            "contactButton"
        );


    const contactModal =
        document.getElementById(
            "contactModal"
        );


    const closeContact =
        document.getElementById(
            "closeContact"
        );


    const contactForm =
        document.getElementById(
            "contactForm"
        );


    const clearContact =
        document.getElementById(
            "clearContact"
        );


    const contactName =
        document.getElementById(
            "contactName"
        );


    const contactEmail =
        document.getElementById(
            "contactEmail"
        );


    const contactMessage =
        document.getElementById(
            "contactMessage"
        );


    const messageCounter =
        document.getElementById(
            "messageCounter"
        );



    /* =================================================
       OTVORI KONTAKT
    ================================================= */

    function openContactModal() {

        if (!contactModal) {
            return;
        }


        contactModal.classList.add(
            "active"
        );


        contactModal.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.style.overflow =
            "hidden";


        if (contactName) {

            setTimeout(
                function () {

                    contactName.focus();

                },
                300
            );

        }

    }



    /* =================================================
       ZATVORI KONTAKT
    ================================================= */

    function closeContactModal() {

        if (!contactModal) {
            return;
        }


        contactModal.classList.remove(
            "active"
        );


        contactModal.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.style.overflow =
            "";

    }



    /* =================================================
       GUMB JAVI SE
    ================================================= */

    if (contactButton) {

        contactButton.addEventListener(
            "click",
            function () {

                openContactModal();

            }
        );

    }



    /* =================================================
       X
    ================================================= */

    if (closeContact) {

        closeContact.addEventListener(
            "click",
            function () {

                closeContactModal();

            }
        );

    }



    /* =================================================
       KLIK NA TAMNU POZADINU
    ================================================= */

    if (contactModal) {

        contactModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    contactModal
                ) {

                    closeContactModal();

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
                event.key ===
                "Escape"
            ) {

                closeContactModal();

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
            contactMessage.value.length +
            " / 500";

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

                if (contactMessage) {

                    contactMessage.value =
                        "";

                }


                updateMessageCounter();

            }
        );

    }



    /* =================================================
       SLANJE PORUKE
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



                /* IME */

                if (!name) {

                    alert(
                        "Molimo popunite polje Vaše Ime."
                    );


                    if (contactName) {

                        contactName.focus();

                    }


                    return;

                }



                /* E-MAIL */

                if (!email) {

                    alert(
                        "Molimo popunite polje Vaš e-mail."
                    );


                    if (contactEmail) {

                        contactEmail.focus();

                    }


                    return;

                }



                /* PROVJERA E-MAILA */

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (
                    !emailPattern.test(
                        email
                    )
                ) {

                    alert(
                        "Molimo unesite ispravnu e-mail adresu."
                    );


                    if (contactEmail) {

                        contactEmail.focus();

                    }


                    return;

                }



                /* PORUKA */

                if (!message) {

                    alert(
                        "Molimo popunite polje Vaša Poruka."
                    );


                    if (contactMessage) {

                        contactMessage.focus();

                    }


                    return;

                }



                /* 500 ZNAKOVA */

                if (
                    message.length >
                    500
                ) {

                    alert(
                        "Poruka može sadržavati najviše 500 znakova."
                    );


                    return;

                }



                const sendButton =
                    contactForm.querySelector(
                        ".send-button"
                    );



                if (sendButton) {

                    sendButton.disabled =
                        true;

                    sendButton.textContent =
                        "Šaljem...";

                }



                try {


                    const response =
                        await fetch(
                            "/api/contact",
                            {

                                method:
                                    "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify(
                                        {
                                            name:
                                                name,

                                            email:
                                                email,

                                            message:
                                                message,

                                            to:
                                                "marijana.slave@gmail.com"
                                        }
                                    )

                            }
                        );



                    const result =
                        await response.json();



                    if (
                        result.success
                    ) {


                        alert(
                            "Poruka je uspješno poslana."
                        );


                        contactForm.reset();


                        updateMessageCounter();


                        closeContactModal();


                    } else {


                        alert(
                            result.message ||
                            "Došlo je do greške pri slanju poruke."
                        );

                    }



                } catch (error) {


                    console.error(
                        "Greška pri slanju poruke:",
                        error
                    );


                    alert(
                        "Došlo je do greške pri slanju poruke."
                    );


                } finally {


                    if (sendButton) {

                        sendButton.disabled =
                            false;

                        sendButton.textContent =
                            "Pošalji";

                    }

                }

            }
        );

    }



    /* =================================================
       RSO ANIMACIJA
       
       SAMO phish.html

       20 PX SVAKU SEKUNDU
       IDE DO KRAJA EKRANA
       ONDA SE VRAĆA NATRAG
    ================================================= */

    const rsoAnimation =
        document.getElementById(
            "phishRsoAnimation"
        );


    if (rsoAnimation) {


        let position = 0;

        let direction = 1;



        function moveRsoAnimation() {


            const screenWidth =
                window.innerWidth;


            const elementWidth =
                rsoAnimation.offsetWidth;


            const maxPosition =
                Math.max(
                    0,
                    screenWidth -
                    elementWidth
                );


            position +=
                20 * direction;



            if (
                position >=
                maxPosition
            ) {

                position =
                    maxPosition;

                direction =
                    -1;

            }


            else if (
                position <= 0
            ) {

                position =
                    0;

                direction =
                    1;

            }



            rsoAnimation.style.transform =
                "translateX(" +
                position +
                "px)";

        }



        setInterval(
            moveRsoAnimation,
            1000
        );

    }



    /* =================================================
       POVRATAK NA VRH
    ================================================= */

    const topButton =
        document.querySelector(
            ".phish-top-button"
        );


    if (topButton) {

        topButton.addEventListener(
            "click",
            function (event) {


                event.preventDefault();


                window.scrollTo(
                    {
                        top: 0,
                        behavior:
                            "smooth"
                    }
                );

            }
        );

    }


});