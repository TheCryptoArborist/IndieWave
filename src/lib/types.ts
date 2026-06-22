export type CampaignStatus =
  | "Created"
  | "Funded"
  | "Accepted"
  | "ProofSubmitted"
  | "Approved"
  | "Paid"
  | "Refunded"
  | "Disputed"
  | "Cancelled";

export type Artist = {
  id: string;
  name: string;
  walletAddress: string;
  socialLinks: string[];
  uploadedTracks: string[];
  activeCampaigns: number;
  campaignHistory: string[];
};

export type DJ = {
  id: string;
  name: string;
  walletAddress: string;
  location: string;
  genres: string[];
  pricePerCampaign: number;
  verificationStatus: "verified" | "pending";
  rating: number;
  completedCampaigns: number;
  reputationScore: number;
};

export type ProofSubmission = {
  id: string;
  campaignId: string;
  djWallet: string;
  artistWallet: string;
  trackTitle: string;
  proofUri: string;
  submittedAt: string;
  verificationStatus: "Pending" | "Verified" | "Rejected" | "Disputed";
  verifierAddress?: string;
};

export type Campaign = {
  id: string;
  onChainObjectId: string;
  artistId: string;
  djId?: string;
  artistWallet: string;
  djWallet?: string;
  trackTitle: string;
  trackHash: string;
  artistName: string;
  djName?: string;
  genre: string;
  targetLocation: string;
  budgetUsd: number;
  vibeAmount: number;
  status: CampaignStatus;
  proofRequirements: string[];
  proofUri?: string;
  suiTransactionDigest: string;
  createdDate: string;
  expirationDate: string;
};

export type TransactionRecord = {
  id: string;
  campaignId: string;
  type: string;
  amountVibe: number;
  feeVibe: number;
  digest: string;
  status: "simulated" | "localnet" | "testnet";
  createdAt: string;
};
