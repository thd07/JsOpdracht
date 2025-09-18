// documentation is on the other 2 folders
describe('test: add new movie function', () => {
    beforeEach(() => {
        cy.visit('http://localhost:3000/movie/new') // when login is implemented this needs to go trough login first
    })
    it('adds movie to the db of movies', () => {
        cy.get('')
    })
})