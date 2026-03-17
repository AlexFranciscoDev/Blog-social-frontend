describe("App", () => {
    beforeEach(() => {
        cy.visit("http://localhost:5173/")
    })
    it("Should display the title", () => {
        cy.get("h1").contains("Welcome to Our Digital Square: Where Connections Come to Life");
        cy.get('form > .btn').contains("Log in")
    })
})