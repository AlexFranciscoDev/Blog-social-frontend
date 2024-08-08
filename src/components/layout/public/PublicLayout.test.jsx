import { screen, render } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { PublicLayout } from "./PublicLayout";
import { Login } from "../../user/Login";
import useAuth from "../../../hooks/useAuth";
import { PrivateLayout } from "../private/PrivateLayout";
import { Discover } from "../../post/Discover";
import { vi } from "vitest";

// Mockear useAuth hook
vi.mock("../../../hooks/useAuth");

describe("PublicLayout testing", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    })

    test("render component correctly", () => {
        useAuth.mockReturnValue({ auth: {} }); // Mockear con un objeto vació por defecto
        const { container } = render(
            <MemoryRouter>
                <PublicLayout />
            </MemoryRouter>
        )
        expect(container).toBeInTheDocument();
    })
    // If the user didn't login it has to redirect to the login page
    // We indicate that the 
    test('render outlet when auth.id is falsy', () => {
        useAuth.mockReturnValue({ auth: {} });
        const { getByText } = render(
            <MemoryRouter initialEntries={['/login']}>
                <Routes>
                    <Route path="/" element={<PublicLayout />}>
                        <Route path="login" element={<Login />} />
                    </Route>
                </Routes>
            </MemoryRouter>
        )
        expect(getByText(/Welcome to Our Digital Square: Where Connections Come to Life/i)).toBeInTheDocument();
    })

    test('render the blog page when auth.id is truthy', () => {
        // Mock del valor auth.id
        useAuth.mockReturnValue({ auth: { _id: '1234' } });

        // Mock de localStorage para que el userId sea truthy
        vi.spyOn(Storage.prototype, 'getItem').mockImplementation((key) => {
            return key === 'user' ? '1234' : null;
        });

        global.fetch = vi.fn(() =>
            Promise.resolve({
                json: () => Promise.resolve({ posts: [{ id: 1, title: 'Post 1' }] }),
            })
        );
        
        const { container } = render(
            <MemoryRouter initialEntries={['/']}>
                <Routes>
                    <Route path="/" element={<PublicLayout />} />
                    <Route path='/blog' element={<PrivateLayout />}>
                        <Route index element={<Discover />}></Route>
                    </Route>
                </Routes>
            </MemoryRouter>
        )
        screen.debug();
        console.log(container.innerHTML);
        // expect(container.innerHTML).toContain('Social Blog');
    })
})