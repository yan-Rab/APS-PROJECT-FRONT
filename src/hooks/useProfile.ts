import { useContext } from 'react';
import { ProfileContext } from '../context/profile/ProfileContext';

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error('useProfile deve ser usado dentro de um UserProvider');
  }

  return context;
}