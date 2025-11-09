import React, { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { SomniaWallet } from '@somnia/wallet-sdk'

const CONTRACT_ADDRESS = "0x000000000000000000000000000000000000dEaD"
const RPC_URL = "https://rpc.testnet.somnia.network"

const ABI = [
  "function mine() public",
  "function getMined(address user) view returns (uint256)"
]

function App() {
  const [wallet, setWallet] = useState(null)
  const [account, setAccount] = useState(null)
  const [mined, setMined] = useState(0)
  const [provider, setProvider] = useState(null)

  useEffect(() => {
    const somnia = new SomniaWallet({ network: RPC_URL })
    setWallet(somnia)
  }, [])

  const connectWallet = async () => {
    const accounts = await wallet.connect()
    setAccount(accounts[0])
    const prov = new ethers.BrowserProvider(wallet.getProvider())
    setProvider(prov)
    updateMined(prov, accounts[0])
  }

  const updateMined = async (prov, user) => {
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, prov)
    const minedCount = await contract.getMined(user)
    setMined(Number(minedCount))
  }

  const handleMine = async () => {
    if (!provider || !account) {
      alert('Please connect wallet first!')
      return
    }
    const signer = await provider.getSigner()
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)
    const tx = await contract.mine()
    await tx.wait()
    await updateMined(provider, account)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center bg-white text-gray-800">
      <h1 className="text-4xl font-bold mb-4">Somnia Miner</h1>
      <p className="mb-2">Klik untuk menambang Somnium token di Somnia testnet</p>
      {!account ? (
        <button onClick={connectWallet} className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
          Connect Wallet
        </button>
      ) : (
        <p className="text-blue-600 mt-4">Connected: {account.slice(0, 6)}...{account.slice(-4)}</p>
      )}
      <button onClick={handleMine} className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600">
        Mine Somnium
      </button>
      <p className="mt-4 text-lg">Total mined: <strong>{mined}</strong></p>
    </div>
  )
}

export default App
