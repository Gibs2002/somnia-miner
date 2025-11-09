async function main() {
  const Miner = await ethers.getContractFactory("SomniaMiner");
  const miner = await Miner.deploy();
  await miner.deployed();
  console.log("SomniaMiner deployed to:", miner.address);
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
