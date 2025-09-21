describe('Movies CRUD Tests', () => {
    const username = 'thomas';
    const password = 'test';
    const movieTitle = 'CypressTest';
    const editedTitle = 'CypressEdit';

    beforeEach(() => {
        // Visit login page and authenticate
        cy.visit('http://localhost:3000/auth/login');
        cy.get('input[name="username"]').type(username);
        cy.get('input[name="password"]').type(password);
        cy.get('form').submit();

        // Confirm login succeeded
        cy.contains(`Hello, ${username}!`).should('exist');
    });

    it('adds a new movie', () => {
        cy.visit('http://localhost:3000/movies');

        // Open add movie modal
        cy.get('button').contains('+ Add Movie').click();

        // Fill out the add movie form
        cy.get('form[action="/movies/new"]').within(() => {
            cy.get('input[name="title"]').type(movieTitle);
            cy.get('input[name="description"]').type('cypress');
            cy.get('input[name="release_year"]').type('2025');
            cy.get('input[name="length"]').type('120');
            cy.get('select[name="rating"]').select('PG');
            cy.get('select[name="special_features"]').select('Trailers');
            cy.root().submit();
        });

        // Wait for redirect and table render
        cy.url().should('include', '/movies');
        cy.get('table', { timeout: 10000 }).should('exist');

        // Search for the new movie to handle pagination
        cy.get('input[name="search"]').clear().type(movieTitle);
        cy.get('form[action="/movies/search"]').submit();

        // Verify the movie appears in the table
        cy.contains('td', movieTitle, { timeout: 10000 }).should('exist');
    });


    it('edits an existing movie', () => {
        cy.visit('http://localhost:3000/movies');

        // Search for the movie to edit
        cy.get('input[name="search"]').clear().type(movieTitle);
        cy.get('form[action="/movies/search"]').submit();

        // Open the edit modal for the correct row
        cy.contains('tr', movieTitle).within(() => {
            cy.get('button').contains('Edit').click();
        });

        // Wait for the modal to be fully visible
        cy.get('.modal.show', { timeout: 10000 }).should('be.visible');
        cy.wait(500); // give modal time to render

        // Edit the title inside the modal with slow typing
        cy.get('.modal.show').within(() => {
            cy.get('input[name="title"]')
                .should('exist')
                .clear()
                .type(editedTitle, { delay: 100 }); // slow typing
            cy.get('[data-cy=submit-edit]').click();
        });

        // Wait for redirect and table render
        cy.url().should('include', '/movies');
        cy.get('table', { timeout: 10000 }).should('exist');

        // Search for the updated movie
        cy.get('input[name="search"]').clear().type(editedTitle);
        cy.get('form[action="/movies/search"]').submit();

        // Verify the updated movie
        cy.contains('td', editedTitle, { timeout: 10000 }).should('exist');
    });

    it('deletes a movie', () => {
        cy.visit('http://localhost:3000/movies');

        // Search for the movie to delete
        cy.get('input[name="search"]')
            .should('be.visible')
            .clear()
            .type(editedTitle, { delay: 50 });

        cy.get('form[data-cy="search-form"]').submit();

        // Open the delete modal for the correct row
        cy.contains('tr', editedTitle).within(() => {
            cy.get('button').contains('Delete').click();
        });

        // Wait for the modal to appear
        cy.get('.modal.show', { timeout: 10000 }).should('be.visible');

        // Type the movie title slowly and force it (modal covers input)
        cy.get(`.modal.show input[id^="deleteConfirm-"]`)
            .should('exist')
            .clear({ force: true })
            .type(editedTitle, { delay: 100, force: true })
            .should('have.value', editedTitle); // confirm typing finished

        // Click the Delete button in the modal
        cy.get('.modal.show button[data-cy="submit-delete"]')
            .should('be.visible')
            .click({ force: true });
    });


})

