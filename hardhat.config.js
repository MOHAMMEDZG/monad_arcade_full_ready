require("@nomicfoundation/hardhat-ethers");
require('dotenv').config();

module.exports = {
    solidity: '0.8.24',
    networks: {
        hardhat: {},
        monadTestnet: {
            url: process.env.RPC_URL || 'https://testnet-rpc.monad.xyz',
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
        }
    }
};