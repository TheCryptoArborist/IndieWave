const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const digest = (index) =>
  `9xVIBE${String(index).padStart(2, "0")}MockSuiDigestForInvestorDemoOnly000000000`;

async function main() {
  await prisma.adminAction.deleteMany();
  await prisma.reputationRecord.deleteMany();
  await prisma.transactionRecord.deleteMany();
  await prisma.proofSubmission.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.artistProfile.deleteMany();
  await prisma.dJProfile.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      displayName: "IndieWave Admin",
      email: "admin@example.local",
      walletAddress: "0xadmin00000000000000000000000000000000000000000000000000000000000000",
      role: "ADMIN"
    }
  });

  const artists = [];
  for (const artist of [
    ["Nova Lane", "0xartist010000000000000000000000000000000000000000000000000000000000"],
    ["City Static", "0xartist020000000000000000000000000000000000000000000000000000000000"],
    ["Mira Vale", "0xartist030000000000000000000000000000000000000000000000000000000000"],
    ["The Low Suns", "0xartist040000000000000000000000000000000000000000000000000000000000"],
    ["Kairo Bloom", "0xartist050000000000000000000000000000000000000000000000000000000000"]
  ]) {
    const user = await prisma.user.create({
      data: {
        displayName: artist[0],
        walletAddress: artist[1],
        role: "ARTIST",
        artistProfile: {
          create: {
            artistName: artist[0],
            walletAddress: artist[1],
            socialLinks: { instagram: `@${artist[0].toLowerCase().replaceAll(" ", "")}`, website: "https://example.local" },
            uploadedTracks: [{ title: "Signal Bloom", hash: "mock-track-hash" }],
            campaignHistory: []
          }
        }
      },
      include: { artistProfile: true }
    });
    artists.push(user.artistProfile);
  }

  const djs = [];
  const djSeeds = [
    ["DJ Solace", "Atlanta, GA", ["Hip-Hop", "R&B"], 28000, 92],
    ["Maya Frequency", "Los Angeles, CA", ["Pop", "Dance"], 42000, 96],
    ["Spin Theory", "New York, NY", ["Electronic", "Club"], 50000, 88],
    ["Jax Meridian", "Chicago, IL", ["House", "Soul"], 35000, 84],
    ["Nocturne Radio", "Miami, FL", ["Latin", "Dance"], 39000, 91],
    ["Velvet Static", "Nashville, TN", ["Country", "Indie"], 24000, 79],
    ["K Wave", "Seattle, WA", ["Alternative", "Rock"], 30000, 82],
    ["DJ Halo", "Houston, TX", ["Hip-Hop", "Trap"], 33000, 86],
    ["Echo Cove", "Austin, TX", ["Indie", "Folk"], 22000, 77],
    ["Metro Pulse", "Detroit, MI", ["Techno", "Electronic"], 41000, 94]
  ];

  for (let i = 0; i < djSeeds.length; i += 1) {
    const [name, location, genres, price, score] = djSeeds[i];
    const wallet = `0xdj${String(i + 1).padStart(2, "0")}000000000000000000000000000000000000000000000000000000000000`;
    const user = await prisma.user.create({
      data: {
        displayName: name,
        walletAddress: wallet,
        role: "DJ",
        djProfile: {
          create: {
            djName: name,
            walletAddress: wallet,
            location,
            genres,
            pricePerCampaign: price,
            verificationStatus: i < 7 ? "verified" : "pending",
            rating: 4.2 + (i % 5) * 0.12,
            completedCampaigns: 8 + i * 3,
            reputationScore: score
          }
        }
      },
      include: { djProfile: true }
    });
    djs.push(user.djProfile);
  }

  const statuses = ["CREATED", "FUNDED", "ACCEPTED", "PROOF_SUBMITTED", "APPROVED", "PAID", "DISPUTED", "REFUNDED"];
  const campaigns = [];
  for (let i = 0; i < 8; i += 1) {
    const artist = artists[i % artists.length];
    const dj = djs[i % djs.length];
    const status = statuses[i];
    const campaign = await prisma.campaign.create({
      data: {
        onChainObjectId: `0xcampaign${String(i + 1).padStart(2, "0")}0000000000000000000000000000000000000000000000000000`,
        artistId: artist.id,
        djId: dj.id,
        artistWalletAddress: artist.walletAddress,
        djWalletAddress: dj.walletAddress,
        trackTitle: ["Signal Bloom", "Neon Weather", "Southside Orbit", "Midnight Arcade", "Wave Runner", "Glass Room", "Club Meridian", "Breathe in Stereo"][i],
        trackHash: `mock-track-hash-${i + 1}`,
        genre: Array.isArray(dj.genres) ? dj.genres[0] : "Indie",
        targetLocation: dj.location,
        budgetAmountUsdCents: 45000 + i * 7500,
        vibeAmount: String(120000 + i * 25000),
        status,
        proofRequirements: {
          minSpinCount: 1,
          requiredMetadata: ["venue_or_station", "timestamp", "set_or_show_context", "proof_uri"],
          notes: "MVP stores off-chain metadata reference only."
        },
        proofUri: i >= 3 ? `https://proof.example.local/vibelink/campaign-${i + 1}` : null,
        suiTransactionDigest: digest(i + 1),
        expirationDate: new Date(Date.now() + (14 + i) * 24 * 60 * 60 * 1000)
      }
    });
    campaigns.push(campaign);
  }

  for (let i = 0; i < campaigns.length; i += 1) {
    await prisma.transactionRecord.create({
      data: {
        campaignId: campaigns[i].id,
        type: i >= 5 ? "PAYOUT_RELEASED" : i >= 1 ? "CAMPAIGN_FUNDED" : "CAMPAIGN_CREATED",
        amountVibe: campaigns[i].vibeAmount,
        platformFeeVibe: String(Math.round(Number(campaigns[i].vibeAmount) * 0.025)),
        fromWalletAddress: campaigns[i].artistWalletAddress,
        toWalletAddress: i >= 5 ? campaigns[i].djWalletAddress : "0xtreasury_demo_only",
        suiTransactionDigest: digest(i + 20)
      }
    });
  }

  for (let i = 3; i < 7; i += 1) {
    await prisma.proofSubmission.create({
      data: {
        campaignId: campaigns[i].id,
        onChainProofId: `0xproof${String(i + 1).padStart(2, "0")}000000000000000000000000000000000000000000000000000000`,
        djWalletAddress: campaigns[i].djWalletAddress,
        artistWalletAddress: campaigns[i].artistWalletAddress,
        trackTitle: campaigns[i].trackTitle,
        trackHash: campaigns[i].trackHash,
        proofUri: campaigns[i].proofUri || `https://proof.example.local/vibelink/campaign-${i + 1}`,
        notes: "Demo Proof of Spin metadata reference.",
        verificationStatus: i >= 4 ? "VERIFIED" : "PENDING",
        verifierAddress: i >= 4 ? admin.walletAddress : null,
        suiTransactionDigest: digest(i + 40)
      }
    });
  }

  for (const dj of djs.slice(0, 5)) {
    await prisma.reputationRecord.create({
      data: {
        djId: dj.id,
        completedCampaigns: dj.completedCampaigns,
        disputedCampaigns: dj.reputationScore > 90 ? 0 : 1,
        artistRating: dj.rating,
        verificationStatus: dj.verificationStatus,
        reputationScore: dj.reputationScore,
        notes: "Seeded MVP placeholder. Future versions should derive this from verified campaign history."
      }
    });
  }

  await prisma.adminAction.create({
    data: {
      adminUserId: admin.id,
      targetType: "DJProfile",
      targetId: djs[0].id,
      action: "VERIFY_DJ",
      notes: "Demo admin verification action.",
      suiTransactionDigest: digest(99)
    }
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
