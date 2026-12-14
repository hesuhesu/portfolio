import { useQuery } from '@tanstack/react-query';

interface OnlineUser {
  memberOid: number;
  memberName?: string;
  lastActiveTime: string;
  currentPage?: string;
  isOnline: boolean;
}

const fetchOnlineUsers = async (): Promise<OnlineUser[]> => {
  const response = await fetch('/api/online-users/list', {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch online users');
  }

  const data = await response.json();
  return data.result || [];
};

const checkUserOnline = async (memberOid: number): Promise<boolean> => {
  const response = await fetch(`/api/online-users/check/${memberOid}`, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to check user online status');
  }

  const data = await response.json();
  return data.result || false;
};

export const useOnlineUsers = (refetchInterval: number = 30000) => {
  return useQuery({
    queryKey: ['onlineUsers'],
    queryFn: fetchOnlineUsers,
    refetchInterval,
    staleTime: 10000, // 10초
  });
};

export const useUserOnlineStatus = (memberOid: number, refetchInterval: number = 30000) => {
  return useQuery({
    queryKey: ['userOnlineStatus', memberOid],
    queryFn: () => checkUserOnline(memberOid),
    refetchInterval,
    staleTime: 10000,
    enabled: !!memberOid,
  });
};