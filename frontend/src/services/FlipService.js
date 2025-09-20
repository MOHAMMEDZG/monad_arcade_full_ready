import { ethers } from "ethers";
import FlipABI from "../abis/FlipGame.json";
import { FLIP_GAME_ADDRESS } from "../config";

export async function playFlip(choice = 0) {
    if (!window.ethereum) throw new Error("Please install MetaMask");
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const flip = new ethers.Contract(FLIP_GAME_ADDRESS, FlipABI.abi || FlipABI, signer);
    const tx = await flip.play(choice);
    return tx.wait();
}