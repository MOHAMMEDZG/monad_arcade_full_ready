// scripts/setup.js
const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();

    const tokenAddress = "0xe77dF27a91d1A703eeEAd63472a32D1BaD67Ca2f";
    const flipAddress = "0xecdfb08Bd9F23EaAC2b50D105C2688a337e01A84";
    const catchAddress = "0x1Ab9907DB9dbAE27B143b37b9Bd785783B1920Ed";
    const spinAddress = "0xF268877800AAfBd9971e3a36116aDcfDc5771c76";

    const token = await ethers.getContractAt("ArcadeToken", tokenAddress);

    const amount = ethers.parseEther("1000");
    console.log("Minting", amount.toString(), "to", deployer.address);
    await (await token.mint(deployer.address, amount)).wait();

    console.log("Approving games...");
    await (await token.approve(flipAddress, amount)).wait();
    await (await token.approve(catchAddress, amount)).wait();
    await (await token.approve(spinAddress, amount)).wait();

    console.log("Done: minted + approved.");
}

main().catch(e => {
    console.error(e);
    process.exit(1);
});