import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import BookList from "./components/BookList";


const books = [
  { asin: "1", title: "Libro 1" },
  { asin: "2", title: "Libro 2" },
  { asin: "3", title: "Libro 3" },
];



describe("BookList component", () => {
  it("renders as many SingleBook cards as books in prop", () => {
    render(<BookList books={books} />);

    const bookCards = screen.getAllByTestId("single-book-card");
    expect(bookCards.length).toBe(books.length);
  });

  it("filters books based on search input", () => {
    render(<BookList books={books} />);

    const searchInput = screen.getByPlaceholderText("Cerca un libro");

    fireEvent.change(searchInput, { target: { value: "Libro 1" } });

    const visibleCards = screen.getAllByTestId("single-book-card");

    expect(visibleCards.length).toBe(1);
    expect(visibleCards[0]).toHaveTextContent("Libro 1");
  });

  it("shows all books again when search input is cleared", () => {
    render(<BookList books={books} />);

    const searchInput = screen.getByPlaceholderText("Cerca un libro");


    fireEvent.change(searchInput, { target: { value: "Libro 1" } });
    fireEvent.change(searchInput, { target: { value: "" } });

    const allCards = screen.getAllByTestId("single-book-card");
    expect(allCards.length).toBe(books.length);
  });
});