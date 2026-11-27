/* =========================================================
   KIBERNETIČKI I RAČUNALNI KRIMINAL
   script.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       GODINE
    ===================================================== */

    const years = [
        2018,
        2019,
        2020,
        2021,
        2022,
        2023,
        2024,
        2025
    ];


    /* =====================================================
       PODACI
       UKUPNO = 2020 + 2021 + 2022 + 2023 + 2024 + 2025
    ===================================================== */

    const cityData = {

        Zagreb: [
            12,
            14,
            18,
            0,
            24,
            38,
            68,
            102
        ],

        Osijek: [
            2,
            4,
            6,
            8,
            10,
            12,
            14,
            16
        ],

        Rijeka: [
            2,
            4,
            6,
            8,
            10,
            12,
            14,
            16
        ],

        Split: [
            2,
            4,
            6,
            8,
            10,
            12,
            14,
            16
        ]

    };


    /* =====================================================
       FUNKCIJA ZA UKUPAN BROJ
       SAMO 2020 - 2025
    ===================================================== */

    function calculateTotal(city) {

        if (!cityData[city]) {
            return 0;
        }

        return cityData[city]
            .slice(2, 8)
            .reduce(
                (sum, value) => sum + value,
                0
            );
    }


    /* =====================================================
       TABLICA
    ===================================================== */

    const crimeTable =
        document.getElementById("crimeTable");


    if (crimeTable) {

        const tbody =
            crimeTable.querySelector("tbody");


        if (tbody) {

            const rows =
                tbody.querySelectorAll("tr");


            rows.forEach(row => {

                const cells =
                    row.querySelectorAll("td");


                if (cells.length < 2) {
                    return;
                }


                const cityName =
                    cells[0].textContent.trim();


                if (!cityData[cityName]) {
                    return;
                }


                const values =
                    cityData[cityName];


                /* ISPIS GODINA */

                for (
                    let i = 0;
                    i < values.length;
                    i++
                ) {

                    if (cells[i + 1]) {

                        cells[i + 1].textContent =
                            values[i];

                    }

                }


                /* UKUPNO 2020 - 2025 */

                const total =
                    calculateTotal(cityName);


                const totalCell =
                    row.querySelector(".city-total");


                if (totalCell) {

                    totalCell.textContent =
                        total;

                }

            });

        }

    }


    /* =====================================================
       GRAF
       X = Gradovi
       Y = Broj ukupno (kaznena djela kibernetičkog kriminala)
    ===================================================== */

    const chartCanvas =
        document.getElementById("crimeChart");


    if (
        chartCanvas &&
        typeof Chart !== "undefined"
    ) {

        const ctx =
            chartCanvas.getContext("2d");


        const chartTotals =
            Object.keys(cityData).map(city => {

                return calculateTotal(city);

            });


        new Chart(ctx, {

            type: "bar",

            data: {

                labels: [
                    "Zagreb",
                    "Osijek",
                    "Rijeka",
                    "Split"
                ],

                datasets: [

                    {

                        label:
                            "Broj ukupno (kaznena djela kibernetičkog kriminala)",

                        data:
                            chartTotals,

                        backgroundColor:
                            "rgba(0, 229, 255, 0.65)",

                        borderColor:
                            "#00e5ff",

                        borderWidth: 2

                    }

                ]

            },


            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {

                        labels: {

                            color: "#ffffff"

                        }

                    }

                },


                scales: {

                    x: {

                        title: {

                            display: true,

                            text: "Gradovi",

                            color: "#ffffff"

                        },

                        ticks: {

                            color: "#ffffff"

                        },

                        grid: {

                            color:
                                "rgba(255,255,255,0.15)"

                        }

                    },


                    y: {

                        beginAtZero: true,

                        title: {

                            display: true,

                            text:
                                "Broj ukupno (kaznena djela kibernetičkog kriminala)",

                            color: "#ffffff"

                        },

                        ticks: {

                            color: "#ffffff"

                        },

                        grid: {

                            color:
                                "rgba(255,255,255,0.15)"

                        }

                    }

                }

            }

        });

    }


    /* =====================================================
       MOBILNI MENU
    ===================================================== */

    const menuButton =
        document.getElementById("menuButton");


    const mobileMenu =
        document.getElementById("mobileMenu");


    if (
        menuButton &&
        mobileMenu
    ) {

        menuButton.addEventListener(
            "click",
            () => {

                const active =
                    mobileMenu.classList.toggle(
                        "active"
                    );


                menuButton.setAttribute(
                    "aria-expanded",
                    active ? "true" : "false"
                );


                mobileMenu.setAttribute(
                    "aria-hidden",
                    active ? "false" : "true"
                );

            }
        );


        const mobileLinks =
            mobileMenu.querySelectorAll("a");


        mobileLinks.forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    mobileMenu.classList.remove(
                        "active"
                    );


                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );


                    mobileMenu.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                }
            );

        });

    }


    /* =====================================================
       KONTAKT MODAL
    ===================================================== */

    const contactModal =
        document.getElementById(
            "contactModal"
        );


    const contactButtons =
        document.querySelectorAll(
            '[data-open-contact], #contactButton, .contact-button'
        );


    const closeContact =
        document.getElementById(
            "closeContact"
        );


    function openContactModal() {

        if (contactModal) {

            contactModal.classList.add(
                "active"
            );

        }

    }


    function closeContactModal() {

        if (contactModal) {

            contactModal.classList.remove(
                "active"
            );

        }

    }


    contactButtons.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.preventDefault();

                openContactModal();

            }
        );

    });


    if (closeContact) {

        closeContact.addEventListener(
            "click",
            () => {

                closeContactModal();

            }
        );

    }


    if (contactModal) {

        contactModal.addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    contactModal
                ) {

                    closeContactModal();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closeContactModal();

            }

        }
    );


    /* =====================================================
       KONTAKT FORMA
    ===================================================== */

    const contactForm =
        document.getElementById(
            "contactForm"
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


    const clearContactButton =
        document.getElementById(
            "clearContact"
        );


    /* =====================================================
       BROJAČ ZNAKOVA
    ===================================================== */

    function updateMessageCounter() {

        if (
            !contactMessage ||
            !messageCounter
        ) {

            return;

        }


        const length =
            contactMessage.value.length;


        messageCounter.textContent =
            `${length} / 500`;

    }


    if (contactMessage) {

        contactMessage.addEventListener(
            "input",
            updateMessageCounter
        );


        updateMessageCounter();

    }


    /* =====================================================
       OBRIŠI
       Briše samo tekst poruke
    ===================================================== */

    if (clearContactButton) {

        clearContactButton.addEventListener(
            "click",
            event => {

                event.preventDefault();


                if (contactMessage) {

                    contactMessage.value =
                        "";

                }


                updateMessageCounter();

            }
        );

    }


    /* =====================================================
       SLANJE KONTAKT FORME
    ===================================================== */

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            async event => {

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
                   IME
                ----------------------------------------- */

                if (!name) {

                    alert(
                        "Molimo ispunite obvezno polje: Ime."
                    );


                    if (contactName) {
                        contactName.focus();
                    }


                    return;

                }


                /* -----------------------------------------
                   EMAIL
                ----------------------------------------- */

                if (!email) {

                    alert(
                        "Molimo ispunite obvezno polje: E-mail."
                    );


                    if (contactEmail) {
                        contactEmail.focus();
                    }


                    return;

                }


                /* -----------------------------------------
                   PROVJERA EMAILA
                ----------------------------------------- */

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (
                    !emailPattern.test(email)
                ) {

                    alert(
                        "Molimo unesite ispravnu e-mail adresu."
                    );


                    if (contactEmail) {
                        contactEmail.focus();
                    }


                    return;

                }


                /* -----------------------------------------
                   PORUKA
                ----------------------------------------- */

                if (!message) {

                    alert(
                        "Molimo ispunite obvezno polje: Poruka."
                    );


                    if (contactMessage) {
                        contactMessage.focus();
                    }


                    return;

                }


                /* -----------------------------------------
                   MAKSIMALNO 500 ZNAKOVA
                ----------------------------------------- */

                if (message.length > 500) {

                    alert(
                        "Vaša poruka može sadržavati najviše 500 znakova."
                    );


                    if (contactMessage) {
                        contactMessage.focus();
                    }


                    return;

                }


                /* -----------------------------------------
                   GUMB
                ----------------------------------------- */

                const submitButton =
                    contactForm.querySelector(
                        'button[type="submit"]'
                    );


                if (submitButton) {

                    submitButton.disabled =
                        true;

                    submitButton.textContent =
                        "Šaljem...";

                }


                try {

                    /* -------------------------------------
                       BACKEND
                    ------------------------------------- */

                    const response =
                        await fetch(
                            "/api/contact",
                            {

                                method: "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json"

                                },

                                body:
                                    JSON.stringify({

                                        name:
                                            name,

                                        email:
                                            email,

                                        message:
                                            message,

                                        to:
                                            "marijana.slave@gmail.com"

                                    })

                            }
                        );


                    let result = {};


                    try {

                        result =
                            await response.json();

                    } catch (jsonError) {

                        result = {};

                    }


                    if (!response.ok) {

                        throw new Error(
                            result.message ||
                            "Došlo je do greške prilikom slanja poruke."
                        );

                    }


                    alert(
                        result.message ||
                        "Vaša poruka je uspješno poslana."
                    );


                    contactForm.reset();


                    updateMessageCounter();


                    closeContactModal();

                } catch (error) {

                    console.error(
                        "Greška pri slanju kontakt forme:",
                        error
                    );


                    alert(
                        error.message ||
                        "Poruka nije poslana. Pokušajte ponovno."
                    );

                } finally {

                    if (submitButton) {

                        submitButton.disabled =
                            false;

                        submitButton.textContent =
                            "Pošalji";

                    }

                }

            }
        );

    }


    /* =====================================================
       ZOOM GALERIJE
       NE MIJENJATI PRINCIP
    ===================================================== */

    window.zoomImage =
        function(image) {

            if (!image) {
                return;
            }


            const overlay =
                document.createElement("div");


            overlay.className =
                "zoom-overlay";


            const enlargedImage =
                document.createElement("img");


            enlargedImage.src =
                image.src;


            enlargedImage.alt =
                image.alt ||
                "Povećana slika";


            overlay.appendChild(
                enlargedImage
            );


            document.body.appendChild(
                overlay
            );


            function closeZoom() {

                if (overlay.parentNode) {

                    overlay.parentNode.removeChild(
                        overlay
                    );

                }

            }


            overlay.addEventListener(
                "click",
                closeZoom
            );


            enlargedImage.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                }
            );


            overlay.addEventListener(
                "mouseleave",
                closeZoom
            );

        };


    /* =====================================================
       PODACI ZA GOOGLE MAPS
    ===================================================== */

    window.crimeCities = {

        Zagreb: {

            lat: 45.8150,
            lng: 15.9819

        },

        Osijek: {

            lat: 45.5550,
            lng: 18.6955

        },

        Rijeka: {

            lat: 45.3271,
            lng: 14.4422

        },

        Split: {

            lat: 43.5081,
            lng: 16.4402

        }

    };


    /* =====================================================
       GOOGLE MAPS
    ===================================================== */

    window.initCrimeMap =
        function() {

            const mapElement =
                document.getElementById(
                    "map"
                );


            if (!mapElement) {
                return;
            }


            const map =
                new google.maps.Map(
                    mapElement,
                    {

                        center: {

                            lat: 45.3,
                            lng: 16.2

                        },

                        zoom: 6.3,

                        mapTypeControl: true,

                        streetViewControl: true,

                        fullscreenControl: true

                    }
                );


            /* =================================================
               HRVATSKA - TOČNIJI POLIGON KOJI SI POSLAO

               Google Maps koristi:
               lng = longitude
               lat = latitude

               Zato se tvoje koordinate
               [longitude, latitude]
               pretvaraju u:
               { lat, lng }
            ================================================= */


            const croatiaCoordinates = [

                {
                    lng: 18.82982063,
                    lat: 45.90887833
                },

                {
                    lng: 19.07275963,
                    lat: 45.52151871
                },

                {
                    lng: 19.39045906,
                    lat: 45.2365303
                },

                {
                    lng: 19.00547981,
                    lat: 44.86022949
                },

                {
                    lng: 18.55323982,
                    lat: 45.08158112
                },

                {
                    lng: 17.86178017,
                    lat: 45.06774902
                },

                {
                    lng: 17.00213051,
                    lat: 45.23376083
                },

                {
                    lng: 16.53492928,
                    lat: 45.21163177
                },

                {
                    lng: 16.31814957,
                    lat: 45.00410843
                },

                {
                    lng: 15.9593401,
                    lat: 45.23376083
                },

                {
                    lng: 15.75004005,
                    lat: 44.8187294
                },

                {
                    lng: 16.23966026,
                    lat: 44.35113144
                },

                {
                    lng: 16.45643997,
                    lat: 44.04124069
                },

                {
                    lng: 16.91617012,
                    lat: 43.66770935
                },

                {
                    lng: 17.29739952,
                    lat: 43.44636154
                },

                {
                    lng: 17.67490005,
                    lat: 43.02856827
                },

                {
                    lng: 18.55999947,
                    lat: 42.65000153
                },

                {
                    lng: 18.45000076,
                    lat: 42.47999954
                },

                {
                    lng: 17.51000023,
                    lat: 42.84999847
                },

                {
                    lng: 16.93000031,
                    lat: 43.20999908
                },

                {
                    lng: 16.01540947,
                    lat: 43.50722885
                },

                {
                    lng: 15.17444992,
                    lat: 44.24322128
                },

                {
                    lng: 15.37627983,
                    lat: 44.31792831
                },

                {
                    lng: 14.92028999,
                    lat: 44.73849106
                },

                {
                    lng: 14.90159988,
                    lat: 45.0760498
                },

                {
                    lng: 14.25872993,
                    lat: 45.23376083
                },

                {
                    lng: 13.95224953,
                    lat: 44.80213165
                },

                {
                    lng: 13.65697956,
                    lat: 45.13692093
                },

                {
                    lng: 13.67940998,
                    lat: 45.48416138
                },

                {
                    lng: 13.71506023,
                    lat: 45.50032043
                },

                {
                    lng: 14.41197968,
                    lat: 45.46617889
                },

                {
                    lng: 14.59512043,
                    lat: 45.63496024
                },

                {
                    lng: 14.93523979,
                    lat: 45.47171021
                },

                {
                    lng: 15.32769012,
                    lat: 45.45233917
                },

                {
                    lng: 15.32394981,
                    lat: 45.73180008
                },

                {
                    lng: 15.6715498,
                    lat: 45.8341713
                },

                {
                    lng: 15.76871967,
                    lat: 46.23814011
                },

                {
                    lng: 16.56483078,
                    lat: 46.50374985
                },

                {
                    lng: 16.88253021,
                    lat: 46.38063049
                },

                {
                    lng: 17.63005066,
                    lat: 45.95175934
                },

                {
                    lng: 18.45606041,
                    lat: 45.75947189
                },

                {
                    lng: 18.82982063,
                    lat: 45.90887833
                }

            ];


            /* =================================================
               POLIGON HRVATSKE
            ================================================== */

            const croatiaPolygon =
                new google.maps.Polygon({

                    paths:
                        croatiaCoordinates,

                    strokeColor:
                        "#20eaff",

                    strokeOpacity:
                        1,

                    strokeWeight:
                        2,

                    fillColor:
                        "#20eaff",

                    fillOpacity:
                        0.30,

                    map:
                        map

                });


            /* =================================================
               MARKERI GRADOVA

               Crveni marker s nazivom grada
               i ukupnim brojem.
            ================================================== */

            Object.keys(
                window.crimeCities
            ).forEach(city => {

                const position =
                    window.crimeCities[city];


                const total =
                    calculateTotal(city);


                /* ---------------------------------------------
                   CRVENI KRUG
                --------------------------------------------- */

                const marker =
                    new google.maps.Marker({

                        position:
                            position,

                        map:
                            map,

                        title:
                            `${city}: ${total}`,

                        icon: {

                            path:
                                google.maps.SymbolPath.CIRCLE,

                            scale:
                                9,

                            fillColor:
                                "#ff0000",

                            fillOpacity:
                                1,

                            strokeColor:
                                "#ffffff",

                            strokeWeight:
                                2

                        }

                    });


                /* ---------------------------------------------
                   NAZIV GRADA I UKUPNO
                --------------------------------------------- */

                const infoWindow =
                    new google.maps.InfoWindow({

                        content: `

                            <div style="
                                color:#111;
                                min-width:190px;
                                font-family:Arial,sans-serif;
                                text-align:center;
                            ">

                                <div style="
                                    color:#d00000;
                                    font-size:17px;
                                    font-weight:bold;
                                    margin-bottom:6px;
                                ">

                                    ${city}

                                </div>

                                <div style="
                                    color:#d00000;
                                    font-size:14px;
                                    font-weight:bold;
                                ">

                                    Ukupno 2020–2025:
                                    ${total}

                                </div>

                            </div>

                        `

                    });


                marker.addListener(
                    "click",
                    () => {

                        infoWindow.open({

                            anchor:
                                marker,

                            map:
                                map

                        });

                    }
                );

            });

        };


    /* =====================================================
       ANIMACIJA TABLICE
    ===================================================== */

    const tableRows =
        document.querySelectorAll(
            "#crimeTable tbody tr"
        );


    tableRows.forEach(
        (row, index) => {

            row.style.opacity =
                "0";


            row.style.transform =
                "translateY(15px)";


            setTimeout(
                () => {

                    row.style.transition =
                        "opacity 0.6s ease, transform 0.6s ease";


                    row.style.opacity =
                        "1";


                    row.style.transform =
                        "translateY(0)";

                },

                150 * index

            );

        }
    );


    /* =====================================================
       POVRATAK NA VRH
    ===================================================== */

    const backToTop =
        document.getElementById(
            "backToTop"
        );


    if (backToTop) {

        backToTop.addEventListener(
            "click",
            () => {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }


    /* =====================================================
       GODINA FOOTERA
    ===================================================== */

    const currentYearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );


    currentYearElements.forEach(
        element => {

            element.textContent =
                new Date().getFullYear();

        }
    );

});
// OVDJE ZAVRŠAVA TVOJ POSTOJEĆI script.js


