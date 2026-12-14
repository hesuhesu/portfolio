/**
 * @file 선적서류 Tab2 — Invoice·P/L 템플릿 분리 선택 hook
 * @description 업체 1개 + Invoice 템플릿·P/L 템플릿 각 0~1개 선택 (동일 유형 중복 불가)
 * @apis GET /api/ocr/companies · GET /api/ocr/templates
 * @see Tab2.tsx
 * @see useShippingDocumentCompanyTemplate.ts — Tab1 단일 템플릿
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
  isTemplateDocumentTypeInv,
  isTemplateDocumentTypePl,
} from '../../../../common/utils/templateDocumentTypeUtils';
import type { InvPlTemplateSelection } from './invPlTemplateUtils';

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

const buildTemplateOptions = (
  templates: GetOcrTemplatesFormContents[],
  placeholder: string,
) => [
  { value: '', label: placeholder },
  ...templates.map((template) => ({
    value: String(template.id ?? ''),
    label: formatTemplateLabel(template),
  })),
];

/**
 * Tab2 업체·Invoice/P/L 템플릿 선택
 * - 각 유형(INV, PL)당 최대 1개 — 별도 셀렉트로 분리
 * - 미선택 시 OCR은 표준 추출(templateId 없음)
 */
export const useShippingDocumentInvPlTemplates = () => {
  const [companyId, setCompanyId] = useState('');
  const [invoiceTemplateId, setInvoiceTemplateId] = useState('');
  const [plTemplateId, setPlTemplateId] = useState('');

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

  // 업체 변경 시 Invoice·P/L 템플릿 선택 초기화
  useEffect(() => {
    setInvoiceTemplateId('');
    setPlTemplateId('');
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

  const invoiceTemplates = useMemo(
    () =>
      (templateList?.contents ?? []).filter((item) =>
        isTemplateDocumentTypeInv(item.type),
      ),
    [templateList],
  );

  const plTemplates = useMemo(
    () =>
      (templateList?.contents ?? []).filter((item) =>
        isTemplateDocumentTypePl(item.type),
      ),
    [templateList],
  );

  const invoiceTemplateOptions = useMemo(() => {
    if (!companyId) {
      return [{ value: '', label: '업체를 먼저 선택' }];
    }
    if (isTemplateError) {
      return [{ value: '', label: '템플릿 목록을 불러올 수 없습니다.' }];
    }
    if (!isTemplateFetched) {
      return [{ value: '', label: '템플릿 불러오는 중…' }];
    }
    if (invoiceTemplates.length === 0) {
      return [{ value: '', label: '등록된 Invoice 템플릿 없음' }];
    }
    return buildTemplateOptions(invoiceTemplates, 'Invoice 템플릿 선택');
  }, [
    companyId,
    isTemplateError,
    isTemplateFetched,
    invoiceTemplates,
  ]);

  const plTemplateOptions = useMemo(() => {
    if (!companyId) {
      return [{ value: '', label: '업체를 먼저 선택' }];
    }
    if (isTemplateError) {
      return [{ value: '', label: '템플릿 목록을 불러올 수 없습니다.' }];
    }
    if (!isTemplateFetched) {
      return [{ value: '', label: '템플릿 불러오는 중…' }];
    }
    if (plTemplates.length === 0) {
      return [{ value: '', label: '등록된 P/L 템플릿 없음' }];
    }
    return buildTemplateOptions(plTemplates, 'P/L 템플릿 선택');
  }, [companyId, isTemplateError, isTemplateFetched, plTemplates]);

  const isCompanySelectDisabled = false;
  const isInvoiceTemplateSelectDisabled =
    !companyId ||
    !isTemplateFetched ||
    isTemplateError ||
    invoiceTemplates.length === 0;
  const isPlTemplateSelectDisabled =
    !companyId ||
    !isTemplateFetched ||
    isTemplateError ||
    plTemplates.length === 0;

  /** OCR·재추출 콜백에 전달할 선택 스냅샷 */
  const templateSelection: InvPlTemplateSelection = useMemo(
    () => ({
      invoiceTemplateId: invoiceTemplateId || undefined,
      plTemplateId: plTemplateId || undefined,
    }),
    [invoiceTemplateId, plTemplateId],
  );

  const resetTemplateSelection = () => {
    setInvoiceTemplateId('');
    setPlTemplateId('');
  };

  return {
    companyId,
    setCompanyId,
    invoiceTemplateId,
    setInvoiceTemplateId,
    plTemplateId,
    setPlTemplateId,
    templateSelection,
    resetTemplateSelection,
    companyOptions,
    invoiceTemplateOptions,
    plTemplateOptions,
    isCompanyFetched,
    isTemplateFetched,
    isCompanySelectDisabled,
    isInvoiceTemplateSelectDisabled,
    isPlTemplateSelectDisabled,
  };
};
