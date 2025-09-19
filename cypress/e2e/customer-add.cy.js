describe('Movies CRUD Tests', () => {
    const username = 'testuser'
    const password = 'password123'
    const movieTitle = 'Cypress Test Movie'
    const editedTitle = 'Cypress Edited Movie'

    beforeEach(() => {
        // Visit login page and authenticate
        cy.visit('http://localhost:3000/auth/login')
        cy.get('input[name="username"]').type(username)
        cy.get('input[name="password"]').type(password)
        cy.get('form').submit()

        // Confirm login succeeded
        cy.contains(`Hello, ${username}!`).should('exist')
    })

    it('adds a new movie', () => {
        cy.visit('http://localhost:3000/movies')

        // Fill out the add movie form
        cy.get('button').contains('+ Add Movie').click()
        cy.get('input[name="title"]').type(movieTitle)
        cy.get('input[name="description"]').type('This is a Cypress test movie')
        cy.get('input[name="release_year"]').type('2025')
        cy.get('input[name="length"]').type('120')
        cy.get('select[name="rating"]').select('PG')
        cy.get('select[name="special_features"]').select('Trailers')
        cy.get('button').contains('Create Movie').click()

        // Search for the new movie to avoid pagination issues
        cy.get('input[name="search"]').type(movieTitle)
        cy.get('form').submit()

        // Verify the movie appears in the table
        cy.get('table').contains('td', movieTitle).should('exist')
    })

    it('edits an existing movie', () => {
        cy.visit('http://localhost:3000/movies')

        // Search for the movie to edit
        cy.get('input[name="search"]').type(movieTitle)
        cy.get('form').submit()

        // Open the edit modal
        cy.contains('tr', movieTitle).within(() => {
            cy.get('button').contains('Edit').click()
        })

        // Change the title
        cy.get('input[name="title"]').clear().type(editedTitle)
        cy.get('button').contains('Save Changes').click()

        // Verify the updated movie
        cy.get('input[name="search"]').clear().type(editedTitle)
        cy.get('form').submit()
        cy.get('table').contains('td', editedTitle).should('exist')
    })

    it('deletes a movie', () => {
        cy.visit('http://localhost:3000/movies')

        // Search for the movie to delete
        cy.get('input[name="search"]').type(editedTitle)
        cy.get('form').submit()

        // Open the delete modal and confirm
        cy.contains('tr', editedTitle).within(() => {
            cy.get('button').contains('Delete').click()
        })

        // Type the movie title to confirm deletion
        cy.get('input[id^="deleteConfirm-"]').type(editedTitle)
        cy.get('button').contains('Delete').click()

        // Verify it no longer exists
        cy.get('input[name="search"]').clear().type(editedTitle)
        cy.get('form').submit()
        cy.get('table').contains('td', editedTitle).should('not.exist')
    })
})
