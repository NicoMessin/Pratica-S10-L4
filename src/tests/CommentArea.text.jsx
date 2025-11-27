import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import CommentArea from "./components/CommentArea";

describe("CommentArea component (smoke test)", () => {
  it("renders without crashing", () => {
    render(<CommentArea asin="123" />);


    const addComment = screen.getByText(/AddComment/i, { exact: false });
    expect(addComment).toBeInTheDocument();

    const commentList = screen.getByText(/CommentList/i, { exact: false });
    expect(commentList).toBeInTheDocument();
  });
});