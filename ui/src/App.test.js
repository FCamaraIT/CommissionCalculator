import { render, screen, fireEvent } from "@testing-library/react";

import App from "./App";

jest.mock("./hooks/useCommisionCalculator", () => ({
  useCommisionCalculator: () => ({
    isLoading: false,
    results: {
      fCamaraCommissionAmount: 300,
      competitorCommissionAmount: 250,
    },
    calculate: jest.fn(),
  }),
}));

test("renders App", () => {
  render(<App />);

  expect(screen.getByText("FCamara Commission Calculator")).toBeInTheDocument();
});

test("renders input fields and calculate button", () => {
  render(<App />);

  expect(
    screen.getByRole("spinbutton", { name: /Local Sales Count/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("spinbutton", { name: /Foreign Sales Count/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("spinbutton", { name: /Average Sale Amount/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /Calculate/i })
  ).toBeInTheDocument();
});

test("shows commission result after calculation", async () => {
  render(<App />);
  // Fill inputs
  const localInput = screen.getByRole("spinbutton", {
    name: /Local Sales Count/i,
  });
  const foreignInput = screen.getByRole("spinbutton", {
    name: /Foreign Sales Count/i,
  });
  const averageInput = screen.getByRole("spinbutton", {
    name: /Average Sale Amount/i,
  });

  fireEvent.change(localInput, { target: { value: "2" } });
  fireEvent.change(foreignInput, { target: { value: "1" } });
  fireEvent.change(averageInput, { target: { value: "100" } });

  // Click calculate
  fireEvent.click(screen.getByRole("button", { name: /Calculate/i }));

  // Wait for commission result to appear
  expect(
    await screen.findByText(/Total FCamara commission:/i)
  ).toBeInTheDocument();
  expect(
    await screen.findByText(/Total Competitor commission:/i)
  ).toBeInTheDocument();
});
