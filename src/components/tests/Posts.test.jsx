import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom"; // Used for <Link>
import { Posts } from "../post/Posts";
import { vi } from "vitest";


// Instead of using the real version of this (useAuth), use this fake version, so you can control it.
vi.mock("../../hooks/useAuth", () => ({
    // esModule indicates that we are using export default, import...
    __esModule: true,
    default: () => ({ auth: { _id: "auth-1" } })
}));

// Instead of using a real version of useProfile, use this mock
vi.mock("../../hooks/useProfile", () => ({
    __esModule: true,
    default: () => ({
        user: { _id: "" },
        getProfileData: vi.fn()
    })
    // jest.fn() creates a fake function, it does nothing, and u can chek if it was called, how many times, what parameters were passed...
}))

vi.mock("react-time-ago", () => ({
    __esModule: true,
    default: <span>time-ago</span>
}))

vi.mock("../post/ModalPost", () => ({
    // Instead of using ModalPost, it uses this fake component.
    // For this test we just need to check that the button works.
    ModalPost: () => null
}))

describe("<Posts />", () => {
    test("Render the component...", () => {
        render(
            <MemoryRouter>
                <Posts />
            </MemoryRouter>
        )
        expect(document.querySelector(".myposts-container")).toBeInTheDocument();
    })
})

describe("<Posts /> - fetch and render", () => {
    // Clean all mocks
    beforeEach(() => {
        vi.restoreAllMocks();
    })
    // 1) Simulated token from localStorage
    test("Fetch and render a post", async () => {
        vi.spyOn(Storage.prototype, "getItem").mockReturnValue("token-123");
        // 2) Mock of fetch => return 1 post
        global.fetch = vi.fn().mockResolvedValue({
            json: async () => ({
                status: "Success",
                posts: {
                    docs: [
                        {
                            _id: "post-1",
                            image: "img.jpg",
                            title: "Mi post",
                            content: "Contenido del post",
                            created_at: new Date().toISOString(),
                        },
                    ],
                    totalPages: 1,
                },
            }),
        });

        // 3) Render
        render(
            <MemoryRouter>
                <Posts />
            </MemoryRouter>
        );

        screen.debug();

        // 4) Assertions (findBy)
        expect(await screen.getByText("Mi post")).toBeInTheDocument();
    })
})