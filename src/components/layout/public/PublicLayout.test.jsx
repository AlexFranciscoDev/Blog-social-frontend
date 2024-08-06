import { screen, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { PublicLayout } from "./PublicLayout";
import useAuth from "../../../hooks/useAuth";
import { vi } from "vitest";

// Mockear useAuth hook
vi.mock("../../../hooks/useAuth");

describe("PublicLayout testing", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    })

    test("render component correctly", () => {
        useAuth.mockReturnValue({auth: {}}); // Mockear con un objeto vació por defecto
        const {container} = render(
            <MemoryRouter>
                <PublicLayout />
            </MemoryRouter>
        )
        expect(container).toBeInTheDocument();
    })
})