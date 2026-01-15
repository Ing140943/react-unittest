import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { InvoiceDetails } from "./InvoiceDetails";

describe("InvoiceDetails", () => {
  const defaultProps = {
    invoiceNumber: "INV-100",
    customerName: "Test Inc.",
    amount: 95.2,
    dueDate: "09 October 2025",
    taxRate: 0.2,
    status: "paid",
  };

  it("renderes all invoice fields corrrctly", () => {
    render(<InvoiceDetails {...defaultProps} />);

    expect(screen.getByText("#Invoice: INV-100")).toBeInTheDocument();
    expect(screen.getByText("Customer: Test Inc.")).toBeInTheDocument();
    expect(screen.getByText("Amount: $95.20")).toBeInTheDocument();
    expect(screen.getByText("Tax Rate: 20%")).toBeInTheDocument();
    expect(screen.getByText("Total: $114.24")).toBeInTheDocument();
    expect(screen.getByText("paid")).toBeInTheDocument();
    expect(screen.getByText("Due Date: 09 October 2025")).toBeInTheDocument();
  });

  it("adds class 'paid' when invoice is paid", () => {
    const { container } = render(<InvoiceDetails {...defaultProps} />);
    const statusElement = container.querySelector(".status");

    expect(statusElement).toBeInTheDocument();
    expect(statusElement.classList.contains("paid")).toBe(true);
  })

  it("adds class 'overdue' when invoice is overdue", () => {
    const modifiedProps = {...defaultProps, status: "overdue" };
    const { container } = render(<InvoiceDetails {...modifiedProps} />);
    const statusElement = container.querySelector(".status");

    expect(statusElement).toBeInTheDocument();
    expect(statusElement.classList.contains("overdue")).toBe(true);
  })
});

// Unit Testing -> Smaller logic pieces / functionalities
// Integration Testing -> Adding RESTApis / External dependencies
// E2E (end-2-end) -> simulating user input / user journey