/* =========================================================
   PRIJETNJE.HTML - NOVI KOD
   ========================================================= */

window.playThreatVideo = function(videoId) {
    const video = document.getElementById(videoId);
    if (!video) return;
    video.play();
};

window.pauseThreatVideo = function(videoId) {
    const video = document.getElementById(videoId);
    if (!video) return;
    video.pause();
};

window.stopThreatVideo = function(videoId) {
    const video = document.getElementById(videoId);
    if (!video) return;

    video.pause();
    video.currentTime = 0;
};

window.fullscreenThreatVideo = function(videoId) {
    const video = document.getElementById(videoId);
    if (!video) return;

    if (video.requestFullscreen) {
        video.requestFullscreen();
    }
};


/* Loading... Stealing data */

document.addEventListener("DOMContentLoaded", function() {

    const loadingBar = document.getElementById("dataLoadingBar");

    if (!loadingBar) return;

    let loadingWidth = 0;

    setInterval(function() {

        loadingWidth += 4;

        if (loadingWidth > 600) {
            loadingWidth = 0;
        }

        loadingBar.style.width = loadingWidth + "px";

    }, 1000);

});
/* =====================================================
   STANJE / SQL ADMINISTRACIJA
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const stateButton =
            document.getElementById(
                "stateButton"
            );

        const stateModal =
            document.getElementById(
                "stateModal"
            );

        const stateClose =
            document.getElementById(
                "stateClose"
            );

        const stateLoginPanel =
            document.getElementById(
                "stateLoginPanel"
            );

        const stateAdminPanel =
            document.getElementById(
                "stateAdminPanel"
            );

        const stateUser =
            document.getElementById(
                "stateUser"
            );

        const statePass =
            document.getElementById(
                "statePass"
            );

        const stateLoginButton =
            document.getElementById(
                "stateLoginButton"
            );

        const stateLoginMessage =
            document.getElementById(
                "stateLoginMessage"
            );

        const stateDataGrid =
            document.getElementById(
                "stateDataGrid"
            );

        const stateSaveButton =
            document.getElementById(
                "stateSaveButton"
            );

        const stateRefreshButton =
            document.getElementById(
                "stateRefreshButton"
            );

        const stateLogoutButton =
            document.getElementById(
                "stateLogoutButton"
            );

        const stateAdminMessage =
            document.getElementById(
                "stateAdminMessage"
            );

        const stateSqlQuery =
            document.getElementById(
                "stateSqlQuery"
            );


        if (!stateButton) {
            return;
        }


        let rows = [];


        /* =============================================
           OTVORI
        ============================================= */

        stateButton.addEventListener(
            "click",
            function () {

                stateModal.classList.add(
                    "active"
                );

                stateModal.setAttribute(
                    "aria-hidden",
                    "false"
                );

                stateLoginPanel.hidden =
                    false;

                stateAdminPanel.hidden =
                    true;

                stateLoginMessage.textContent =
                    "";

                stateUser.value = "";
                statePass.value = "";

                setTimeout(
                    function () {
                        stateUser.focus();
                    },
                    100
                );

            }
        );


        /* =============================================
           ZATVORI
        ============================================= */

        function closeState() {

            stateModal.classList.remove(
                "active"
            );

            stateModal.setAttribute(
                "aria-hidden",
                "true"
            );

        }


        stateClose.addEventListener(
            "click",
            closeState
        );


        stateModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    stateModal
                ) {

                    closeState();

                }

            }
        );


        /* =============================================
           LOGIN
        ============================================= */

        async function login() {

            const user =
                stateUser.value.trim();

            const pass =
                statePass.value;


            if (!user || !pass) {

                stateLoginMessage.textContent =
                    "Unesite user i pass.";

                stateLoginMessage.classList.add(
                    "error"
                );

                return;

            }


            stateLoginButton.disabled =
                true;


            stateLoginMessage.classList.remove(
                "error"
            );

            stateLoginMessage.textContent =
                "Provjera pristupa...";


            try {

                const response =
                    await fetch(
                        "/api/admin/login",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            credentials:
                                "same-origin",

                            body:
                                JSON.stringify({
                                    user: user,
                                    pass: pass
                                })
                        }
                    );


                const result =
                    await response.json();


                if (
                    !response.ok ||
                    !result.success
                ) {

                    throw new Error(
                        result.message ||
                        "Pogrešan user ili pass."
                    );

                }


                stateLoginPanel.hidden =
                    true;

                stateAdminPanel.hidden =
                    false;

                stateLoginMessage.textContent =
                    "";

                await loadAdminData();


            } catch (error) {

                stateLoginMessage.textContent =
                    error.message;

                stateLoginMessage.classList.add(
                    "error"
                );

            } finally {

                stateLoginButton.disabled =
                    false;

            }

        }


        stateLoginButton.addEventListener(
            "click",
            login
        );


        statePass.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.key === "Enter"
                ) {

                    login();

                }

            }
        );


        /* =============================================
           UČITAJ SQL
        ============================================= */

        async function loadAdminData() {

            stateAdminMessage.textContent =
                "Učitavanje podataka...";


            try {

                const response =
                    await fetch(
                        "/api/admin/statistika",
                        {
                            credentials:
                                "same-origin",
                            cache:
                                "no-store"
                        }
                    );


                const result =
                    await response.json();


                if (
                    !response.ok ||
                    !result.success
                ) {

                    throw new Error(
                        result.message ||
                        "Greška pri učitavanju."
                    );

                }


                rows =
                    result.data || [];


                renderRows();


                stateSqlQuery.value =
                    result.sql || "";


                stateAdminMessage.textContent =
                    "Podaci učitani iz SQL baze.";


            } catch (error) {

                stateAdminMessage.textContent =
                    error.message;

                stateAdminMessage.classList.add(
                    "error"
                );

            }

        }


        /* =============================================
           PRIKAŽI TABLICU
        ============================================= */

        function renderRows() {

            stateDataGrid.innerHTML =
                "";


            const header =
                document.createElement(
                    "div"
                );

            header.className =
                "state-grid-row state-grid-header";


            [
                "Grad",
                "Godina",
                "Broj prijavljenih"
            ].forEach(
                function (text) {

                    const cell =
                        document.createElement(
                            "div"
                        );

                    cell.textContent =
                        text;

                    header.appendChild(
                        cell
                    );

                }
            );


            stateDataGrid.appendChild(
                header
            );


            rows.forEach(
                function (row, index) {

                    const line =
                        document.createElement(
                            "div"
                        );

                    line.className =
                        "state-grid-row";


                    const city =
                        document.createElement(
                            "div"
                        );

                    city.textContent =
                        row.grad;


                    const year =
                        document.createElement(
                            "div"
                        );

                    year.textContent =
                        row.godina;


                    const valueCell =
                        document.createElement(
                            "div"
                        );


                    const input =
                        document.createElement(
                            "input"
                        );

                    input.type =
                        "number";

                    input.min =
                        "0";

                    input.step =
                        "1";

                    input.className =
                        "state-value-input";

                    input.value =
                        row.broj_prijavljenih;


                    input.addEventListener(
                        "input",
                        function () {

                            rows[index]
                                .broj_prijavljenih =
                                Number(
                                    input.value
                                );

                        }
                    );


                    valueCell.appendChild(
                        input
                    );


                    line.appendChild(
                        city
                    );

                    line.appendChild(
                        year
                    );

                    line.appendChild(
                        valueCell
                    );


                    stateDataGrid.appendChild(
                        line
                    );

                }
            );

        }


        /* =============================================
           SPREMI
        ============================================= */

        stateSaveButton.addEventListener(
            "click",
            async function () {

                stateSaveButton.disabled =
                    true;


                stateAdminMessage.classList.remove(
                    "error"
                );


                stateAdminMessage.textContent =
                    "Spremanje u SQL...";


                try {

                    const response =
                        await fetch(
                            "/api/admin/statistika",
                            {
                                method: "PUT",

                                credentials:
                                    "same-origin",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify({
                                        rows: rows
                                    })
                            }
                        );


                    const result =
                        await response.json();


                    if (
                        !response.ok ||
                        !result.success
                    ) {

                        throw new Error(
                            result.message ||
                            "Spremanje nije uspjelo."
                        );

                    }


                    rows =
                        result.data || [];


                    renderRows();


                    stateSqlQuery.value =
                        result.sql || "";


                    stateAdminMessage.textContent =
                        "Podaci su spremljeni u SQL bazu.";


                    /*
                     * Osvježi index stranicu.
                     * Time se odmah ponovno učitavaju
                     * statistika i graf.
                     */

                    setTimeout(
                        function () {

                            window.location.reload();

                        },
                        500
                    );


                } catch (error) {

                    stateAdminMessage.textContent =
                        error.message;

                    stateAdminMessage.classList.add(
                        "error"
                    );

                } finally {

                    stateSaveButton.disabled =
                        false;

                }

            }
        );


        /* =============================================
           OSVJEŽI
        ============================================= */

        stateRefreshButton.addEventListener(
            "click",
            loadAdminData
        );


        /* =============================================
           ODJAVA
        ============================================= */

        stateLogoutButton.addEventListener(
            "click",
            async function () {

                await fetch(
                    "/api/admin/logout",
                    {
                        method: "POST",
                        credentials:
                            "same-origin"
                    }
                );


                stateAdminPanel.hidden =
                    true;

                stateLoginPanel.hidden =
                    false;

                stateUser.value =
                    "";

                statePass.value =
                    "";

                stateLoginMessage.textContent =
                    "Odjavljeni ste.";

            }
        );

    }
);