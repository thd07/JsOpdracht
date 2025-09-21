Sakila Website

Een Fullstack Node.js/Express-applicatie om films uit de Sakila database te beheren. De applicatie biedt functionaliteit voor het toevoegen, bewerken, zoeken en soft-deleten van films, inclusief ondersteuning voor paginatie, filtering en authenticatie.


Overzicht:

Deze server beheert:

Filmbeheer – CRUD-acties op de bestaande Sakila film- en inventory-tabellen.

Soft delete – Films worden gemarkeerd als isActive = FALSE in plaats van fysiek verwijderd.

Paginatie en filters – Films kunnen gefilterd worden op rating, special features, rental rate en actief-status.

Authenticatie – Login en registratie met validatie.

Zoeken – Geoptimaliseerde zoekfunctionaliteit met SQL_CALC_FOUND_ROWS.

Frontend – Weergave via Pug-templates met Bootstrap-styling.


Technologieën:

Technologie	Gebruik
Node.js / Express	REST-server en routing
MySQL (mysql2)	Dataopslag (Sakila database)
Pug	Server-side templating
Bootstrap 5	Styling en modals
Cypress	End-to-end tests

Structuur:
.
├── src
│   ├── DAO          # Database interactie (MovieDAO.js)
│   ├── Services     # Businesslogica (MovieService.js)
│   ├── Controllers  # Express-routes en redirect-logica
│   ├── Views        # Pug-templates (movies, auth, etc.)
│   └── Public       # CSS/JS voor de frontend
├── DbConnection     # MySQL-verbinding
├── README.md        # Dit bestand
└── package.json


Installatie:

Clone de repository

git clone https://github.com/<jouw-gebruikersnaam>/<jouw-repo>.git
cd jouw-repo


Installeer afhankelijkheden:

npm install


Configureer databaseverbinding:

Maak een .env of pas DbConnection.js aan met jouw MySQL-instellingen.

Zorg dat de Sakila-database geïmporteerd is in je MySQL-server.

Start de server:

npm start


Standaard draait de server op http://localhost:3000.



Gebruik:

/movies – Bekijk en beheer films.

/movie/new – Voeg een nieuwe film toe.

/auth/login – Log in.

/auth/register – Registreer een nieuwe gebruiker.

Zoek, filter of pagina’s door de filmlijst


Tests:

End-to-end tests worden uitgevoerd met Cypress:

npx cypress open


Wil je dat ik deze tekst direct omzet naar een kant-en-klare README.md-file die je kunt downloaden?
