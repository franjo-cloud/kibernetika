/* =====================================================
   JAVNA STATISTIKA
===================================================== */

app.get(
    "/api/statistika",
    async function (req, res) {

        try {

            const [
                rows
            ] = await db.query(

                `SELECT
                    id,
                    grad,
                    godina,
                    broj_prijavljenih
                 FROM statistika_kriminala
                 ORDER BY grad, godina`

            );


            res.json({

                success: true,

                data: rows

            });


        } catch (error) {

            console.error(
                "Greška SQL statistike:",
                error
            );


            res.status(500).json({

                success: false,

                message:
                    "SQL baza nije dostupna."

            });

        }

    }
);


/* =====================================================
   ADMIN LOGIN
===================================================== */

app.post(
    "/api/admin/login",
    function (req, res) {

        const user =
            String(
                req.body.user || ""
            );

        const pass =
            String(
                req.body.pass || ""
            );


        if (
            user !== ADMIN_USER ||
            pass !== ADMIN_PASS
        ) {

            return res.status(401).json({

                success: false,

                message:
                    "Pogrešan user ili pass."

            });

        }


        const token =
            crypto.randomBytes(
                32
            ).toString("hex");


        adminSessions.set(

            token,

            Date.now() +
            60 * 60 * 1000

        );


        res.setHeader(
            "Set-Cookie",

            `${ADMIN_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600`
        );


        res.json({

            success: true

        });

    }
);


/* =====================================================
   PROVJERA ADMIN SESIJE
===================================================== */

app.get(
    "/api/admin/me",
    function (req, res) {

        const token =
            getAdminToken(req);

        const expires =
            token
                ? adminSessions.get(token)
                : null;


        if (
            token &&
            expires &&
            expires > Date.now()
        ) {

            return res.json({

                authenticated:
                    true

            });

        }


        res.json({

            authenticated:
                false

        });

    }
);


/* =====================================================
   ODJAVA
===================================================== */

app.post(
    "/api/admin/logout",
    function (req, res) {

        const token =
            getAdminToken(req);


        if (token) {

            adminSessions.delete(
                token
            );

        }


        res.setHeader(
            "Set-Cookie",

            `${ADMIN_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`
        );


        res.json({

            success: true

        });

    }
);


/* =====================================================
   SQL -> ADMIN TABLICA
===================================================== */

app.get(
    "/api/admin/statistika",
    requireAdmin,

    async function (req, res) {

        try {

            const [
                rows
            ] = await db.query(

                `SELECT
                    id,
                    grad,
                    godina,
                    broj_prijavljenih
                 FROM statistika_kriminala
                 ORDER BY grad, godina`

            );


            const sql =
                buildStatisticsSQL(
                    rows
                );


            res.json({

                success: true,

                data: rows,

                sql: sql

            });


        } catch (error) {

            console.error(
                "Admin SQL GET:",
                error
            );


            res.status(500).json({

                success: false,

                message:
                    "Greška pri čitanju SQL baze."

            });

        }

    }
);


/* =====================================================
   SPREMANJE IZ ADMINA U SQL
===================================================== */

app.put(
    "/api/admin/statistika",
    requireAdmin,

    async function (req, res) {

        const rows =
            Array.isArray(
                req.body.rows
            )
                ? req.body.rows
                : [];


        if (!rows.length) {

            return res.status(400).json({

                success: false,

                message:
                    "Nema podataka za spremanje."

            });

        }


        const connection =
            await db.getConnection();


        try {

            await connection.beginTransaction();


            for (
                const row of rows
            ) {

                const id =
                    Number(row.id);

                const value =
                    Number(
                        row.broj_prijavljenih
                    );


                if (
                    !Number.isInteger(id) ||
                    !Number.isInteger(value) ||
                    value < 0
                ) {

                    throw new Error(
                        "Neispravna vrijednost."
                    );

                }


                await connection.execute(

                    `UPDATE
                        statistika_kriminala
                     SET
                        broj_prijavljenih = ?
                     WHERE
                        id = ?`,

                    [
                        value,
                        id
                    ]

                );

            }


            await connection.commit();


            const [
                updatedRows
            ] = await db.query(

                `SELECT
                    id,
                    grad,
                    godina,
                    broj_prijavljenih
                 FROM statistika_kriminala
                 ORDER BY grad, godina`

            );


            res.json({

                success: true,

                data:
                    updatedRows,

                sql:
                    buildStatisticsSQL(
                        updatedRows
                    )

            });


        } catch (error) {

            await connection.rollback();


            console.error(
                "SQL spremanje:",
                error
            );


            res.status(500).json({

                success: false,

                message:
                    error.message ||
                    "Spremanje nije uspjelo."

            });


        } finally {

            connection.release();

        }

    }
);


/* =====================================================
   GENERIRANJE SQL QUERYJA
===================================================== */

function buildStatisticsSQL(
    rows
) {

    const ids =
        rows
            .map(
                row =>
                    Number(row.id)
            )
            .join(", ");


    let sql =
        "UPDATE statistika_kriminala\n";

    sql +=
        "SET broj_prijavljenih = CASE id\n";


    rows.forEach(
        function (row) {

            sql +=
                `    WHEN ${Number(row.id)} THEN ${Number(row.broj_prijavljenih)}\n`;

        }
    );


    sql +=
        "END\n";

    sql +=
        `WHERE id IN (${ids});`;


    return sql;

}