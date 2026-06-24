const { ethers } = require("hardhat");

async function main() {
    console.log("Deploying contracts...");

    const Token = await ethers.getContractFactory("MyToken");
    const token = await Token.deploy();

    await token.waitForDeployment();

    const tokenAddress = await token.getAddress();

    console.log("Token:", tokenAddress);

    const Staking = await ethers.getContractFactory("Staking");

    const staking = await Staking.deploy(tokenAddress);

    await staking.waitForDeployment();

    console.log(
        "Staking:",
        await staking.getAddress()
    );
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });