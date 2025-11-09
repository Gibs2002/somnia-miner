require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.20",
  networks: {
    somnia: {
      url: "https://rpc.testnet.somnia.network",
      accounts: ["0xPRIVATE_KEY_HERE"]
    }
  }
};
