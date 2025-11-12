import { createWeb3Modal, defaultConfig } from '@web3modal/ethers'
import { useWeb3Modal, useWeb3ModalAccount, useWeb3ModalProvider } from '@web3modal/ethers/react'
import { BrowserProvider, formatEther } from 'ethers'
import { useState, useEffect } from 'react'

const projectId = 'e89c612c33256e18f0a6d0932822a944'

const mainnet = {
  chainId: 1,
  name: 'Ethereum',
  currency: 'ETH',
  explorerUrl: 'https://etherscan.io',
  rpcUrl: 'https://cloudflare-eth.com'
}

const metadata = {
  name: 'My Web3 App',
  description: 'My Web3 App description',
  url: 'https://my-web3-app.com',
  icons: ['https://my-web3-app.com/icons/my-icon.png']
}

createWeb3Modal({
  ethersConfig: defaultConfig({ metadata }),
  chains: [mainnet],
  projectId
})

function App() {
  const { open } = useWeb3Modal()
  const { address, chainId, isConnected } = useWeb3ModalAccount()
  const { walletProvider } = useWeb3ModalProvider()
  const [balance, setBalance] = useState(null)

  useEffect(() => {
    async function getBalance() {
      if (isConnected && walletProvider) {
        const provider = new BrowserProvider(walletProvider)
        const signer = await provider.getSigner()
        const userAddress = await signer.getAddress()
        const userBalance = await provider.getBalance(userAddress)
        setBalance(formatEther(userBalance))
      }
    }
    getBalance()
  }, [isConnected, walletProvider])

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Your Web3 App</h1>
        {!isConnected ? (
          <button onClick={() => open()}>Connect Wallet</button>
        ) : (
          <div>
            <p>Connected Account: {address}</p>
            {balance && <p>Balance: {balance} ETH</p>}
            <button onClick={() => open()}>Disconnect</button>
          </div>
        )}
      </header>
    </div>
  )
}

export default App
