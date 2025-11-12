import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the problematic module
jest.mock('@web3modal/ethers/react', () => ({
  useWeb3Modal: () => ({ open: () => {} }),
  useWeb3ModalAccount: () => ({ address: undefined, chainId: undefined, isConnected: false }),
  useWeb3ModalProvider: () => ({ walletProvider: null }),
}));

// Mock the createWeb3Modal function as it's called on module load
jest.mock('@web3modal/ethers', () => ({
  createWeb3Modal: () => {},
  defaultConfig: () => ({}),
}));


test('renders welcome message and connect button', () => {
  render(<App />);

  // Check for the welcome message
  const welcomeMessage = screen.getByText(/Welcome to Your Web3 App/i);
  expect(welcomeMessage).toBeInTheDocument();

  // Check for the connect button in the initial state
  const connectButton = screen.getByText(/Connect Wallet/i);
  expect(connectButton).toBeInTheDocument();
});
