import React, { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { ArcadeTokenABI, CatchGameABI, FlipGameABI, SpinGameABI, CONTRACTS } from './contracts/config'

export default function App(){
  const [account, setAccount] = useState(null)
  const [signer, setSigner] = useState(null)
  const [balance, setBalance] = useState("0")

  async function fetchBalance(){
    if(!signer || !account) return
    const token = new ethers.Contract(CONTRACTS.ArcadeToken.address, ArcadeTokenABI, signer)
    const b = await token.balanceOf(account)
    setBalance(ethers.utils.formatUnits(b, 18))
  }

  useEffect(()=>{
    if(window.ethereum){
      // nothing until connect
    }
  },[])

  async function connect(){
    if(!window.ethereum) return alert('Install MetaMask')
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
    setAccount(accounts[0])
    const p = new ethers.providers.Web3Provider(window.ethereum)
    setSigner(p.getSigner())
       fetchBalance()
  }

  async function approve(tokenAddress, spender, amount){
    if(!signer) return alert('Connect wallet')
    const token = new ethers.Contract(tokenAddress, ArcadeTokenABI, signer)
    const tx = await token.approve(spender, ethers.utils.parseUnits(String(amount), 18))
    await tx.wait()
    alert('Approved')
  }

  async function playCatch(){
    if(!signer) return alert('Connect wallet')
    const contract = new ethers.Contract(CONTRACTS.CatchGame.address, CatchGameABI, signer)
    const tx = await contract.play()
    await tx.wait()
    alert('Played Catch')
    fetchBalance()
  }

  async function playFlip(){
    if(!signer) return alert('Connect wallet')
    const contract = new ethers.Contract(CONTRACTS.FlipGame.address, FlipGameABI, signer)
    const tx = await contract.flip(true)
    await tx.wait()
    alert('Played Flip')
    fetchBalance()
  }

  async function playSpin(){
    if(!signer) return alert('Connect wallet')
    const contract = new ethers.Contract(CONTRACTS.SpinGame.address, SpinGameABI, signer)
    const tx = await contract.spin(3)
    await tx.wait()
    alert('Played Spin')
    fetchBalance()
  }

  return (
    <div className="container">
      <h1>Monad Arcade — Play on Testnet</h1>
      <div style={{marginTop:12}}>
        {account ? (
          <div>
            Connected: {account}<br/>
            Balance: {balance} ARC <br/>
            <button onClick={fetchBalance} style={{marginTop:8}}>Refresh</button>
          </div>
        ) : (
          <button onClick={connect}>Connect Wallet</button>
        )}
      </div>

      <div className="card">
        <h3>Catch Game</h3>
        <p>Stake 10 ARC, win 20 ARC (example)</p>
        <button onClick={()=>approve(CONTRACTS.ArcadeToken.address, CONTRACTS.CatchGame.address, 100)}>Approve for Catch</button>
        <button onClick={playCatch} style={{marginLeft:8}}>Play Catch</button>
      </div>

      <div className="card">
        <h3>Flip Game</h3>
        <p>Stake 5 ARC, guess coin flip</p>
        <button onClick={()=>approve(CONTRACTS.ArcadeToken.address, CONTRACTS.FlipGame.address, 50)}>Approve for Flip</button>
        <button onClick={playFlip} style={{marginLeft:8}}>Play Flip</button>
      </div>

      <div className="card">
        <h3>Spin Game</h3>
        <p>Stake 15 ARC, lucky number to win</p>
        <button onClick={()=>approve(CONTRACTS.ArcadeToken.address, CONTRACTS.SpinGame.address, 200)}>Approve for Spin</button>
        <button onClick={playSpin} style={{marginLeft:8}}>Play Spin</button>
      </div>
    </div>
  )
}