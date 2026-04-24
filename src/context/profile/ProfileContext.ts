import { createContext } from 'react';

export type IProfile = {
  id: number | null
  birth_date: string
  description: string
  full_name: string
  phone: string
  profile_image: string
  institution: number | null
  specialty: string
  crm: string
  user: {
    id: number | null
    email: string
  }
};

export type ProfileContextType = {
  profile: IProfile;
  setProfile: (profile: IProfile) => void;
  clearProfile: () => void;
};

export const ProfileContext = createContext<ProfileContextType | null>(null);