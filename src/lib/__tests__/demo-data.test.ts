import { describe, expect, it } from "vitest";
import { artists, campaigns, djs, proofSubmissions, transactions } from "@/lib/demo-data";
import type { CampaignStatus } from "@/lib/types";

describe("demo data", () => {
  it("matches the investor demo requirements", () => {
    expect(artists).toHaveLength(5);
    expect(djs).toHaveLength(10);
    expect(campaigns).toHaveLength(8);
    expect(proofSubmissions.length).toBeGreaterThanOrEqual(4);
    expect(transactions.length).toBeGreaterThanOrEqual(8);
  });

  it("includes every required campaign lifecycle status represented in the MVP", () => {
    const statuses = new Set(campaigns.map((campaign) => campaign.status));

    const requiredStatuses: CampaignStatus[] = ["Created", "Funded", "Accepted", "ProofSubmitted", "Approved", "Paid", "Refunded", "Disputed"];

    for (const status of requiredStatuses) {
      expect(statuses.has(status)).toBe(true);
    }
  });
});
