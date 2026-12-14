import { z } from 'zod';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FileType } from '../../types/file';
import FileUploader from './FileUploader';
import {
  getPdfPageCount,
  navigateToNextPage,
  navigateToPreviousPage,
  clampPageNumber,
  cleanPdfUrlForPageCount,
  type PdfNavigationResult,
  clearPdfPageCountCache,
} from '../../utils/pdfUtils';

export const PropsSchema = z.object({
  fileDomain: z.string(),
  fileList: z.array(z.custom<File | FileType>()),
  selectedFileKey: z.string().optional(),
  height: z
    .number()
    .optional()
    .refine((val) => val === undefined || val >= 120, {
      message: 'height는 120 이상',
    }),
  width: z.number().optional(),
  labelId: z.number().optional(),
  accept: z.string().optional(),
  multiple: z.boolean().optional(),
  disabled: z.boolean().optional(),
  onChangeCallback: z.function().args(z.array(z.custom<File>())).optional(),
  onDeleteCallback: z.function().args(z.custom<Number>()).optional(),
});

export type Props = z.infer<typeof PropsSchema>;

export default function useFileUploaderDnd(props: Props) {
  let validProps: Partial<Props> = {};

  const shapedSchema = PropsSchema.shape;

  for (const shapedSchemaKey in shapedSchema) {
    const key = shapedSchemaKey as keyof typeof shapedSchema;
    const fieldSchema = z.object({
      [key]: shapedSchema[key],
    });

    const result = fieldSchema.safeParse({
      [key]: props[key],
    });
    if (result.success) {
      validProps = { ...validProps, [key]: result.data[key as keyof Props] };
    }
  }

  const fileDomain = validProps.fileDomain ?? '';
  const fileList = validProps.fileList ?? [];
  const selectedFileKey = validProps.selectedFileKey;
  const height = validProps.height ?? 141;
  const width = validProps.width ?? 576.56;
  const labelId = validProps.labelId ?? 1;
  const label = `file-uploader-dnd-${labelId}`;
  const accept = validProps.accept;
  const multiple = validProps.multiple;
  const disabled = validProps.disabled;
  const onChangeCallback = validProps.onChangeCallback;
  const onDeleteCallback = validProps.onDeleteCallback;

  const [files, setFiles] = useState<(File | FileType)[]>([]);
  const [dragOver, setDragOver] = useState<boolean>(false);
  const [currentPdfPage, setCurrentPdfPage] = useState<number>(1);
  const [pdfTotalPages, setPdfTotalPages] = useState<number>(0);
  const [pdfLoading, setPdfLoading] = useState<boolean>(false);
  const prevFileListRef = useRef<(File | FileType)[]>([]);

  useEffect(() => {
    const isSame =
      fileList.length === prevFileListRef.current.length &&
      fileList.every((file, i) => {
        const prev = prevFileListRef.current[i];
        if (file instanceof File && prev instanceof File) {
          return (
            file.name === prev.name &&
            file.size === prev.size &&
            file.lastModified === prev.lastModified
          );
        }
        if (!(file instanceof File) && !(prev instanceof File)) {
          return file.fileKey === prev.fileKey;
        }
        return false;
      });

    if (!isSame) {
      prevFileListRef.current = fileList;
      setFiles(fileList);

      // fileList가 변경되면 PDF 페이지를 1로 리셋
      setCurrentPdfPage(1);
      setPdfTotalPages(0);
      setPdfLoading(false);
    }
  }, [fileList]);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOver(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);

    if (e.dataTransfer) {
      const { files: transferFiles } = e.dataTransfer;

      if (transferFiles) {
        const fileList = Array.from(transferFiles);
        addFileCallback(fileList);
      }
    }
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files: targetFiles } = e.target;

    if (targetFiles) {
      const fileList = Array.from(targetFiles);
      addFileCallback(fileList);
      e.target.value = '';
      onChangeCallback && onChangeCallback(fileList);
    }
  };

  const addFileCallback = (fileList: File[]) => {
    if (multiple) {
      setFiles((prev) => [...prev, ...fileList]);
    } else {
      const file = fileList.at(0) as File;
      setFiles([file]);
    }
  };

  const removeFile = (idx: number) => {
    const list = files.filter((_, i) => idx !== i);
    setFiles(list);
  };

  // PDF 파일의 총 페이지 수를 로드하는 함수
  const loadPdfPageCount = async (pdfUrl: string) => {
    try {
      setPdfLoading(true);
      const pageCount = await getPdfPageCount(pdfUrl);
      setPdfTotalPages(pageCount);

      // 현재 페이지가 유효하지 않으면 첫 페이지로 이동
      const validPage = clampPageNumber(currentPdfPage, pageCount);
      if (validPage !== currentPdfPage) {
        setCurrentPdfPage(validPage);
      }
    } catch (error) {
      console.error('PDF 페이지 수 로드 실패:', error);
      setPdfTotalPages(1);
    } finally {
      setPdfLoading(false);
    }
  };

  // PDF 네비게이션 함수들
  const pdfNavigation = {
    // 다음 페이지로 이동
    goToNextPage: (): PdfNavigationResult => {
      if (!hasPdfFile()) {
        return {
          newPage: currentPdfPage,
          canNavigate: false,
          reason: 'invalid_page',
        };
      }

      const result = navigateToNextPage(currentPdfPage, pdfTotalPages);
      if (result.canNavigate) {
        setCurrentPdfPage(result.newPage);
      }
      return result;
    },

    // 이전 페이지로 이동
    goToPreviousPage: (): PdfNavigationResult => {
      if (!hasPdfFile()) {
        return {
          newPage: currentPdfPage,
          canNavigate: false,
          reason: 'invalid_page',
        };
      }

      const result = navigateToPreviousPage(currentPdfPage, pdfTotalPages);
      if (result.canNavigate) {
        setCurrentPdfPage(result.newPage);
      }
      return result;
    },

    // 특정 페이지로 이동
    goToPage: (page: number): void => {
      if (!hasPdfFile() || pdfTotalPages === 0) {
        return;
      }

      const validPage = clampPageNumber(page, pdfTotalPages);
      setCurrentPdfPage(validPage);
    },

    // 첫 페이지로 이동
    goToFirstPage: (): void => {
      if (!hasPdfFile()) {
        return;
      }

      setCurrentPdfPage(1);
    },

    // 마지막 페이지로 이동
    goToLastPage: (): void => {
      if (!hasPdfFile() || pdfTotalPages === 0) {
        return;
      }

      setCurrentPdfPage(pdfTotalPages);
    },

    // 현재 상태 정보
    getCurrentPage: () => currentPdfPage,
    getTotalPages: () => pdfTotalPages,
    isLoading: () => pdfLoading,
    hasPdf: () => hasPdfFile(),
    canGoNext: () =>
      hasPdfFile() && currentPdfPage < pdfTotalPages && pdfTotalPages > 0,
    canGoPrevious: () =>
      hasPdfFile() && currentPdfPage > 1 && pdfTotalPages > 0,
    getPageInfo: () => {
      if (!hasPdfFile()) {
        return 'PDF 파일이 없습니다';
      }

      if (pdfLoading) {
        return '로딩 중...';
      }

      if (pdfTotalPages === 0) {
        return 'PDF 로드 실패';
      }

      return `${currentPdfPage} / ${pdfTotalPages}`;
    },
  };

  // PDF 파일인지 안전하게 확인하는 함수
  const isPdfFile = (file: File | FileType): boolean => {
    try {
      const fileName = file instanceof File ? file.name : file.fileOrgName;
      if (!fileName || typeof fileName !== 'string') {
        return false;
      }

      const fileExtension = fileName.split('.').pop()?.toLowerCase();
      return fileExtension === 'pdf';
    } catch (error) {
      console.warn('파일 확장자 확인 중 오류:', error);
      return false;
    }
  };

  // 선택된 파일이 있으면 그 파일만 미리보기 대상으로 사용한다.
  const previewItems = useMemo(() => {
    const items = files.map((file, index) => ({ file, index }));
    const targetFileKey = selectedFileKey;
    if (!targetFileKey) {
      return items;
    }

    const selectedItem = items.find(
      ({ file }) => !(file instanceof File) && file.fileKey === targetFileKey,
    );
    return selectedItem ? [selectedItem] : items;
  }, [files, selectedFileKey]);

  useEffect(() => {
    // 목록에서 파일을 선택하면 항상 1페이지부터 다시 보여준다.
    setCurrentPdfPage(1);
  }, [selectedFileKey]);

  // 현재 미리보기 대상에 PDF가 있는지 확인
  const hasPdfFile = (): boolean => {
    return previewItems.some(({ file }) => isPdfFile(file));
  };

  // 미리보기 파일이 변경될 때 첫 번째 PDF 파일의 페이지 수를 로드
  useEffect(() => {
    const firstPdfFile = previewItems.find(({ file }) => isPdfFile(file))?.file;

    if (firstPdfFile) {
      try {
        const baseFileUrl = (() => {
          if (firstPdfFile instanceof File) {
            return URL.createObjectURL(firstPdfFile);
          } else {
            if (!firstPdfFile.fileKey || !fileDomain) {
              throw new Error('파일 키 또는 도메인이 없습니다.');
            }
            return `${process.env.REACT_APP_FILE_SERVER_URL}/${fileDomain}/${firstPdfFile.fileKey}`;
          }
        })();

        // 페이지 수 파악을 위해 clean URL 사용 (페이지 파라미터 없이)
        const cleanUrl = cleanPdfUrlForPageCount(baseFileUrl);
        console.log('PDF 페이지 수 로딩 시작:', {
          baseFileUrl,
          cleanUrl,
          hasPageParam: baseFileUrl.includes('page='),
          actualCleanUrl: cleanUrl,
        });

        // 개발 중에는 캐시를 강제로 클리어해서 항상 새로 계산
        if (process.env.NODE_ENV === 'development') {
          clearPdfPageCountCache(cleanUrl);
          console.log('개발 모드: PDF 캐시 강제 클리어됨');
        }
        loadPdfPageCount(cleanUrl).catch((error) => {
          console.error('PDF 페이지 수 로딩 실패:', error);
          // 완전히 실패한 경우 수동으로 2페이지로 설정 (임시)
          console.warn('⚠️ 임시 조치: 페이지 수를 2로 설정합니다.');
          setPdfTotalPages(2);
          setPdfLoading(false);
        });
      } catch (error) {
        console.error('PDF 파일 URL 생성 실패:', error);
        setPdfTotalPages(0);
        setCurrentPdfPage(1);
        setPdfLoading(false);
      }
    } else {
      // PDF 파일이 없으면 상태 초기화
      setPdfTotalPages(0);
      setCurrentPdfPage(1);
      setPdfLoading(false);
    }
  }, [previewItems, fileDomain]);

  const Uploader = () =>
    useMemo(
      () => (
        <>
          <FileUploader
            onChange={handleChange}
            id={label}
            accept={accept}
            multiple={multiple}
            disabled={disabled}
          />
          <label
            className={'w-100 pointer'}
            htmlFor={`file-uploader-dnd-${labelId}`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <div
              className={`file_upload_area ${dragOver ? 'drag-over' : ''}`}
              style={{
                height: `${height + 20}px`,
                width: `${width}px`,
              }}
            >
              {files.length === 0 && (
                <>
                  <img
                    className="mb-10px"
                    src={process.env.PUBLIC_URL + '/assets/icons/icon_file.png'}
                    alt=""
                  />
                  <div>
                    첨부할 파일을 끌어다 놓거나
                    <br />
                    <span>찾아보기</span>
                  </div>
                </>
              )}

              {previewItems.length !== 0 && (
                <div
                  style={{
                    maxWidth: `${width}px`,
                    overflowX: 'auto',
                    overflowY: 'hidden',
                  }}
                >
                  <div
                    className="d-flex flex-nowrap justify-content-center gap-1"
                    style={{
                      minWidth: 'max-content',
                    }}
                  >
                    {previewItems.map(({ file, index: originalIndex }) => {
                      const fileUrl = (() => {
                        if (file instanceof File) {
                          return URL.createObjectURL(file);
                        } else {
                          return `${process.env.REACT_APP_FILE_SERVER_URL}/${fileDomain}/${file.fileKey}`;
                        }
                      })();

                      // PDF 파일인지 안전하게 확인
                      if (isPdfFile(file)) {
                        return (
                          <div
                            className="file-uploader-dnd-pdf-wrapper"
                            key={originalIndex}
                            style={{
                              position: 'relative',
                              width: `${width}px`,
                              height: `${height}px`,
                            }}
                          >
                            <embed
                              src={`${fileUrl}?page=${currentPdfPage}#view=FitH&zoom=100&toolbar=0&navpanes=0`}
                              type="application/pdf"
                              width="100%"
                              height="100%"
                              style={{
                                display: 'block',
                                pointerEvents: 'none',
                                scrollbarWidth: 'none',
                                msOverflowStyle: 'none',
                              }}
                            />
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/img-X.svg'
                              }
                              alt=""
                              className="file-uploader-dnd-close-btn"
                              role="button"
                              style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                zIndex: 10,
                              }}
                              onClick={(e) => {
                                e.preventDefault();
                                removeFile(originalIndex);
                                onDeleteCallback &&
                                  onDeleteCallback(originalIndex);
                              }}
                            />
                          </div>
                        );
                      } else {
                        return (
                          <div
                            className="file-uploader-dnd-img-wrapper"
                            key={originalIndex}
                          >
                            <img
                              src={fileUrl}
                              alt=""
                              style={{
                                height: `${height}px`,
                                width: 'auto',
                                objectFit: 'contain',
                              }}
                            />
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/img-X.svg'
                              }
                              alt=""
                              className="file-uploader-dnd-close-btn"
                              role="button"
                              onClick={(e) => {
                                e.preventDefault();
                                onDeleteCallback &&
                                  onDeleteCallback(originalIndex);
                                removeFile(originalIndex);
                              }}
                            />
                          </div>
                        );
                      }
                    })}
                  </div>
                </div>
              )}
            </div>
          </label>
        </>
      ),
      [files, previewItems, currentPdfPage],
    );

  return { Uploader, files, pdfNavigation };
}
