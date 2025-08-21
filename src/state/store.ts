import { create } from 'zustand';

export type Profile = {
  goal: 'fat_loss' | 'muscle_gain' | 'endurance';
  experience: 'beginner' | 'intermediate' | 'advanced';
  equipment: 'bodyweight' | 'dumbbells' | 'gym';
};

export type Day = { date: string; title: string; description: string; type: 'strength' | 'cardio' | 'mobility' | 'rest' };
export type Plan = { days: Day[] };

type Store = {
  profile: Partial<Profile>;
  setProfile: (p: Partial<Profile>) => void;
  plan: Plan;
  setPlan: (p: Plan) => void;
};

export const useStore = create<Store>((set) => ({
  profile: {},
  setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
  plan: { days: [] },
  setPlan: (p) => set(() => ({ plan: p })),
}));
