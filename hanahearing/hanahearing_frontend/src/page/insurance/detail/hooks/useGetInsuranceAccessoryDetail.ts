import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getInsuranceAccessoryDetailApi } from '../../../../api/insurance/accessory';
import { FileInfo, InsuranceAccessoryDetailRes } from '../interface';
import { useParams } from 'react-router-dom';

type AccessoryDetailRaw = InsuranceAccessoryDetailRes & {
  prescriptionFiles?: FileInfo[];
  prescriptionTestFiles?: FileInfo[];
  paymentReceiptFiles?: FileInfo[];
  taxInvoiceFiles?: FileInfo[];
  hearingAidBarcodeFiles?: FileInfo[];
  identificationFiles?: FileInfo[];
  inspectionConfirmationFiles?: FileInfo[];
  otherDocumentsFiles?: FileInfo[];
};

const isFileInfo = (value: unknown): value is FileInfo => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<FileInfo>;
  return (
    typeof candidate.fileKey === 'string' &&
    typeof candidate.fileUrl === 'string' &&
    typeof candidate.fileOrgName === 'string'
  );
};

// 백엔드 하위호환(단건/복수 필드 공존) 응답을 프론트 표준 배열 필드로 정규화한다.
const normalizeFileList = (
  data: AccessoryDetailRaw,
  listField: keyof AccessoryDetailRaw,
  legacyField: keyof InsuranceAccessoryDetailRes,
): FileInfo[] => {
  const listValue = data[listField];
  if (Array.isArray(listValue)) return listValue;
  const legacyValue = data[legacyField];
  if (Array.isArray(legacyValue)) return legacyValue;
  if (isFileInfo(legacyValue)) return [legacyValue];
  return [];
};

const normalizeAccessoryDetail = (
  data: AccessoryDetailRaw,
): InsuranceAccessoryDetailRes => ({
  ...data,
  prescriptionFile: normalizeFileList(
    data,
    'prescriptionFiles',
    'prescriptionFile',
  ),
  prescriptionTestFile: normalizeFileList(
    data,
    'prescriptionTestFiles',
    'prescriptionTestFile',
  ),
  paymentReceiptFile: normalizeFileList(
    data,
    'paymentReceiptFiles',
    'paymentReceiptFile',
  ),
  taxInvoiceFile: normalizeFileList(data, 'taxInvoiceFiles', 'taxInvoiceFile'),
  hearingAidBarcodeFile: normalizeFileList(
    data,
    'hearingAidBarcodeFiles',
    'hearingAidBarcodeFile',
  ),
  identificationFile: normalizeFileList(
    data,
    'identificationFiles',
    'identificationFile',
  ),
  inspectionConfirmationFile: normalizeFileList(
    data,
    'inspectionConfirmationFiles',
    'inspectionConfirmationFile',
  ),
  otherDocumentsFile: normalizeFileList(
    data,
    'otherDocumentsFiles',
    'otherDocumentsFile',
  ),
});

export const useGetInsuranceAccessoryDetail =
  (): UseQueryResult<InsuranceAccessoryDetailRes | null> => {
    const { id: insuranceAccessoryId } = useParams<{
      id: string;
    }>();

    return useQuery({
      queryFn: () =>
        getInsuranceAccessoryDetailApi(Number(insuranceAccessoryId)),
      queryKey: ['getInsuranceAccessoryDetail', insuranceAccessoryId],
      select: (data) => {
        const result = data?.data?.result as AccessoryDetailRaw | null;
        if (!result) return null;
        return normalizeAccessoryDetail(result);
      },
      enabled: Number(insuranceAccessoryId) > 0,
    });
  };
