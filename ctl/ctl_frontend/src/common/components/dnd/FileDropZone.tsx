import { useMemo, useRef } from 'react';

type FileFormat = 'image' | 'pdf' | 'excel' | 'word';

interface FileDropZoneProps {
  files: File[];
  onChange: (files: File[]) => void;
  multiple?: boolean;
  format?: FileFormat[]; // ✅ 배열로 변경
}

// ✅ format → 실제 accept 매핑
const FORMAT_MAP: Record<FileFormat, string[]> = {
  image: ['image/*'],
  pdf: ['.pdf'],
  excel: ['.xls', '.xlsx'],
  word: ['.doc', '.docx'],
};

const FileDropZone = ({
  files,
  onChange,
  multiple = true,
  format,
}: FileDropZoneProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // ✅ accept 문자열 생성 (input용)
  const accept = useMemo(() => {
    if (!format) return undefined;

    const list = format.flatMap((f) => FORMAT_MAP[f] || []);
    return list.join(',');
  }, [format]);

  // ✅ 필터링용 리스트
  const acceptList = useMemo(() => {
    if (!format) return null;
    return format.flatMap((f) => FORMAT_MAP[f] || []);
  }, [format]);

  // ✅ 파일 필터링
  const filterFiles = (fileList: FileList) => {
    const newFiles = Array.from(fileList);

    if (!acceptList) return newFiles;

    return newFiles.filter((file) => {
      return acceptList.some((type) => {
        if (type.endsWith('/*')) {
          const base = type.replace('/*', '');
          return file.type.startsWith(base);
        }

        if (type.startsWith('.')) {
          return file.name.toLowerCase().endsWith(type.toLowerCase());
        }

        return file.type === type;
      });
    });
  };

  const addFiles = (fileList: FileList) => {
    const filteredFiles = filterFiles(fileList);

    if (multiple) {
      onChange([...files, ...filteredFiles]);
    } else {
      onChange(filteredFiles.length ? [filteredFiles[0]] : []);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    addFiles(e.target.files);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!e.dataTransfer.files) return;

    addFiles(e.dataTransfer.files);
  };

  return (
    <>
      <div
        className='file_upload_sec'
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        <p>
          업로드할 파일을 끌어다 놓거나
          <span className='point'>찾아보기</span>
        </p>

        <input
          type='file'
          multiple={multiple}
          accept={accept} // ✅ 변환된 값 사용
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
      </div>
    </>
  );
};

export default FileDropZone;
