import Contact from "../Contact"
import {render , screen} from "@testing-library/react"
import "@testing-library/jest-dom"
import { describe } from "vitest";

describe("contact Us Page Test Case" , () => {
   test("Should load contact us component", () => {
  render(<Contact />);

  const heading = screen.getByRole("heading", {
    name: "Get In Touch",
  });

  expect(heading).toBeInTheDocument();
});
})

