import { useMutation } from '@tanstack/react-query';
import { useModal } from './useModal';
import {
  getUsageStatusStudentHealthConsultationOidExcelApi,
  getUsageStatusStudentHospitalTransferOidExcelApi,
} from '../../api/usage-status';

export const apiMap = {
  getUsageStatusStudentHospitalTransferOidExcelApi,
  getUsageStatusStudentHealthConsultationOidExcelApi,
};

export const useFileExport = ({
  apiName,
  depth = 2,
  name = '엑셀_파일',
  format = 'xlsx',
}: {
  apiName: keyof typeof apiMap;
  depth: number;
  name: string;
  format?: 'xlsx' | 'xls' | 'csv' | 'pdf';
}) => {
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: async (data: any) => {
      const apiFn = apiMap[apiName];
      if (!apiFn) throw new Error(`API ${apiName} not found`);
      return apiFn(data);
    },
    onSuccess: (res: any) => {
      if (res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '파일 데이터를 불러왔습니다.',
          type: 'alert',
          depth,
        });
        return new Blob([res.data], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
      }
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '파일 불러오기 실패',
        type: 'alert',
        depth,
      });
    },
  });
};
