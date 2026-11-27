document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       MOBILE MENU
    ====================================================== */

    const menuButton =
        document.getElementById("menuButton");

    const mobileMenu =
        document.getElementById("mobileMenu");


    if (menuButton && mobileMenu) {

        menuButton.addEventListener(
            "click",
            function () {

                const isOpen =
                    mobileMenu.classList.contains("open");


                if (isOpen) {

                    mobileMenu.classList.remove("open");

                    mobileMenu.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                } else {

                    mobileMenu.classList.add("open");

                    mobileMenu.setAttribute(
                        "aria-hidden",
                        "false"
                    );

                    menuButton.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                }

            }
        );


        const mobileLinks =
            mobileMenu.querySelectorAll("a");


        mobileLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    mobileMenu.classList.remove("open");

                    mobileMenu.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );

        });


        document.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "Escape") {

                    mobileMenu.classList.remove("open");

                    mobileMenu.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    }



    /* =====================================================
       POVRATAK NA VRH
    ====================================================== */

    const topButton =
        document.querySelector(".byme-top-button");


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



    /* =====================================================
       GEMINI AI
    ====================================================== */

    const aiQuestion =
        document.getElementById("aiQuestion");

    const askAiButton =
        document.getElementById("askAiButton");

    const clearAiButton =
        document.getElementById("clearAiButton");

    const aiStatus =
        document.getElementById("aiStatus");

    const aiAnswer =
        document.getElementById("aiAnswer");

    const aiAnswerText =
        document.getElementById("aiAnswerText");


    function setAiStatus(
        message,
        error = false
    ) {

        if (!aiStatus) {
            return;
        }


        aiStatus.textContent =
            message;


        if (error) {

            aiStatus.classList.add("error");

        } else {

            aiStatus.classList.remove("error");

        }

    }


    async function askGemini() {

        if (!aiQuestion) {
            return;
        }


        const question =
            aiQuestion.value.trim();


        if (!question) {

            setAiStatus(
                "Molimo upišite pitanje.",
                true
            );

            aiQuestion.focus();

            return;

        }


        if (question.length > 5000) {

            setAiStatus(
                "Pitanje može sadržavati najviše 5000 znakova.",
                true
            );

            return;

        }


        if (askAiButton) {

            askAiButton.disabled = true;

        }


        setAiStatus(
            "Gemini AI obrađuje vaše pitanje..."
        );


        if (aiAnswer) {

            aiAnswer.classList.remove(
                "visible"
            );

        }


        try {

            const response =
                await fetch(
                    "/api/gemini",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            question: question
                        })
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Greška pri komunikaciji s Gemini AI."
                );

            }


            if (
                !data.success ||
                !data.answer
            ) {

                throw new Error(
                    "Gemini nije vratio odgovor."
                );

            }


            if (aiAnswerText) {

                aiAnswerText.textContent =
                    data.answer;

            }


            if (aiAnswer) {

                aiAnswer.classList.add(
                    "visible"
                );

            }


            setAiStatus(
                "Odgovor je uspješno dobiven."
            );


            setTimeout(
                function () {

                    if (aiAnswer) {

                        aiAnswer.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                },
                100
            );


        } catch (error) {

            console.error(
                "Gemini greška:",
                error
            );


            setAiStatus(
                error.message ||
                "Došlo je do greške pri komunikaciji s AI.",
                true
            );


        } finally {

            if (askAiButton) {

                askAiButton.disabled = false;

            }

        }

    }



    /* =====================================================
       PITAJ AI
    ====================================================== */

    if (askAiButton) {

        askAiButton.addEventListener(
            "click",
            askGemini
        );

    }



    /* =====================================================
       CTRL + ENTER
    ====================================================== */

    if (aiQuestion) {

        aiQuestion.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.ctrlKey &&
                    event.key === "Enter"
                ) {

                    event.preventDefault();

                    askGemini();

                }

            }
        );

    }



    /* =====================================================
       OBRIŠI
    ====================================================== */

    if (clearAiButton) {

        clearAiButton.addEventListener(
            "click",
            function () {

                if (aiQuestion) {

                    aiQuestion.value = "";

                    aiQuestion.focus();

                }


                if (aiAnswer) {

                    aiAnswer.classList.remove(
                        "visible"
                    );

                }


                if (aiAnswerText) {

                    aiAnswerText.textContent =
                        "Ovdje će se prikazati odgovor na vaše pitanje.";

                }


                setAiStatus("");

            }
        );

    }

});