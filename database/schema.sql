-- database/schema.sql

-- Rollen enum
CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name ENUM('directie', 'magazijn', 'vrijwilliger') NOT NULL
);

-- Gebruikers
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    naam VARCHAR(100) NOT NULL,
    role_id INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Klanten
CREATE TABLE klanten (
    id INT PRIMARY KEY AUTO_INCREMENT,
    naam VARCHAR(100) NOT NULL,
    adres VARCHAR(255),
    telefoon VARCHAR(20),
    email VARCHAR(255),
    id_type ENUM('rijbewijs', 'paspoort') NOT NULL,
    id_nummer VARCHAR(50) NOT NULL,
    aantal_volwassenen INT DEFAULT 1,
    aantal_kinderen INT DEFAULT 0,
    aantal_babys INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categorieën
CREATE TABLE categorieen (
    id INT PRIMARY KEY AUTO_INCREMENT,
    naam VARCHAR(100) NOT NULL,
    omschrijving TEXT
);

-- Producten
CREATE TABLE producten (
    id INT PRIMARY KEY AUTO_INCREMENT,
    naam VARCHAR(100) NOT NULL,
    categorie_id INT,
    ean VARCHAR(13),
    voorraad INT DEFAULT 0,
    is_actief BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (categorie_id) REFERENCES categorieen(id)
);

-- Uitgiftes (pakket headers)
CREATE TABLE uitgiftes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    klant_id INT NOT NULL,
    user_id INT NOT NULL,
    uitgegeven_op TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (klant_id) REFERENCES klanten(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Uitgifte regels (producten per pakket)
CREATE TABLE uitgifte_regels (
    id INT PRIMARY KEY AUTO_INCREMENT,
    uitgifte_id INT NOT NULL,
    product_id INT NOT NULL,
    aantal INT NOT NULL,
    FOREIGN KEY (uitgifte_id) REFERENCES uitgiftes(id),
    FOREIGN KEY (product_id) REFERENCES producten(id)
);

-- Leveranciers (could have)
CREATE TABLE leveranciers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bedrijfsnaam VARCHAR(100) NOT NULL,
    adres VARCHAR(255),
    contactpersoon VARCHAR(100),
    email VARCHAR(255),
    telefoon VARCHAR(20),
    is_actief BOOLEAN DEFAULT TRUE
);

-- Leveringen (could have)
CREATE TABLE leveringen (
    id INT PRIMARY KEY AUTO_INCREMENT,
    leverancier_id INT NOT NULL,
    leverdatum DATE,
    notities TEXT,
    FOREIGN KEY (leverancier_id) REFERENCES leveranciers(id)
);

-- Audit log
CREATE TABLE audit_log (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    actie VARCHAR(50) NOT NULL,
    tabel_naam VARCHAR(50),
    record_id INT,
    details JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Initiële data
INSERT INTO roles (name) VALUES ('directie'), ('magazijn'), ('vrijwilliger');
