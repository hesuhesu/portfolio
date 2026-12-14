interface GymInfo {
  gymId: string;
  gymName: string;
  gym_srvc_stts?: string;
}

export const getGym = (): GymInfo | null => {
  try {
    const stored = localStorage.getItem('t-nectGym');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};
