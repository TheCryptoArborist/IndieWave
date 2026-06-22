import type { Artist, Campaign, DJ, ProofSubmission, TransactionRecord } from "./types";

const now = new Date("2026-06-21T18:00:00-05:00");

const daysFromNow = (days: number) => {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

export const artists: Artist[] = [
  {
    id: "artist-1",
    name: "Nova Lane",
    walletAddress: "0xartist010000000000000000000000000000000000000000000000000000000000",
    socialLinks: ["@novalane", "novalane.example"],
    uploadedTracks: ["Signal Bloom", "Night Relay"],
    activeCampaigns: 3,
    campaignHistory: ["campaign-1", "campaign-6"]
  },
  {
    id: "artist-2",
    name: "City Static",
    walletAddress: "0xartist020000000000000000000000000000000000000000000000000000000000",
    socialLinks: ["@citystatic", "sound.example/citystatic"],
    uploadedTracks: ["Neon Weather"],
    activeCampaigns: 1,
    campaignHistory: ["campaign-2"]
  },
  {
    id: "artist-3",
    name: "Mira Vale",
    walletAddress: "0xartist030000000000000000000000000000000000000000000000000000000000",
    socialLinks: ["@miravale"],
    uploadedTracks: ["Southside Orbit"],
    activeCampaigns: 2,
    campaignHistory: ["campaign-3", "campaign-7"]
  },
  {
    id: "artist-4",
    name: "The Low Suns",
    walletAddress: "0xartist040000000000000000000000000000000000000000000000000000000000",
    socialLinks: ["@thelowsuns"],
    uploadedTracks: ["Midnight Arcade", "Glass Room"],
    activeCampaigns: 1,
    campaignHistory: ["campaign-4"]
  },
  {
    id: "artist-5",
    name: "Kairo Bloom",
    walletAddress: "0xartist050000000000000000000000000000000000000000000000000000000000",
    socialLinks: ["@kairobloom"],
    uploadedTracks: ["Breathe in Stereo"],
    activeCampaigns: 1,
    campaignHistory: ["campaign-5", "campaign-8"]
  }
];

export const djs: DJ[] = [
  { id: "dj-1", name: "DJ Solace", walletAddress: "0xdj010000000000000000000000000000000000000000000000000000000000", location: "Atlanta, GA", genres: ["Hip-Hop", "R&B"], pricePerCampaign: 280, verificationStatus: "verified", rating: 4.8, completedCampaigns: 42, reputationScore: 92 },
  { id: "dj-2", name: "Maya Frequency", walletAddress: "0xdj020000000000000000000000000000000000000000000000000000000000", location: "Los Angeles, CA", genres: ["Pop", "Dance"], pricePerCampaign: 420, verificationStatus: "verified", rating: 4.9, completedCampaigns: 57, reputationScore: 96 },
  { id: "dj-3", name: "Spin Theory", walletAddress: "0xdj030000000000000000000000000000000000000000000000000000000000", location: "New York, NY", genres: ["Electronic", "Club"], pricePerCampaign: 500, verificationStatus: "verified", rating: 4.6, completedCampaigns: 34, reputationScore: 88 },
  { id: "dj-4", name: "Jax Meridian", walletAddress: "0xdj040000000000000000000000000000000000000000000000000000000000", location: "Chicago, IL", genres: ["House", "Soul"], pricePerCampaign: 350, verificationStatus: "verified", rating: 4.5, completedCampaigns: 29, reputationScore: 84 },
  { id: "dj-5", name: "Nocturne Radio", walletAddress: "0xdj050000000000000000000000000000000000000000000000000000000000", location: "Miami, FL", genres: ["Latin", "Dance"], pricePerCampaign: 390, verificationStatus: "verified", rating: 4.7, completedCampaigns: 38, reputationScore: 91 },
  { id: "dj-6", name: "Velvet Static", walletAddress: "0xdj060000000000000000000000000000000000000000000000000000000000", location: "Nashville, TN", genres: ["Country", "Indie"], pricePerCampaign: 240, verificationStatus: "verified", rating: 4.4, completedCampaigns: 18, reputationScore: 79 },
  { id: "dj-7", name: "K Wave", walletAddress: "0xdj070000000000000000000000000000000000000000000000000000000000", location: "Seattle, WA", genres: ["Alternative", "Rock"], pricePerCampaign: 300, verificationStatus: "verified", rating: 4.3, completedCampaigns: 24, reputationScore: 82 },
  { id: "dj-8", name: "DJ Halo", walletAddress: "0xdj080000000000000000000000000000000000000000000000000000000000", location: "Houston, TX", genres: ["Hip-Hop", "Trap"], pricePerCampaign: 330, verificationStatus: "pending", rating: 4.4, completedCampaigns: 21, reputationScore: 86 },
  { id: "dj-9", name: "Echo Cove", walletAddress: "0xdj090000000000000000000000000000000000000000000000000000000000", location: "Austin, TX", genres: ["Indie", "Folk"], pricePerCampaign: 220, verificationStatus: "pending", rating: 4.2, completedCampaigns: 16, reputationScore: 77 },
  { id: "dj-10", name: "Metro Pulse", walletAddress: "0xdj100000000000000000000000000000000000000000000000000000000000", location: "Detroit, MI", genres: ["Techno", "Electronic"], pricePerCampaign: 410, verificationStatus: "verified", rating: 4.8, completedCampaigns: 49, reputationScore: 94 }
];

export const campaigns: Campaign[] = [
  { id: "campaign-1", onChainObjectId: "0xcampaign0100000000000000000000000000000000000000000000000000", artistId: "artist-1", djId: "dj-1", artistWallet: artists[0].walletAddress, djWallet: djs[0].walletAddress, trackTitle: "Signal Bloom", trackHash: "mock-track-hash-1", artistName: "Nova Lane", djName: "DJ Solace", genre: "Hip-Hop", targetLocation: "Atlanta, GA", budgetUsd: 450, vibeAmount: 120000, status: "Created", proofRequirements: ["Venue or station name", "Timestamp", "Proof URI"], suiTransactionDigest: "9xVIBE01MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-2), expirationDate: daysFromNow(14) },
  { id: "campaign-2", onChainObjectId: "0xcampaign0200000000000000000000000000000000000000000000000000", artistId: "artist-2", djId: "dj-2", artistWallet: artists[1].walletAddress, djWallet: djs[1].walletAddress, trackTitle: "Neon Weather", trackHash: "mock-track-hash-2", artistName: "City Static", djName: "Maya Frequency", genre: "Pop", targetLocation: "Los Angeles, CA", budgetUsd: 525, vibeAmount: 145000, status: "Funded", proofRequirements: ["Show segment", "Timestamp", "Proof URI"], suiTransactionDigest: "9xVIBE02MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-3), expirationDate: daysFromNow(16) },
  { id: "campaign-3", onChainObjectId: "0xcampaign0300000000000000000000000000000000000000000000000000", artistId: "artist-3", djId: "dj-3", artistWallet: artists[2].walletAddress, djWallet: djs[2].walletAddress, trackTitle: "Southside Orbit", trackHash: "mock-track-hash-3", artistName: "Mira Vale", djName: "Spin Theory", genre: "Electronic", targetLocation: "New York, NY", budgetUsd: 600, vibeAmount: 170000, status: "Accepted", proofRequirements: ["Set list note", "Audience context", "Proof URI"], suiTransactionDigest: "9xVIBE03MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-5), expirationDate: daysFromNow(12) },
  { id: "campaign-4", onChainObjectId: "0xcampaign0400000000000000000000000000000000000000000000000000", artistId: "artist-4", djId: "dj-4", artistWallet: artists[3].walletAddress, djWallet: djs[3].walletAddress, trackTitle: "Midnight Arcade", trackHash: "mock-track-hash-4", artistName: "The Low Suns", djName: "Jax Meridian", genre: "House", targetLocation: "Chicago, IL", budgetUsd: 675, vibeAmount: 195000, status: "ProofSubmitted", proofRequirements: ["Timestamp", "Venue", "Proof URI"], proofUri: "https://proof.example.local/vibelink/campaign-4", suiTransactionDigest: "9xVIBE04MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-7), expirationDate: daysFromNow(8) },
  { id: "campaign-5", onChainObjectId: "0xcampaign0500000000000000000000000000000000000000000000000000", artistId: "artist-5", djId: "dj-5", artistWallet: artists[4].walletAddress, djWallet: djs[4].walletAddress, trackTitle: "Wave Runner", trackHash: "mock-track-hash-5", artistName: "Kairo Bloom", djName: "Nocturne Radio", genre: "Latin", targetLocation: "Miami, FL", budgetUsd: 750, vibeAmount: 220000, status: "Approved", proofRequirements: ["Timestamp", "Show context", "Proof URI"], proofUri: "https://proof.example.local/vibelink/campaign-5", suiTransactionDigest: "9xVIBE05MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-9), expirationDate: daysFromNow(6) },
  { id: "campaign-6", onChainObjectId: "0xcampaign0600000000000000000000000000000000000000000000000000", artistId: "artist-1", djId: "dj-10", artistWallet: artists[0].walletAddress, djWallet: djs[9].walletAddress, trackTitle: "Glass Room", trackHash: "mock-track-hash-6", artistName: "Nova Lane", djName: "Metro Pulse", genre: "Techno", targetLocation: "Detroit, MI", budgetUsd: 825, vibeAmount: 245000, status: "Paid", proofRequirements: ["Club name", "Timestamp", "Proof URI"], proofUri: "https://proof.example.local/vibelink/campaign-6", suiTransactionDigest: "9xVIBE06MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-15), expirationDate: daysFromNow(2) },
  { id: "campaign-7", onChainObjectId: "0xcampaign0700000000000000000000000000000000000000000000000000", artistId: "artist-3", djId: "dj-8", artistWallet: artists[2].walletAddress, djWallet: djs[7].walletAddress, trackTitle: "Club Meridian", trackHash: "mock-track-hash-7", artistName: "Mira Vale", djName: "DJ Halo", genre: "Trap", targetLocation: "Houston, TX", budgetUsd: 900, vibeAmount: 270000, status: "Disputed", proofRequirements: ["Timestamp", "Venue or station", "Proof URI"], proofUri: "https://proof.example.local/vibelink/campaign-7", suiTransactionDigest: "9xVIBE07MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-10), expirationDate: daysFromNow(4) },
  { id: "campaign-8", onChainObjectId: "0xcampaign0800000000000000000000000000000000000000000000000000", artistId: "artist-5", djId: "dj-9", artistWallet: artists[4].walletAddress, djWallet: djs[8].walletAddress, trackTitle: "Breathe in Stereo", trackHash: "mock-track-hash-8", artistName: "Kairo Bloom", djName: "Echo Cove", genre: "Indie", targetLocation: "Austin, TX", budgetUsd: 975, vibeAmount: 295000, status: "Refunded", proofRequirements: ["Timestamp", "Venue", "Proof URI"], proofUri: "https://proof.example.local/vibelink/campaign-8", suiTransactionDigest: "9xVIBE08MockSuiDigestForInvestorDemoOnly000000000", createdDate: daysFromNow(-18), expirationDate: daysFromNow(-1) }
];

export const proofSubmissions: ProofSubmission[] = campaigns
  .filter((campaign) => campaign.proofUri)
  .map((campaign, index) => ({
    id: `proof-${index + 1}`,
    campaignId: campaign.id,
    djWallet: campaign.djWallet || "",
    artistWallet: campaign.artistWallet,
    trackTitle: campaign.trackTitle,
    proofUri: campaign.proofUri || "",
    submittedAt: daysFromNow(-index - 1),
    verificationStatus: campaign.status === "Disputed" ? "Disputed" : campaign.status === "ProofSubmitted" ? "Pending" : "Verified",
    verifierAddress: campaign.status === "ProofSubmitted" ? undefined : "0xadmin00000000000000000000000000000000000000000000000000000000000000"
  }));

export const transactions: TransactionRecord[] = campaigns.map((campaign, index) => ({
  id: `tx-${index + 1}`,
  campaignId: campaign.id,
  type: campaign.status === "Paid" ? "Payout released" : campaign.status === "Refunded" ? "Refund sent" : "Escrow funded",
  amountVibe: campaign.vibeAmount,
  feeVibe: Math.round(campaign.vibeAmount * 0.025),
  digest: campaign.suiTransactionDigest,
  status: "simulated",
  createdAt: daysFromNow(-index)
}));

export const platformStats = {
  demoMode: true,
  vibeSupply: 1_000_000_000,
  platformFeeBps: 250,
  mockArtistBalance: 412_000,
  mockDjBalance: 86_500,
  treasuryBalance: 31_750
};

export function getCampaignById(id: string) {
  return campaigns.find((campaign) => campaign.id === id) || campaigns[0];
}

export function getArtistById(id: string) {
  return artists.find((artist) => artist.id === id) || artists[0];
}

export function getDjById(id: string) {
  return djs.find((dj) => dj.id === id) || djs[0];
}
