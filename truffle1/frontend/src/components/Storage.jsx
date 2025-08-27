// src/components/Storage.jsx
import { useState, useEffect } from 'react';
import Web3 from 'web3';
import contractData from '../contracts/SimpleStorage.json';

const Storage = () => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [storedValue, setStoredValue] = useState(0);
  const [newValue, setNewValue] = useState('');
  const [loading, setLoading] = useState(false);

  // Initialize Web3 and contract
  useEffect(() => {
    const init = async () => {
      try {
        // Check if MetaMask is installed
        if (window.ethereum) {
          const web3Instance = new Web3(window.ethereum);
          
          // Request account access
          await window.ethereum.request({ method: 'eth_requestAccounts' });
          setWeb3(web3Instance);
          
          // Get accounts
          const accounts = await web3Instance.eth.getAccounts();
          setAccount(accounts[0]);
          
          // Initialize contract
          const networkId = await web3Instance.eth.net.getId();
          const deployedNetwork = contractData.networks[networkId];
          
          const contractInstance = new web3Instance.eth.Contract(
            contractData.abi,
            deployedNetwork && deployedNetwork.address
          );
          setContract(contractInstance);
          
          // Load initial value
          const value = await contractInstance.methods.get().call();
          setStoredValue(value);
        } else {
          alert('Please install MetaMask!');
        }
      } catch (error) {
        console.error('Initialization error:', error);
      }
    };
    
    init();
  }, []);

  const handleSetValue = async () => {
    if (!contract || !newValue) return;
    
    setLoading(true);
    try {
      await contract.methods.set(Number(newValue)).send({ from: account });
      const updatedValue = await contract.methods.get().call();
      setStoredValue(updatedValue);
    } catch (error) {
      console.error('Error setting value:', error);
    }
    setLoading(false);
  };

  return (
    <div className="storage-container">
      <h1>Simple Storage DApp</h1>
      <p>Connected Account: <strong>{account}</strong></p>
      
      <div className="storage-display">
        <h2>Stored Value: <span>{storedValue}</span></h2>
      </div>
      
      <div className="storage-controls">
        <input
          type="number"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          placeholder="Enter new value"
        />
        <button onClick={handleSetValue} disabled={loading}>
          {loading ? 'Processing...' : 'Set Value'}
        </button>
      </div>
    </div>
  );
};

export default Storage;