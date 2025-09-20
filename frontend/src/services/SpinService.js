import { ethers } from "ethers";
import SpinABI from "../abis/SpinGame.json";
import { SPIN_GAME_ADDRESS } from "../config";

export async function playSpin(choice = 0) {
    if (!window.ethereum) throw new Error("Please install MetaMask");
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const spinGame = new ethers.Contract(SPIN_GAME_ADDRESS, SpinABI.abi || SpinABI, signer);
    const tx = await spinGame.play(choice);
    return tx.wait();
}