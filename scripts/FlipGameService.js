import { ethers } from "ethers";
import { FLIP_GAME_ADDRESS } from "./config";
import FlipGameABI from "./abis/FlipGame.json";

export async function playFlip(choice) {
    if (!window.ethereum) throw new Error("No wallet found");

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const flipGame = new ethers.Contract(FLIP_GAME_ADDRESS, FlipGameABI, signer);

    // choice = 0 (heads) أو 1 (tails)
    const tx = await flipGame.play(choice, { value: ethers.parseEther("0.01") });
    const receipt = await tx.wait();
    return receipt;
}