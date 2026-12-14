import { useMutation } from '@tanstack/react-query';
import {
  getDiaryLogExcelApi,
  getDiaryLogHistoryExcelApi,
  getDiaryLogStatusExcelApi,
} from '../../api/diary';
import { getFileTemplateApi } from '../../api/file';
import { getMedicineStockExcelApi } from '../../api/medicine';
import { getMytreatmentExcelApi } from '../../api/my-treatment';
import { getStudentExcelApi } from '../../api/student';
import { getWorkerExcelApi } from '../../api/worker';
import { useModal } from './useModal';
import {
  getUsageStatusStudentHealthConsultationExcelApi,
  getUsageStatusStudentHealthConsultationOidExcelApi,
  getUsageStatusStudentHighFrequencyExcelApi,
  getUsageStatusStudentHospitalTransferExcelApi,
  getUsageStatusStudentHospitalTransferOidExcelApi,
} from '../../api/usage-status';
import { getOwnerMedicineExcelDownloadApi } from '../../api/owner-medicine';
import { getOwnerFrequencyExcelDownloadApi } from '../../api/owner-frequency';
import {
  getOwnerSymptomExcelDownloadApi,
  getOwnerSymptomTop10ByRegionExcelDownloadApi,
  getOwnerSymptomTop10ByTargetCategoryExcelDownloadApi,
} from '../../api/owner-symptom';
import { getOwnerRoomExcelDownloadApi } from '../../api/owner-room';
import {
  getStatisticsAllExcelDownloadApi,
  getStatisticsCategoryExcelDownloadApi,
  getStatisticsEventExcelDownloadApi,
  getStatisticsGradeExcelDownloadApi,
  getStatisticsHospitalExcelDownloadApi,
} from '../../api/statistics';
import { getOwnerTreatmentSearchExcelDownloadApi } from '../../api/owner-treatment';
import {
  getOwnerAdminSettingsUserExcelDownloadApi,
  getOwnerAdminSettingsSchoolExcelDownloadApi,
} from '../../api/owner-admin-settings';

/**
 * @description : 엑셀 다운로드 훅
 * @param apiName : 호출할 API 이름
 * @param depth : 모달 깊이
 * @param name : 다운로드 파일 이름
 * @param format : 다운로드 파일 형식 (xlsx, xls, csv)
 * @returns useMutation 훅
 */

/*
1. 사용법

const { mutate: excelDownload } = useExcelDownload({
  apiName: 'getStudentExcelApi',
  depth: 2,
  name: '학생_목록',
  format: 'xlsx',
});

excelDownload(searchParams);
*  */

export const apiMap = {
  getDiaryLogExcelApi,
  getStudentExcelApi,
  getWorkerExcelApi,
  getFileTemplateApi,
  getMytreatmentExcelApi,
  getMedicineStockExcelApi,
  getDiaryLogStatusExcelApi,
  getUsageStatusStudentHospitalTransferExcelApi,
  getUsageStatusStudentHighFrequencyExcelApi,
  getUsageStatusStudentHealthConsultationExcelApi,
  getUsageStatusStudentHospitalTransferOidExcelApi,
  getUsageStatusStudentHealthConsultationOidExcelApi,
  getOwnerMedicineExcelDownloadApi,
  getOwnerFrequencyExcelDownloadApi,
  getOwnerSymptomExcelDownloadApi,
  getOwnerRoomExcelDownloadApi,
  getDiaryLogHistoryExcelApi,
  getStatisticsAllExcelDownloadApi,
  getStatisticsGradeExcelDownloadApi,
  getStatisticsHospitalExcelDownloadApi,
  getStatisticsCategoryExcelDownloadApi,
  getStatisticsEventExcelDownloadApi,
  getOwnerSymptomTop10ByTargetCategoryExcelDownloadApi,
  getOwnerSymptomTop10ByRegionExcelDownloadApi,
  getOwnerTreatmentSearchExcelDownloadApi,
  getOwnerAdminSettingsUserExcelDownloadApi,
  getOwnerAdminSettingsSchoolExcelDownloadApi,
  // getOwnerTreatmentExcelDownloadApi,
};

export const useExcelDownload = ({
  apiName,
  depth = 2,
  name = '엑셀_파일',
  format = 'xlsx',
}: {
  apiName: keyof typeof apiMap;
  depth: number;
  name: string;
  format?: 'xlsx' | 'xls' | 'csv';
}) => {
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: unknown) => {
      const apiFn = apiMap[apiName] as (arg: unknown) => any;
      if (!apiFn) throw new Error(`API ${apiName} not found`);
      return apiFn(data);
    },
    onSuccess: (res: any) => {
      if (res?.status === 200) {
        const blob = new Blob([res.data], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
        const blobUrl = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${name}.${format}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);

        handleModal({
          isOpen: true,
          contents: '다운로드가 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      if (res?.status === 204) {
        handleModal({
          isOpen: true,
          contents: '다운로드 할 내용이 없습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      if (res?.status >= 400) {
        handleModal({
          isOpen: true,
          contents: '시스템 오류가 발생했습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
    },
    onError: async (error: any) => {
      // console.log('err', error);
      if (error.response?.data instanceof Blob) {
        const text = await error.response.data.text();
        const json = JSON.parse(text);

        handleModal({
          isOpen: true,
          contents: json.message, // ⭐ throw한 message
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: '시스템 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
