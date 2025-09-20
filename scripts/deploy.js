const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("🚀 Deploying contracts with owner:", deployer.address);

    // 1. نشر ArcadeToken
    const ArcadeToken = await ethers.getContractFactory("ArcadeToken");
    const token = await ArcadeToken.deploy(deployer.address);
    await token.waitForDeployment();
    const tokenAddress = await token.getAddress();
    console.log("✅ ArcadeToken deployed at:", tokenAddress);

    // 2. نشر CatchGame
    const CatchGame = await ethers.getContractFactory("CatchGame");
    const catchGame = await CatchGame.deploy(tokenAddress, deployer.address);
    await catchGame.waitForDeployment();
    console.log("✅ CatchGame deployed at:", await catchGame.getAddress());

    // 3. نشر FlipGame
    const FlipGame = await ethers.getContractFactory("FlipGame");
    const flipGame = await FlipGame.deploy(tokenAddress, deployer.address);
    await flipGame.waitForDeployment();
    console.log("✅ FlipGame deployed at:", await flipGame.getAddress());

    // 4. نشر SpinGame
    const SpinGame = await ethers.getContractFactory("SpinGame");
    const spinGame = await SpinGame.deploy(tokenAddress, deployer.address);
    await spinGame.waitForDeployment();
    console.log("✅ SpinGame deployed at:", await spinGame.getAddress());
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });