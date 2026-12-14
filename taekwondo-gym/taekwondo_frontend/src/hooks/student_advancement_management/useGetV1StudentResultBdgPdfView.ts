import { useQuery } from '@tanstack/react-query';
import { getV1StudentResultBdgPdfViewApi } from '../../api/student_audit_management';

export const useGetV1StudentResultBdgPdfView = (pdf_id: string | null) => {
  return useQuery({
    queryKey: ['getV1StudentResultBdgPdfView', pdf_id],
    queryFn: () => getV1StudentResultBdgPdfViewApi(pdf_id),
    enabled: !!pdf_id,
  });
};
