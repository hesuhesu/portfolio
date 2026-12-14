import React, {
  useRef,
  useState,
  DragEvent,
  CSSProperties,
  useEffect,
} from 'react';
import { useModal } from '../../hooks/useModal';

interface FileUploaderProps {
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  label?: string;
  preview?: boolean;
  className?: string;
  emptyView?: React.ReactNode;
  style?: CSSProperties;
  onFileSelect: (files: File[]) => void;
  modalDepth?: number;
  initialFiles?: File[]; // ✅ 추가
}

const FileUploader: React.FC<FileUploaderProps> = ({
  accept = 'image/*',
  maxSize = 5 * 1024 * 1024,
  maxFiles = 1,
  label = '클릭 또는 드래그하여 파일을 업로드하세요.',
  preview = true,
  className = '',
  emptyView = null,
  style,
  onFileSelect,
  modalDepth = 5,
  initialFiles,
}) => {
  const { handleModal } = useModal();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!initialFiles || initialFiles.length === 0) return;

    setFiles(initialFiles);

    // preview URL 세팅
    if (preview) {
      const urls = initialFiles.map((file) => {
        if ('preview' in file && typeof (file as any).preview === 'string') {
          return (file as any).preview;
        }
        return URL.createObjectURL(file);
      });

      setPreviewUrls(urls);

      // cleanup
      return () => urls.forEach((url) => URL.revokeObjectURL(url));
    }
  }, [initialFiles]);

  /** 파일 처리 */
  const processFiles = (fileList: FileList | File[]) => {
    const selectedFiles = Array.from(fileList);
    const availableSlots = maxFiles - files.length;

    if (availableSlots <= 0) {
      handleModal({
        isOpen: true,
        title: '업로드 개수 제한',
        contents: `최대 ${maxFiles}개의 파일만 업로드할 수 있습니다.`,
        type: 'alert',
        depth: modalDepth,
      });
      return;
    }

    const filesToAdd = selectedFiles.slice(0, availableSlots);

    filesToAdd.forEach((file) => {
      if (file.size > maxSize) {
        handleModal({
          isOpen: true,
          title: '파일 크기 초과',
          contents: `파일 크기가 너무 큽니다. 최대 ${Math.round(maxSize / 1024 / 1024)}MB까지 가능합니다.`,
          type: 'alert',
          depth: modalDepth,
        });
        return;
      }

      if (preview && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviewUrls((prev) => [...prev, e.target?.result as string]);
        };
        reader.readAsDataURL(file);
      }
    });

    const updatedFiles = [...files, ...filesToAdd];
    setFiles(updatedFiles);
    onFileSelect(updatedFiles);
  };

  /** 파일 삭제 */
  const handleRemove = (index: number) => {
    const removedFile = files[index];
    const updatedFiles = files.filter((_, idx) => idx !== index);
    const updatedPreviewUrls = previewUrls.filter((_, idx) => idx !== index);

    setFiles(updatedFiles);
    setPreviewUrls(updatedPreviewUrls);
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
    onFileSelect(updatedFiles);
  };

  /** Input change */
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
  };

  /** Drag & drop */
  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) processFiles(e.dataTransfer.files);
  };

  /** 영역 클릭 */
  const onClickArea = (e: React.MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  /** CSS 스타일 */
  const containerStyle: CSSProperties = {
    borderRadius: '8px',
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    cursor: 'pointer',
    maxWidth: '598px',
    maxHeight: '598px',
    ...style,
  };

  const navButtonStyle: CSSProperties = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(255,255,255,0.8)',
    border: 'none',
    borderRadius: '50%',
    padding: '8px',
    cursor: 'pointer',
    zIndex: 10,
  };

  const removeButtonStyle: CSSProperties = {
    position: 'absolute',
    top: '8px',
    right: '8px',
    background: '#fff',
    color: '#EE5454',
    fontSize: '10px',
    fontWeight: 'bolder',
    width: '18px',
    height: '18px',
    border: '1px solid #F1F1F1',
    borderRadius: '50%',
    cursor: 'pointer',
    zIndex: 10,
  };

  const indicatorStyle: CSSProperties = {
    position: 'absolute',
    bottom: '8px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'rgba(0,0,0,0.5)',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
  };

  return (
    <div className={className} style={{ width: '100%' }} onClick={onClickArea}>
      <div
        style={containerStyle}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        {/* 이미지 없음 */}
        {previewUrls.length === 0 ? (
          emptyView ? (
            emptyView
          ) : (
            <span style={{ color: '#999' }}>{label}</span>
          )
        ) : (
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '598px',
              maxHeight: '598px',
              marginBottom: '10px',
            }}
          >
            {/* Left nav */}
            {currentIndex > 0 && (
              <button
                style={{ ...navButtonStyle, left: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) => prev - 1);
                }}
              >
                ◀
              </button>
            )}

            {/* 이미지 */}
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <img
                src={previewUrls[currentIndex]}
                alt={`이미지 ${currentIndex + 1}`}
                style={{
                  maxWidth: '598px',
                  maxHeight: '598px',
                  display: 'block',
                }}
              />
              <button
                style={removeButtonStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(currentIndex);
                }}
              >
                ✕
              </button>
            </div>

            {/* Right nav */}
            {currentIndex < previewUrls.length - 1 && (
              <button
                style={{ ...navButtonStyle, right: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) => prev + 1);
                }}
              >
                ▶
              </button>
            )}

            {/* Indicator */}
            <div style={indicatorStyle}>
              {currentIndex + 1} / {previewUrls.length}
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type='file'
          className='display-none'
          accept={accept}
          multiple={maxFiles > 1}
          style={{ display: 'none' }}
          onChange={onInputChange}
        />
      </div>
    </div>
  );
};

export default FileUploader;
