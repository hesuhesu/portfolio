import { useQuery } from '@tanstack/react-query';
import { get1004bangBoardDrugQnaSummaryApi } from '../../api/1004-bang';

export const useGet1004bangBoardDrugQnaSummary = (key: string) => {
  return useQuery({
    queryKey: ['get1004bangBoardDrugQnaSummary'],
    queryFn: () => get1004bangBoardDrugQnaSummaryApi(),
    enabled: key === '의약품 Q&A',
    select: (data) => data?.data?.result ?? [],
  });
};
