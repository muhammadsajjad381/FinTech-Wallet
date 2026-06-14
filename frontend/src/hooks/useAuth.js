import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

/**
 * Hook to access authentication context.
 * Returns { user, login, logout }.
 */
export const useAuth = () => useContext(AuthContext);

export default useAuth;
