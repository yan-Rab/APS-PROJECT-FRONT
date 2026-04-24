import { useState } from 'react';
import type { ReactNode } from 'react';
import { ProfileContext } from './ProfileContext'
import type { IProfile } from './ProfileContext'

export function ProfileProvider({ children }: { children: ReactNode }) {
  const default_data = {
    id: null,
    birth_date: '',
    description: '',
    phone: '',
    profile_image: '',
    full_name: '',
    specialty: '',
    user: {
      id: null,
      email: '',
    }
  }

  const [profile, setProfile] = useState<IProfile>(default_data);


  function clearProfile() {
    setProfile(default_data);
  }

  return (
    <ProfileContext.Provider value={{ profile, setProfile, clearProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}