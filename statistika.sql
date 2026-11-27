CREATE DATABASE IF NOT EXISTS
kiberneticki_kriminal
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE kiberneticki_kriminal;


CREATE TABLE IF NOT EXISTS
statistika_kriminala (

    id INT AUTO_INCREMENT PRIMARY KEY,

    grad VARCHAR(100) NOT NULL,

    godina INT NOT NULL,

    broj_prijavljenih INT NOT NULL DEFAULT 0,

    UNIQUE KEY
    uq_grad_godina
    (grad, godina)

);


INSERT INTO
statistika_kriminala
(
    grad,
    godina,
    broj_prijavljenih
)

VALUES

('Zagreb', 2018, 12),
('Zagreb', 2019, 14),
('Zagreb', 2020, 18),
('Zagreb', 2021, 0),
('Zagreb', 2022, 24),
('Zagreb', 2023, 38),
('Zagreb', 2024, 68),
('Zagreb', 2025, 102),

('Osijek', 2018, 2),
('Osijek', 2019, 4),
('Osijek', 2020, 6),
('Osijek', 2021, 8),
('Osijek', 2022, 10),
('Osijek', 2023, 12),
('Osijek', 2024, 14),
('Osijek', 2025, 16),

('Rijeka', 2018, 2),
('Rijeka', 2019, 4),
('Rijeka', 2020, 6),
('Rijeka', 2021, 8),
('Rijeka', 2022, 10),
('Rijeka', 2023, 12),
('Rijeka', 2024, 14),
('Rijeka', 2025, 16),

('Split', 2018, 2),
('Split', 2019, 4),
('Split', 2020, 6),
('Split', 2021, 8),
('Split', 2022, 10),
('Split', 2023, 12),
('Split', 2024, 14),
('Split', 2025, 16)

AS new

ON DUPLICATE KEY UPDATE

broj_prijavljenih =
new.broj_prijavljenih;CREATE DATABASE IF NOT EXISTS
kiberneticki_kriminal
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;


USE kiberneticki_kriminal;


/* =====================================================
   TABLICA STATISTIKE
===================================================== */

CREATE TABLE IF NOT EXISTS
statistika_kriminala (

    id INT AUTO_INCREMENT PRIMARY KEY,

    grad VARCHAR(100) NOT NULL,

    godina INT NOT NULL,

    broj_prijavljenih INT NOT NULL DEFAULT 0,

    UNIQUE KEY
    uq_grad_godina
    (grad, godina)

);


/* =====================================================
   POČETNI PODACI
===================================================== */

INSERT INTO
statistika_kriminala
(
    grad,
    godina,
    broj_prijavljenih
)

VALUES

/* ZAGREB */

('Zagreb', 2018, 12),
('Zagreb', 2019, 14),
('Zagreb', 2020, 18),
('Zagreb', 2021, 0),
('Zagreb', 2022, 24),
('Zagreb', 2023, 38),
('Zagreb', 2024, 68),
('Zagreb', 2025, 102),


/* OSIJEK */

('Osijek', 2018, 2),
('Osijek', 2019, 4),
('Osijek', 2020, 6),
('Osijek', 2021, 8),
('Osijek', 2022, 10),
('Osijek', 2023, 12),
('Osijek', 2024, 14),
('Osijek', 2025, 16),


/* RIJEKA */

('Rijeka', 2018, 2),
('Rijeka', 2019, 4),
('Rijeka', 2020, 6),
('Rijeka', 2021, 8),
('Rijeka', 2022, 10),
('Rijeka', 2023, 12),
('Rijeka', 2024, 14),
('Rijeka', 2025, 16),


/* SPLIT */

('Split', 2018, 2),
('Split', 2019, 4),
('Split', 2020, 6),
('Split', 2021, 8),
('Split', 2022, 10),
('Split', 2023, 12),
('Split', 2024, 14),
('Split', 2025, 16)

AS new

ON DUPLICATE KEY UPDATE

broj_prijavljenih =
new.broj_prijavljenih;