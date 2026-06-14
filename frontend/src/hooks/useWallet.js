import { useContext } from 'react';
import WalletContext from '../context/WalletContext';

/**
 * Hook to access wallet state and actions.
 * Returns { balance, transactions, addTransaction, ... }.
 */
export const useWallet = () => useContext(WalletContext);

export default useWallet;
