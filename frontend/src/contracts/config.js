// frontend/src/config.js

export const TOKEN_ADDRESS = "0xe77dF27a91d1A703eeEAd63472a32D1BaD67Ca2f";
export const CATCH_GAME_ADDRESS = "0x1Ab9907DB9dbAE27B143b37b9Bd785783B1920Ed";
export const FLIP_GAME_ADDRESS = "0xecdfb08Bd9F23EaAC2b50D105C2688a337e01A84";
export const SPIN_GAME_ADDRESS = "0xF268877800AAfBd9971e3a36116aDcfDc5771c76";

export const RPC_URL = "https://testnet-rpc.monad.xyz";

export const ArcadeTokenABI = [
    "function approve(address spender, uint256 amount) external returns (bool)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function balanceOf(address) view returns (uint256)",
    "function decimals() view returns (uint8)"
];

export const CatchGameABI = [
    "function play() external"
];

export const FlipGameABI = [
    "function flip(bool guess) external"
];

export const SpinGameABI = [
    "function spin(uint256 number) external"
];