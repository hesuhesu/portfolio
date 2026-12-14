/**
 * @file 선적서류 통합 업로드 — 업체 + B/L·Invoice·P/L 템플릿 (총 4개 셀렉트)
 * @apis GET /api/ocr/companies · GET /api/ocr/templates
 * @see ShippingDocumentUploadPanel.tsx
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  isTemplateDocumentTypeInv,
  isTemplateDocumentTypePl,
} from '../../../../common/utils/templateDocumentTypeUtils';

const COMPANY_LIST_PARAMS = {
  ...defaultGetOcrCompaniesApiForm,
  page: '1',
  size: '10000',
  searchKeyword: '',
};

export type UnifiedTemplateSelection = {
  blTemplateId?: string;
  invoiceTemplateId?: string;
  plTemplateId?: string;
};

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

const buildTemplateSelectState = (
  companyId: string,
  isTemplateError: boolean,
  isTemplateFetched: boolean,
  templates: GetOcrTemplatesFormContents[],
  emptyLabel: string,
  placeholder: string,
) => {
  if (!companyId) {
    return {
      options: [{ value: '', label: '업체를 먼저 선택' }],
      disabled: true,
    };
  }
  if (isTemplateError) {
    return {
      options: [{ value: '', label: '템플릿 목록을 불러올 수 없습니다.' }],
      disabled: true,
    };
  }
  if (!isTemplateFetched) {
    return {
      options: [{ value: '', label: '템플릿 불러오는 중…' }],
      disabled: true,
    };
  }
  if (templates.length === 0) {
    return {
      options: [{ value: '', label: emptyLabel }],
      disabled: true,
    };
  }
  return {
    options: buildTemplateOptions(templates, placeholder),
    disabled: false,
  };
};

/** 업체 + B/L·Invoice·P/L 템플릿 4개 셀렉트 */
export const useShippingDocumentUnifiedTemplates = () => {
  const [companyId, setCompanyId] = useState('');
  const [blTemplateId, setBlTemplateId] = useState('');
  const [invoiceTemplateId, setInvoiceTemplateId] = useState('');
  const [plTemplateId, setPlTemplateId] = useState('');
  // 세션 hydrate 시 companyId 변경으로 템플릿이 비워지지 않도록
  const skipTemplateResetRef = useRef(false);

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

  useEffect(() => {
    if (skipTemplateResetRef.current) {
      skipTemplateResetRef.current = false;
      return;
    }
    setBlTemplateId('');
    setInvoiceTemplateId('');
    setPlTemplateId('');
  }, [companyId]);

  /** 저장소 복원 — 업체·템플릿을 한 번에 세팅 (템플릿 리셋 effect 스킵) */
  const hydrateSelection = useCallback(
    (next: {
      companyId: string;
      blTemplateId: string;
      invoiceTemplateId: string;
      plTemplateId: string;
    }) => {
      skipTemplateResetRef.current = true;
      setCompanyId(next.companyId);
      setBlTemplateId(next.blTemplateId);
      setInvoiceTemplateId(next.invoiceTemplateId);
      setPlTemplateId(next.plTemplateId);
    },
    [],
  );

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

  const blTemplates = useMemo(
    () =>
      (templateList?.contents ?? []).filter((item) =>
        isTemplateDocumentTypeBl(item.type),
      ),
    [templateList],
  );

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

  const blSelect = useMemo(
    () =>
      buildTemplateSelectState(
        companyId,
        isTemplateError,
        isTemplateFetched,
        blTemplates,
        '등록된 B/L 템플릿 없음',
        'B/L 템플릿 선택',
      ),
    [blTemplates, companyId, isTemplateError, isTemplateFetched],
  );

  const invoiceSelect = useMemo(
    () =>
      buildTemplateSelectState(
        companyId,
        isTemplateError,
        isTemplateFetched,
        invoiceTemplates,
        '등록된 Invoice 템플릿 없음',
        'Invoice 템플릿 선택',
      ),
    [companyId, invoiceTemplates, isTemplateError, isTemplateFetched],
  );

  const plSelect = useMemo(
    () =>
      buildTemplateSelectState(
        companyId,
        isTemplateError,
        isTemplateFetched,
        plTemplates,
        '등록된 P/L 템플릿 없음',
        'P/L 템플릿 선택',
      ),
    [companyId, isTemplateError, isTemplateFetched, plTemplates],
  );

  const templateSelection: UnifiedTemplateSelection = useMemo(
    () => ({
      blTemplateId: blTemplateId || undefined,
      invoiceTemplateId: invoiceTemplateId || undefined,
      plTemplateId: plTemplateId || undefined,
    }),
    [blTemplateId, invoiceTemplateId, plTemplateId],
  );

  return {
    companyId,
    setCompanyId,
    blTemplateId,
    setBlTemplateId,
    invoiceTemplateId,
    setInvoiceTemplateId,
    plTemplateId,
    setPlTemplateId,
    hydrateSelection,
    templateSelection,
    companyOptions,
    blTemplateOptions: blSelect.options,
    invoiceTemplateOptions: invoiceSelect.options,
    plTemplateOptions: plSelect.options,
    isCompanySelectDisabled: false,
    isBlTemplateSelectDisabled: blSelect.disabled,
    isInvoiceTemplateSelectDisabled: invoiceSelect.disabled,
    isPlTemplateSelectDisabled: plSelect.disabled,
  };
};
