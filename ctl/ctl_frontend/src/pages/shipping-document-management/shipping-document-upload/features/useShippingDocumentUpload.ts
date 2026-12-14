/**
 * @file 선적 서류 업로드 — Drag & Drop·파일 선택·미리보기 공통 훅
 * @description Tab1·Tab2 공통 — PDF, JPG, PNG 업로드. 선택·드롭 후 건수별 종류 지정 모달
 * @see AssignDocumentCategoriesModal.tsx — 다중 파일 행별 종류 지정
 * @see SelectDocumentCategoryModal.tsx — 단일 파일·목록 종류 변경
 * @see documentUploadFile.ts
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  createElement,
  type ChangeEvent,
  type DragEvent,
} from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import {
  downloadLocalFile,
  getDocumentPageCount,
  getShippingDocumentPreviewMode,
  isShippingDocumentFile,
  SHIPPING_DOCUMENT_ACCEPT,
  type ShippingDocumentPreviewMode,
} from '../../../../common/utils/documentUploadFile';
import {
  buildExtractDraftFromOcrResult,
  resolveOcrDocumentSuffix,
  resolveUploadedDocumentCategory,
  withOcrDocumentSuffix,
  type OcrDocumentSuffix,
} from '../../../../common/utils/ocrDocumentFileUtils';
import { isOcrSelectableStatus } from '../hooks/shippingDocumentOcrBatchUtils';
import { generateUniqueId } from '../../../../common/utils/generateUniqueId';
import AssignDocumentCategoriesModal, {
  type DocumentCategoryAssignment,
} from '../mod/AssignDocumentCategoriesModal';
import SelectDocumentCategoryModal from '../mod/SelectDocumentCategoryModal';
import {
  addBillOfLandingGroup,
  removeBillOfLandingGroup,
  patchBillOfLandingField,
  addPackingListGroup,
  removePackingListGroup,
  patchPackingListField,
} from '../hooks/extractDraftGroupUtils';
import {
  addInvoiceLine,
  addInvoiceGroup,
  createEmptyInvoiceGroup,
  patchInvoiceHeaderField,
  patchInvoiceLineField,
  removeInvoiceLine,
  removeInvoiceGroup,
  type InvoiceHeaderField,
  type InvoiceLineField,
} from '../hooks/invoiceExtractDraftUtils';
import type { OcrExtractDraft } from '../types/ocrExtractDraft';
import type { PostOcrFormResults } from '../../../../interfaces/OCR';
import { clearAllShippingDocumentPersistence } from '../storage/clearShippingDocumentPersistence';

export type UploadStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface UploadedDocumentFile {
  id: string;
  file: File;
  uploadedAt: Date;
  /** null: 조회 중, 양수: PDF 페이지(추정) · 이미지 1장 */
  pageCount: number | null;
  status: UploadStatus;
  /** 업로드 시 선택한 문서 종류 — OCR·저장 유형 판별 */
  documentCategory: OcrDocumentSuffix;
  /** OCR 추출·사용자 수정 draft — 저장 시 POST /api/ocr/upload ocrResults 로 전달 */
  extractDraft?: OcrExtractDraft;
  /** 마지막 OCR API 원본 (재추출·취소 시 복원용) */
  ocrSnapshot?: OcrExtractDraft;
}

type FileValidator = (file: File) => boolean;

interface UseShippingDocumentUploadOptions {
  accept: string;
  validateFile: FileValidator;
  invalidMessage: string;
}

const MODAL_DEPTH = 1;

const SHIPPING_DOCUMENT_INVALID_MESSAGE =
  'PDF, JPG, PNG 파일만 업로드할 수 있습니다.';

/** 업로드 상태 → 목록 뱃지 클래스 */
export const getUploadStatusLabel = (status: UploadStatus) => {
  switch (status) {
    case 'completed':
      return { text: 'OCR 완료', className: 'status dot green' };
    case 'processing':
      return { text: '진행중', className: 'status dot blue' };
    case 'failed':
      return { text: '실패', className: 'status dot red' };
    default:
      return { text: '대기', className: 'status dot grey' };
  }
};

