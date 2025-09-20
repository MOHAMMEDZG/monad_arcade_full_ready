import { ethers } from "ethers";
import CatchABI from "../abis/CatchGame.json";
import { CATCH_GAME_ADDRESS } from "../config";

export async function playCatch(choice = 0) {
    if (!window.ethereum) throw new Error("Please install MetaMask");
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const catchGame = new ethers.Contract(CATCH_GAME_ADDRESS, CatchABI.abi || CatchABI, signer);
    const tx = await catchGame.play(choice);
    return tx.wait();
}