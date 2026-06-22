import { render, screen } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "@/components/ui/status-badge";

describe("StatusBadge", () => {
  it("renders a campaign status label", () => {
    render(createElement(StatusBadge, { status: "ProofSubmitted" }));
    expect(screen.getByText("ProofSubmitted")).toBeInTheDocument();
  });
});
