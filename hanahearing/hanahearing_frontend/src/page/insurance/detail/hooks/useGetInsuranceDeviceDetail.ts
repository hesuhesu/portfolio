import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getInsuranceDeviceDetailApi } from '../../../../api/insurance/device';
import { FileInfo, InsuranceDeviceDetailRes } from '../interface';
import { useParams } from 'react-router-dom';

/** API 원본(다건 필드 + 단건 별칭) — normalize 후 탭은 배열 기준으로 소비 */
type DeviceDetailRaw = InsuranceDeviceDetailRes;

const isFileInfo = (value: unknown): value is FileInfo => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<FileInfo>;
  return (
    typeof candidate.fileKey === 'string' &&
    typeof candidate.fileUrl === 'string' &&
    typeof candidate.fileOrgName === 'string'
  );
};

const normalizeFileList = (
  data: DeviceDetailRaw,
  listField: keyof DeviceDetailRaw,
  legacyField: keyof InsuranceDeviceDetailRes,
): FileInfo[] => {
  const listValue = data[listField];
  if (Array.isArray(listValue)) return listValue;
  const legacyValue = data[legacyField];
  if (Array.isArray(legacyValue)) return legacyValue;
  if (isFileInfo(legacyValue)) return [legacyValue];
  return [];
};

const normalizeDeviceDetail = (
  data: DeviceDetailRaw,
): InsuranceDeviceDetailRes => ({
  ...data,
  hearingTestFile: normalizeFileList(
    data,
    'hearingTestFiles',
    'hearingTestFile',
  ),
  fittingReportFile: normalizeFileList(
    data,
    'fittingReportFiles',
    'fittingReportFile',
  ),
  paymentReceiptFile: normalizeFileList(
    data,
    'paymentReceiptFiles',
    'paymentReceiptFile',
  ),
  taxInvoiceFile: normalizeFileList(data, 'taxInvoiceFiles', 'taxInvoiceFile'),
  identificationFile: normalizeFileList(
    data,
    'identificationFiles',
    'identificationFile',
  ),
  otherDocumentsFile: normalizeFileList(
    data,
    'otherDocumentsFiles',
    'otherDocumentsFile',
  ),
});

export const useGetInsuranceDeviceDetail =
  (): UseQueryResult<InsuranceDeviceDetailRes | null> => {
    const { id: insuranceDocumentId } = useParams<{
      id: string;
    }>();

    return useQuery({
      queryFn: () => getInsuranceDeviceDetailApi(Number(insuranceDocumentId)),
      queryKey: ['getInsuranceDeviceDetail', insuranceDocumentId],
      select: (data) => {
        const result = data?.data?.result as DeviceDetailRaw | null;
        if (!result) return null;
        return normalizeDeviceDetail(result);
      },
      enabled: Number(insuranceDocumentId) > 0,
    });
  };
