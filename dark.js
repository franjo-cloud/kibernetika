/* =====================================================
   dark.js
   JAVASCRIPT SAMO ZA dark.html
===================================================== */


document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* =================================================
           ELEMENTI ANKETE
        ================================================= */

        const surveyForm =
            document.getElementById(
                "darkSurveyForm"
            );


        const surveyResult =
            document.getElementById(
                "darkSurveyResult"
            );


        const daBar =
            document.getElementById(
                "darkDaBar"
            );


        const neBar =
            document.getElementById(
                "darkNeBar"
            );


        const daCount =
            document.getElementById(
                "darkDaCount"
            );


        const neCount =
            document.getElementById(
                "darkNeCount"
            );


        const voteButton =
            surveyForm
                ? surveyForm.querySelector(
                    ".dark-vote-button"
                )
                : null;



        /* =================================================
           BROJAČI

           Svaki klik na Glasaj povećava odgovarajući
           brojač za 1.

           Svaki glas = 4 px plavog pravokutnika.
        ================================================= */

        let daVotes = 0;

        let neVotes = 0;



        function updateCounters() {


            /* ---------------------------------------------
               DA
            --------------------------------------------- */

            if (daCount) {

                daCount.textContent =
                    daVotes;

            }


            if (daBar) {

                daBar.style.width =
                    Math.min(
                        daVotes * 4,
                        400
                    ) + "px";

            }



            /* ---------------------------------------------
               NE
            --------------------------------------------- */

            if (neCount) {

                neCount.textContent =
                    neVotes;

            }


            if (neBar) {

                neBar.style.width =
                    Math.min(
                        neVotes * 4,
                        400
                    ) + "px";

            }

        }



        /* =================================================
           ANKETA
        ================================================= */

        if (surveyForm) {


            surveyForm.addEventListener(
                "submit",
                function (event) {

                    event.preventDefault();


                    const selected =
                        surveyForm.querySelector(
                            'input[name="darkVisit"]:checked'
                        );



                    /* -----------------------------------------
                       NIJE ODABRANO
                    ----------------------------------------- */

                    if (!selected) {

                        if (surveyResult) {

                            surveyResult.textContent =
                                "Molimo odaberite Da ili Ne.";

                            surveyResult.style.color =
                                "#fff000";

                        }

                        return;

                    }



                    /* -----------------------------------------
                       DA
                    ----------------------------------------- */

                    if (
                        selected.value === "da"
                    ) {

                        daVotes++;

                        updateCounters();


                        if (surveyResult) {

                            surveyResult.textContent =
                                "Povećajte zaštitu prilikom posjeta dark i deep webu. Za sve informacije kontaktirajte autora stranice.";

                            surveyResult.style.color =
                                "#fff000";

                        }

                    }



                    /* -----------------------------------------
                       NE
                    ----------------------------------------- */

                    else if (
                        selected.value === "ne"
                    ) {

                        neVotes++;

                        updateCounters();


                        if (surveyResult) {

                            surveyResult.textContent =
                                "Hvala na sudjelovanju u anketi.";

                            surveyResult.style.color =
                                "#20eaff";

                        }

                    }



                    /* -----------------------------------------
                       ONEMOGUĆAVANJE PONOVNOG GLASANJA
                    ----------------------------------------- */

                    const radioButtons =
                        surveyForm.querySelectorAll(
                            'input[name="darkVisit"]'
                        );


                    radioButtons.forEach(
                        function (radio) {

                            radio.disabled =
                                true;

                        }
                    );


                    if (voteButton) {

                        voteButton.disabled =
                            true;

                        voteButton.textContent =
                            "Glasano";

                    }

                }
            );

        }



        /* =================================================
           POVRATAK NA VRH
        ================================================= */

        const topButton =
            document.querySelector(
                ".dark-top-button"
            );


        if (topButton) {

            topButton.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();


                    window.scrollTo({

                        top:
                            0,

                        behavior:
                            "smooth"

                    });

                }
            );

        }


        /* =================================================
           POČETNO STANJE BROJAČA
        ================================================= */

        updateCounters();


    }
);