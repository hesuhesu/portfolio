/**
 * @file 선적서류 업로드 — 업체·템플릿 선택 hook
 * @description GET /api/ocr/companies · GET /api/ocr/templates (OCR 전용, role 1 조회)
 * @see pages/shipping-document-management/shipping-document-upload/features/Tab1.tsx
 */
import { useEffect, useMemo, useState } from 'react';
import { useGetOcrCompanies } from '../../../../hooks/OCR/useGetOcrCompanies';
import { useGetOcrTemplates } from '../../../../hooks/OCR/useGetOcrTemplates';
import {
  defaultGetOcrCompaniesApiForm,
  defaultGetOcrTemplatesApiForm,
  GetOcrTemplatesFormContents,
} from '../../../../interfaces/OCR';
import {
  formatTemplateDocumentTypeLabel,
  isTemplateDocumentTypeBl,
  isTemplateDocumentTypeInvOrPl,
} from '../../../../common/utils/templateDocumentTypeUtils';

/** 탭별 노출할 템플릿 type — B/L 탭 vs INV+P/L 탭 */
export type ShippingDocumentTabKind = 'BL' | 'INV_PL';

const COMPANY_LIST_PARAMS = {
  ...defaultGetOcrCompaniesApiForm,
  page: '1',
  size: '10000',
  searchKeyword: '',
};

/** 셀렉트 라벨 — 업체관리 Tab1 과 동일 type 표기 */
const formatTemplateLabel = (template: GetOcrTemplatesFormContents) => {
  const name = template.name ?? '-';
  const typeLabel = formatTemplateDocumentTypeLabel(template.type);
  if (typeLabel === '-') return name;
  return `${name} (${typeLabel})`;
};

const filterTemplatesByTab = (
  contents: GetOcrTemplatesFormContents[] | undefined,
  tabKind: ShippingDocumentTabKind,
) => {
  const list = contents ?? [];
  if (tabKind === 'BL') {
    return list.filter((item) => isTemplateDocumentTypeBl(item.type));
  }
  return list.filter((item) => isTemplateDocumentTypeInvOrPl(item.type));
};

/**
 * 업체·템플릿 선택 상태와 API 목록 옵션
 * - OCR API 전용 조회 (업체관리·템플릿관리 권한과 분리된 queryKey)
 * - templateId·companyId 는 선택 사항 (미입력 시 표준 추출·공통 룰)
 */
export const useShippingDocumentCompanyTemplate = (
  tabKind: ShippingDocumentTabKind,
) => {
  const [companyId, setCompanyId] = useState('');
  const [templateId, setTemplateId] = useState('');

  const {
    data: companyList,
    isFetched: isCompanyFetched,
    isError: isCompanyError,
  } = useGetOcrCompanies(COMPANY_LIST_PARAMS);

  const {
    data: templateList,
    isFetched: isTemplateFetched,
    isError: isTemplateError,
  } = useGetOcrTemplates(
    companyId
      ? {
          ...defaultGetOcrTemplatesApiForm,
          companyId,
          page: '1',
          size: '10000',
        }
      : undefined,
  );

  // 업체 변경 시 템플릿 선택 초기화
  useEffect(() => {
    setTemplateId('');
  }, [companyId]);

  const companyOptions = useMemo(() => {
    if (isCompanyError) {
      return [{ value: '', label: '업체 목록을 불러올 수 없습니다.' }];
    }
    if (!isCompanyFetched) {
      return [{ value: '', label: '업체 불러오는 중…' }];
    }
    const contents = companyList?.contents ?? [];
    if (contents.length === 0) {
      return [{ value: '', label: '등록된 업체 없음' }];
    }
    return [
      { value: '', label: '업체 선택' },
      ...contents.map((company) => ({
        value: String(company.id ?? ''),
        label: company.name ?? '-',
      })),
    ];
  }, [isCompanyError, isCompanyFetched, companyList]);

  const filteredTemplates = useMemo(
    () => filterTemplatesByTab(templateList?.contents, tabKind),
    [templateList, tabKind],
  );

  const templateOptions = useMemo(() => {
    if (!companyId) {
      return [{ value: '', label: '업체를 먼저 선택' }];
    }
    if (isTemplateError) {
      return [{ value: '', label: '템플릿 목록을 불러올 수 없습니다.' }];
    }
    if (!isTemplateFetched) {
      return [{ value: '', label: '템플릿 불러오는 중…' }];
    }
    if (filteredTemplates.length === 0) {
      return [{ value: '', label: '등록된 템플릿 없음' }];
    }
    return [
      { value: '', label: '템플릿 선택' },
      ...filteredTemplates.map((template) => ({
        value: String(template.id ?? ''),
        label: formatTemplateLabel(template),
      })),
    ];
  }, [companyId, isTemplateError, isTemplateFetched, filteredTemplates]);

  const isCompanySelectDisabled = false;
  const isTemplateSelectDisabled =
    !companyId ||
    !isTemplateFetched ||
    isTemplateError ||
    filteredTemplates.length === 0;

  return {
    companyId,
    setCompanyId,
    templateId,
    setTemplateId,
    companyOptions,
    templateOptions,
    isCompanyFetched,
    isTemplateFetched,
    isCompanySelectDisabled,
    isTemplateSelectDisabled,
  };
};
