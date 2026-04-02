import { useContext } from 'react';
import { ChildAuthContext } from '../contexts/ChildAuthContext';
export function useChildAuth() {
  const context = useContext(ChildAuthContext);
  if (context === undefined) {
    throw new Error('useChildAuth must be used within a ChildAuthProvider');
  }
  return context;
}