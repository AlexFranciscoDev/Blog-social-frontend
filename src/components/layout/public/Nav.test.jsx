import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Nav } from './Nav';

describe('testing public layout component', () => {
  it('should render header with title "Social blog"', () => {
    // Renderiza el componente dentro de MemoryRouter
    render(
      <MemoryRouter>
        <Nav />
      </MemoryRouter>
    );
    // Verifica que el encabezado con el texto "Social blog" esté presente en el documento
    const headerElement = screen.getByText(/Social blog/i);
    expect(headerElement).toBeInTheDocument();
  });

  it("should render a login and sign up buttons", () => {
    render(
      <MemoryRouter>
        <Nav/>
      </MemoryRouter>
    )
    const loginButton = screen.getByText(/log in/i);
    expect(loginButton).toBeInTheDocument();
    const signupButton = screen.getByText(/sign up/i);
    expect(signupButton).toBeInTheDocument();
  })

});
