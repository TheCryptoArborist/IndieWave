import { createDAppKit } from "@mysten/dapp-kit-react";
import { SuiGrpcClient } from "@mysten/sui/grpc";

const GRPC_URLS = {
  testnet: process.env.NEXT_PUBLIC_SUI_TESTNET_GRPC_URL || "https://fullnode.testnet.sui.io:443",
  localnet: process.env.NEXT_PUBLIC_SUI_LOCALNET_GRPC_URL || "http://127.0.0.1:9000"
} as const;

export const dAppKit = createDAppKit({
  networks: ["testnet", "localnet"],
  createClient: (network) => new SuiGrpcClient({ network, baseUrl: GRPC_URLS[network] })
});

declare module "@mysten/dapp-kit-react" {
  interface Register {
    dAppKit: typeof dAppKit;
  }
}