export const useShippingDocumentUpload = ({
  accept,
  validateFile,
  invalidMessage,
}: UseShippingDocumentUploadOptions) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { handleModal } = useModal();

  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedDocumentFile[]>(
    [],
  );
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [ocrSelectedIds, setOcrSelectedIds] = useState<string[]>([]);

  const selectedFile = useMemo(
    () => uploadedFiles.find((item) => item.id === selectedFileId) ?? null,
    [uploadedFiles, selectedFileId],
  );

  const previewMode: ShippingDocumentPreviewMode | null = selectedFile
    ? getShippingDocumentPreviewMode(selectedFile.file)
    : null;

  const showInvalidFileAlert = useCallback(() => {
    handleModal({
      isOpen: true,
      type: 'alert',
      contents: invalidMessage,
      depth: MODAL_DEPTH,
    });
  }, [handleModal, invalidMessage]);

  const resolvePageCount = useCallback(async (id: string, file: File) => {
    const pageCount = await getDocumentPageCount(file);

    setUploadedFiles((prev) => {
      // 업로드 후 삭제된 파일은 갱신하지 않음
      if (!prev.some((item) => item.id === id)) return prev;

      return prev.map((item) =>
        item.id === id
          ? { ...item, pageCount: pageCount > 0 ? pageCount : 1 }
          : item,
      );
    });
  }, []);

  /** 파일별 종류 지정 결과를 업로드 목록에 반영 */
  const applyFileAssignments = useCallback(
    (assignments: DocumentCategoryAssignment[]) => {
      if (!assignments.length) return;

      // 백엔드 OCR/저장은 접미사 필요 — 카테고리에 맞게 파일명 보정
      const newEntries: UploadedDocumentFile[] = assignments.map(
        ({ file, category }) => {
          const normalized = withOcrDocumentSuffix(file, category);
          return {
            id: generateUniqueId(),
            file: normalized,
            uploadedAt: new Date(),
            pageCount: null,
            status: 'pending' as const,
            documentCategory: category,
          };
        },
      );

      setUploadedFiles((prev) => [...newEntries, ...prev]);

      // 신규 업로드 파일은 OCR 선택에 자동 포함
      setOcrSelectedIds((prev) => [
        ...new Set([...newEntries.map((entry) => entry.id), ...prev]),
      ]);

      newEntries.forEach((entry) => {
        void resolvePageCount(entry.id, entry.file);
      });
    },
    [resolvePageCount],
  );

  /** 파일 종류 선택 모달(단일) — 확인 시 onConfirm */
  const openCategorySelectModal = useCallback(
    (
      onConfirm: (category: OcrDocumentSuffix) => void,
      options?: {
        initialCategory?: OcrDocumentSuffix | null;
        guideText?: string;
        title?: string;
      },
    ) => {
      handleModal({
        isOpen: true,
        title: options?.title ?? '파일 종류 선택',
        className: 'm_sm',
        contents: createElement(SelectDocumentCategoryModal, {
          depth: MODAL_DEPTH,
          initialCategory: options?.initialCategory,
          guideText: options?.guideText,
          onConfirm,
        }),
        depth: MODAL_DEPTH,
        type: '',
      });
    },
    [handleModal],
  );

  /** 다중 파일 종류 지정 모달 — 행별 select */
  const openMultiCategoryAssignModal = useCallback(
    (files: File[]) => {
      handleModal({
        isOpen: true,
        title: '파일 종류 지정',
        className: 'm_lg',
        contents: createElement(AssignDocumentCategoriesModal, {
          depth: MODAL_DEPTH,
          files,
          onConfirm: applyFileAssignments,
        }),
        depth: MODAL_DEPTH,
        type: '',
      });
    },
    [applyFileAssignments, handleModal],
  );

  /**
   * 유효 파일만 걸러 종류 지정 모달 오픈
   * - 1건: 단일 종류 선택 모달
   * - 2건 이상: 행별 종류 지정 모달
   */
  const openCategoryAssignFlow = useCallback(
    (fileList: FileList | File[] | null) => {
      if (!fileList) return;

      const picked = Array.from(fileList);
      if (!picked.length) return;

      const validFiles = picked.filter(validateFile);

      if (validFiles.length !== picked.length) {
        showInvalidFileAlert();
      }

      if (!validFiles.length) return;

      if (validFiles.length === 1) {
        const [file] = validFiles;
        openCategorySelectModal(
          (category) => applyFileAssignments([{ file, category }]),
          {
            initialCategory: resolveOcrDocumentSuffix(file.name),
          },
        );
        return;
      }

      openMultiCategoryAssignModal(validFiles);
    },
    [
      applyFileAssignments,
      openCategorySelectModal,
      openMultiCategoryAssignModal,
      showInvalidFileAlert,
      validateFile,
    ],
  );

  // 목록 변경 시 — 삭제된 미리보기 선택만 해제 (자동 선택 없음, 클릭·테두리 선택만)
  useEffect(() => {
    if (!uploadedFiles.length) {
      setSelectedFileId(null);
      return;
    }

    if (
      selectedFileId &&
      !uploadedFiles.some((item) => item.id === selectedFileId)
    ) {
      setSelectedFileId(null);
    }
  }, [uploadedFiles, selectedFileId]);

  // 선택 파일 object URL — useMemo로 선택과 동시에 생성(미리보기 1프레임 지연 방지)
  const previewUrl = useMemo(() => {
    if (!selectedFile) return null;
    return URL.createObjectURL(selectedFile.file);
  }, [selectedFile?.id, selectedFile?.file]);

  useEffect(() => {
    if (!previewUrl) return undefined;

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  /** 파일 피커 먼저 연 뒤, 선택 완료 시 종류 지정 모달 */
  const handleSelectClick = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    openCategoryAssignFlow(e.target.files);
    e.target.value = '';
  };

  const handleDragEnter = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const dropped = Array.from(e.dataTransfer.files ?? []);
    if (!dropped.length) return;

    // 드롭 직후 건수에 따라 단일·다중 종류 지정 모달
    openCategoryAssignFlow(dropped);
  };

  const handleSelectFile = (id: string) => {
    setSelectedFileId(id);
  };

  /** OCR 실행 대상 체크박스 토글 — 카테고리 지정 + 대기·실패·완료(재실행) */
  const toggleOcrFileSelection = useCallback(
    (id: string) => {
      setOcrSelectedIds((prev) => {
        const file = uploadedFiles.find((item) => item.id === id);
        if (
          !file ||
          !resolveUploadedDocumentCategory(file) ||
          !isOcrSelectableStatus(file.status)
        ) {
          return prev;
        }

        if (prev.includes(id)) {
          return prev.filter((itemId) => itemId !== id);
        }
        return [...prev, id];
      });
    },
    [uploadedFiles],
  );

  /** OCR 선택 가능 파일 id — 카테고리 있음 · 진행중 제외 */
  const getOcrSelectableFileIds = useCallback(
    () =>
      uploadedFiles
        .filter(
          (item) =>
            Boolean(resolveUploadedDocumentCategory(item)) &&
            isOcrSelectableStatus(item.status),
        )
        .map((item) => item.id),
    [uploadedFiles],
  );

  /** 전체 선택 — 모두 선택 시 모두 해제 */
  const toggleOcrSelectAll = useCallback(() => {
    const selectableIds = getOcrSelectableFileIds();
    if (!selectableIds.length) return;

    setOcrSelectedIds((prev) => {
      const allSelected = selectableIds.every((id) => prev.includes(id));
      if (allSelected) {
        return prev.filter((id) => !selectableIds.includes(id));
      }
      return [...new Set([...prev, ...selectableIds])];
    });
  }, [getOcrSelectableFileIds]);

  const handleRemoveFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((item) => item.id !== id));
    setOcrSelectedIds((prev) => prev.filter((itemId) => itemId !== id));
  };

  /**
   * 업로드된 파일의 문서 종류 변경
   * - 파일명 접미사 보정
   * - OCR 결과(종류 의존)는 무효화 → 대기 상태로 되돌림
   */
  const changeDocumentCategory = useCallback(
    (id: string, category: OcrDocumentSuffix) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          if (item.status === 'processing') return item;
          if (item.documentCategory === category) return item;

          return {
            ...item,
            file: withOcrDocumentSuffix(item.file, category),
            documentCategory: category,
            status: 'pending' as const,
            extractDraft: undefined,
            ocrSnapshot: undefined,
          };
        }),
      );

      // 종류 변경 후 OCR 재실행 대상으로 자동 선택
      setOcrSelectedIds((prev) =>
        prev.includes(id) ? prev : [...prev, id],
      );
    },
    [],
  );

  /** 목록에서 종류 변경 버튼 — OCR 진행 중이면 불가 */
  const handleChangeCategoryClick = useCallback(
    (id: string) => {
      const target = uploadedFiles.find((item) => item.id === id);
      if (!target || target.status === 'processing') return;

      openCategorySelectModal(
        (category) => {
          changeDocumentCategory(id, category);
        },
        {
          initialCategory: resolveUploadedDocumentCategory(target),
          title: '파일 종류 변경',
          guideText:
            '파일 종류를 변경합니다. 종류가 바뀌면 OCR 결과는 초기화됩니다.',
        },
      );
    },
    [changeDocumentCategory, openCategorySelectModal, uploadedFiles],
  );

  const setFilesStatus = useCallback((ids: string[], status: UploadStatus) => {
    setUploadedFiles((prev) =>
      prev.map((item) => (ids.includes(item.id) ? { ...item, status } : item)),
    );
  }, []);

  /** OCR API 응답 반영 — 성공만 completed, 실패 건은 pending 유지 후 markOcrFailed */
  const applyOcrResults = useCallback(
    (results: PostOcrFormResults[], targetIds?: string[]) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          let matched: PostOcrFormResults | undefined;

          if (targetIds?.length) {
            const index = targetIds.indexOf(item.id);
            if (index < 0) return item;
            matched = results[index];
            if (!matched) {
              return {
                ...item,
                status: 'pending' as UploadStatus,
                extractDraft: undefined,
                ocrSnapshot: undefined,
              };
            }
          } else {
            matched = results.find(
              (result) => result.fileName === item.file.name,
            );
            if (!matched) return item;
          }

          let draft = buildExtractDraftFromOcrResult(matched);

          // _IP — Invoice·P/L 폼 동시 편집용 draft 보강
          if (resolveUploadedDocumentCategory(item) === 'IP') {
            draft = {
              ...draft,
              invoice: draft.invoice?.length
                ? draft.invoice
                : [createEmptyInvoiceGroup()],
              packingList: draft.packingList?.length
                ? draft.packingList
                : [{ invoiceNo: '', pieces: '' }],
            };
          }

          return {
            ...item,
            status: 'completed' as UploadStatus,
            extractDraft: draft,
            ocrSnapshot: draft,
          };
        }),
      );
    },
    [],
  );

  const markOcrFailed = useCallback((ids: string[]) => {
    setUploadedFiles((prev) =>
      prev.map((item) =>
        ids.includes(item.id)
          ? {
              ...item,
              status: 'failed' as UploadStatus,
              extractDraft: undefined,
              ocrSnapshot: undefined,
            }
          : item,
      ),
    );
  }, []);

  const getPendingFileIds = useCallback(
    () =>
      uploadedFiles
        .filter((item) => item.status === 'pending')
        .map((item) => item.id),
    [uploadedFiles],
  );

  const getPendingFiles = useCallback(
    () => uploadedFiles.filter((item) => item.status === 'pending'),
    [uploadedFiles],
  );

  const updateExtractDraft = useCallback(
    (
      fileId: string,
      section: keyof OcrExtractDraft,
      field: string,
      value: string,
    ) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          if (section === 'invoice') return item;

          // BL·P/L은 배열 그룹 — 단일 필드 편집은 0번 그룹에 반영 (구 Tab1/Tab2 호환)
          if (section === 'billOfLanding') {
            return {
              ...item,
              extractDraft: {
                ...item.extractDraft,
                billOfLanding: patchBillOfLandingField(
                  item.extractDraft,
                  0,
                  field,
                  value,
                ),
              },
            };
          }

          if (section === 'packingList') {
            return {
              ...item,
              extractDraft: {
                ...item.extractDraft,
                packingList: patchPackingListField(
                  item.extractDraft,
                  0,
                  field,
                  value,
                ),
              },
            };
          }

          return item;
        }),
      );
    },
    [],
  );

  /** Invoice 그룹 헤더(invoiceNo·invoiceTotal·exporter·consignee) 갱신 */
  const updateInvoiceHeaderDraft = useCallback(
    (
      fileId: string,
      groupIndex: number,
      field: InvoiceHeaderField,
      value: string,
    ) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const invoice = patchInvoiceHeaderField(
            item.extractDraft,
            groupIndex,
            field,
            value,
          );
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              invoice,
            },
          };
        }),
      );
    },
    [],
  );

  /** Invoice 품목 라인(lines[]) 갱신 */
  const updateInvoiceLineDraft = useCallback(
    (
      fileId: string,
      groupIndex: number,
      lineIndex: number,
      field: InvoiceLineField,
      value: string,
    ) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const invoice = patchInvoiceLineField(
            item.extractDraft,
            groupIndex,
            lineIndex,
            field,
            value,
          );
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              invoice,
            },
          };
        }),
      );
    },
    [],
  );

  /** Invoice 품목 라인 추가 */
  const addInvoiceLineDraft = useCallback(
    (fileId: string, groupIndex: number) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const invoice = addInvoiceLine(item.extractDraft, groupIndex);
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              invoice,
            },
          };
        }),
      );
    },
    [],
  );

  /** Invoice 품목 라인 삭제 — 0건까지 허용 */
  const removeInvoiceLineDraft = useCallback(
    (fileId: string, groupIndex: number, lineIndex: number) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const invoice = removeInvoiceLine(
            item.extractDraft,
            groupIndex,
            lineIndex,
          );
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              invoice,
            },
          };
        }),
      );
    },
    [],
  );

  /** Invoice 그룹(송장) 추가 */
  const addInvoiceGroupDraft = useCallback((fileId: string) => {
    setUploadedFiles((prev) =>
      prev.map((item) => {
        if (item.id !== fileId) return item;
        const invoice = addInvoiceGroup(item.extractDraft);
        return {
          ...item,
          extractDraft: {
            ...item.extractDraft,
            invoice,
          },
        };
      }),
    );
  }, []);

  /** Invoice 그룹(송장) 삭제 — 최소 1건 유지 */
  const removeInvoiceGroupDraft = useCallback(
    (fileId: string, groupIndex: number) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const invoice = removeInvoiceGroup(item.extractDraft, groupIndex);
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              invoice,
            },
          };
        }),
      );
    },
    [],
  );

  /** B/L 그룹 필드 갱신 */
  const updateBillOfLandingFieldDraft = useCallback(
    (
      fileId: string,
      groupIndex: number,
      field: string,
      value: string,
    ) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const billOfLanding = patchBillOfLandingField(
            item.extractDraft,
            groupIndex,
            field,
            value,
          );
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              billOfLanding,
            },
          };
        }),
      );
    },
    [],
  );

  /** B/L 그룹 추가 */
  const addBillOfLandingGroupDraft = useCallback((fileId: string) => {
    setUploadedFiles((prev) =>
      prev.map((item) => {
        if (item.id !== fileId) return item;
        const billOfLanding = addBillOfLandingGroup(item.extractDraft);
        return {
          ...item,
          extractDraft: {
            ...item.extractDraft,
            billOfLanding,
          },
        };
      }),
    );
  }, []);

  /** B/L 그룹 삭제 — 최소 1건 유지 */
  const removeBillOfLandingGroupDraft = useCallback(
    (fileId: string, groupIndex: number) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const billOfLanding = removeBillOfLandingGroup(
            item.extractDraft,
            groupIndex,
          );
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              billOfLanding,
            },
          };
        }),
      );
    },
    [],
  );

  /** P/L 그룹 필드 갱신 */
  const updatePackingListFieldDraft = useCallback(
    (
      fileId: string,
      groupIndex: number,
      field: string,
      value: string,
    ) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const packingList = patchPackingListField(
            item.extractDraft,
            groupIndex,
            field,
            value,
          );
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              packingList,
            },
          };
        }),
      );
    },
    [],
  );

  /** P/L 그룹 추가 */
  const addPackingListGroupDraft = useCallback((fileId: string) => {
    setUploadedFiles((prev) =>
      prev.map((item) => {
        if (item.id !== fileId) return item;
        const packingList = addPackingListGroup(item.extractDraft);
        return {
          ...item,
          extractDraft: {
            ...item.extractDraft,
            packingList,
          },
        };
      }),
    );
  }, []);

  /** P/L 그룹 삭제 — 최소 1건 유지 */
  const removePackingListGroupDraft = useCallback(
    (fileId: string, groupIndex: number) => {
      setUploadedFiles((prev) =>
        prev.map((item) => {
          if (item.id !== fileId) return item;
          const packingList = removePackingListGroup(
            item.extractDraft,
            groupIndex,
          );
          return {
            ...item,
            extractDraft: {
              ...item.extractDraft,
              packingList,
            },
          };
        }),
      );
    },
    [],
  );

  const resetExtractDraft = useCallback((fileId: string) => {
    setUploadedFiles((prev) =>
      prev.map((item) =>
        item.id === fileId && item.ocrSnapshot
          ? { ...item, extractDraft: { ...item.ocrSnapshot } }
          : item,
      ),
    );
  }, []);

  /**
   * OCR 실행 시작 — 목록 전체 추출 데이터 초기화
   * - 선택(분석) 대상: processing
   * - 그 외 파일: pending (draft·snapshot 모두 삭제)
   */
  const beginOcrForTargets = useCallback((ocrTargetIds: string[]) => {
    if (!ocrTargetIds.length) return;

    const targetIdSet = new Set(ocrTargetIds);

    setUploadedFiles((prev) =>
      prev.map((item) => ({
        ...item,
        status: targetIdSet.has(item.id)
          ? ('processing' as UploadStatus)
          : ('pending' as UploadStatus),
        extractDraft: undefined,
        ocrSnapshot: undefined,
      })),
    );
  }, []);

  /** @deprecated beginOcrForTargets 사용 */
  const clearOcrExtractForFiles = useCallback(
    (ids: string[]) => {
      beginOcrForTargets(ids);
    },
    [beginOcrForTargets],
  );

  /**
   * _IP(Invoice+P/L 복합) OCR 후 — Invoice·P/L 추출 폼을 동시에 편집할 수 있도록 draft 보강
   * invTemplateId·plTemplateId 각각 적용 — P/L 미반영 시 빈 packingList 스캐폴드만 추가
   */
  const enrichIpCombinedExtractDrafts = useCallback((fileIds: string[]) => {
    if (!fileIds.length) return;

    setUploadedFiles((prev) =>
      prev.map((item) => {
        if (!fileIds.includes(item.id)) return item;
        if (resolveUploadedDocumentCategory(item) !== 'IP') return item;
        if (item.status !== 'completed') return item;

        const nextDraft = {
          ...item.extractDraft,
          invoice: item.extractDraft?.invoice?.length
            ? item.extractDraft.invoice
            : [createEmptyInvoiceGroup()],
          packingList: item.extractDraft?.packingList?.length
            ? item.extractDraft.packingList
            : [{ invoiceNo: '', pieces: '' }],
        };

        return {
          ...item,
          extractDraft: nextDraft,
          ocrSnapshot: nextDraft,
        };
      }),
    );
  }, []);

  const countByStatus = useCallback(
    (status: UploadStatus) =>
      uploadedFiles.filter((item) => item.status === status).length,
    [uploadedFiles],
  );

  const handleDownloadOriginal = () => {
    if (!selectedFile) return;
    downloadLocalFile(selectedFile.file);
  };

  /** 업체·템플릿·탭 변경 시 목록 초기화용 — 브라우저 저장소도 함께 비움 */
  const clearUploadedFiles = useCallback(() => {
    setUploadedFiles([]);
    setSelectedFileId(null);
    setOcrSelectedIds([]);
    void clearAllShippingDocumentPersistence();
  }, []);

  /** IndexedDB·sessionStorage 세션 → 업로드 목록 복원 */
  const restoreUploadedSession = useCallback(
    (payload: {
      files: UploadedDocumentFile[];
      selectedFileId: string | null;
      ocrSelectedIds: string[];
    }) => {
      setUploadedFiles(payload.files);
      setSelectedFileId(
        payload.selectedFileId &&
          payload.files.some((item) => item.id === payload.selectedFileId)
          ? payload.selectedFileId
          : (payload.files[0]?.id ?? null),
      );
      setOcrSelectedIds(
        payload.ocrSelectedIds.filter((id) =>
          payload.files.some((item) => item.id === id),
        ),
      );
    },
    [],
  );

  /**
   * OCR job 완료 후 스토리지 메타를 현재 File 목록에 병합
   * (미리보기용 File은 유지하고 status·draft만 갱신)
   */
  const syncStatusFromSessionMeta = useCallback(
    (
      metas: Array<{
        id: string;
        status: UploadStatus;
        extractDraft?: OcrExtractDraft;
        ocrSnapshot?: OcrExtractDraft;
      }>,
    ) => {
      const byId = new Map(metas.map((item) => [item.id, item]));
      setUploadedFiles((prev) =>
        prev.map((item) => {
          const meta = byId.get(item.id);
          if (!meta) return item;
          return {
            ...item,
            status: meta.status,
            extractDraft: meta.extractDraft,
            ocrSnapshot: meta.ocrSnapshot,
          };
        }),
      );
    },
    [],
  );

  const uploadZoneClassName = `file_upload_wrap col${
    isDragging ? ' file_upload_wrap--dragging' : ''
  }`;

  return {
    accept,
    fileInputRef,
    uploadedFiles,
    selectedFileId,
    selectedFile,
    ocrSelectedIds,
    previewUrl,
    previewMode,
    uploadZoneClassName,
    handleSelectClick,
    handleInputChange,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleSelectFile,
    toggleOcrFileSelection,
    toggleOcrSelectAll,
    getOcrSelectableFileIds,
    handleRemoveFile,
    handleChangeCategoryClick,
    changeDocumentCategory,
    handleDownloadOriginal,
    clearUploadedFiles,
    restoreUploadedSession,
    syncStatusFromSessionMeta,
    setFilesStatus,
    applyOcrResults,
    markOcrFailed,
    getPendingFileIds,
    getPendingFiles,
    updateExtractDraft,
    updateInvoiceHeaderDraft,
    updateInvoiceLineDraft,
    addInvoiceLineDraft,
    removeInvoiceLineDraft,
    addInvoiceGroupDraft,
    removeInvoiceGroupDraft,
    updateBillOfLandingFieldDraft,
    addBillOfLandingGroupDraft,
    removeBillOfLandingGroupDraft,
    updatePackingListFieldDraft,
    addPackingListGroupDraft,
    removePackingListGroupDraft,
    resetExtractDraft,
    beginOcrForTargets,
    clearOcrExtractForFiles,
    enrichIpCombinedExtractDrafts,
    countByStatus,
  };
};

export type ShippingDocumentUploadResult = ReturnType<
  typeof useShippingDocumentUpload
>;

/** 선적서류 통합 업로드 */
export const useShippingDocumentUploadDefaults = () =>
  useShippingDocumentUpload({
    accept: SHIPPING_DOCUMENT_ACCEPT,
    validateFile: isShippingDocumentFile,
    invalidMessage: SHIPPING_DOCUMENT_INVALID_MESSAGE,
  });

/** @deprecated Tab1·Tab2 분리 시 — useShippingDocumentUploadDefaults 와 동일 */
export const useBlDocumentUpload = useShippingDocumentUploadDefaults;
export const useInvPlDocumentUpload = useShippingDocumentUploadDefaults;
