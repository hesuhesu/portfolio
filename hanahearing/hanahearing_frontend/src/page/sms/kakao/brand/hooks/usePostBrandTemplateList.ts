import { useQuery } from '@tanstack/react-query';
import { postBrandTemplatesListApi } from '../../../../../api/sms/sms';
import { GetBrandTemplatesListFormItem } from '../../../interface';

export const usePostBrandTemplateList = () => {
  return useQuery({
    queryKey: ['postBrandTemplatesList'],
    queryFn: () => postBrandTemplatesListApi(),
    select: (data) => {
      const result = data?.data?.result;
      // result 자체가 배열이거나, BrandTemplateListResponse({ data: [...] }) 형태 모두 대응
      if (Array.isArray(result))
        return result as GetBrandTemplatesListFormItem[];
      if (result?.data && Array.isArray(result.data))
        return result.data as GetBrandTemplatesListFormItem[];
      return [];
    },
  });
};
