import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Welcome from './components/Welcome'
describe('Testing mounting', ()=>{
it('check welcome', ()=>{

    render(<Welcome/>)

     const heading = screen.getByText("Benvenuti in EpiBooks!");

    expect(heading).toBeInTheDocument();
  });
});