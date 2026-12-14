import { useFormContext } from 'react-hook-form';
import { useRef, useState } from 'react';
import { OrdersItemDocumentReq } from '../../interface/register';

const UploadFileComponent = () => {
  const { setValue, watch } = useFormContext<OrdersItemDocumentReq>();
  const fileInputRefL = useRef<HTMLInputElement | null>(null);
  const fileInputRefR = useRef<HTMLInputElement | null>(null);

  const selectedFileL = watch('fileDataL');
  const selectedFileR = watch('fileDataR');

  const [isDraggingL, setIsDraggingL] = useState(false);
  const [isDraggingR, setIsDraggingR] = useState(false);

  const handleClick = (side: 'L' | 'R') => {
    if (side === 'L') {
      fileInputRefL.current?.click();
    } else {
      fileInputRefR.current?.click();
    }
  };

  const handleFileSelect = (file: File, side: 'L' | 'R') => {
    if (side === 'L') {
      setValue('fileNameL', file.name);
      setValue('fileDataL', file);
    } else {
      setValue('fileNameR', file.name);
      setValue('fileDataR', file);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    side: 'L' | 'R',
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file, side);
    }
  };

  const handleDelete = (side: 'L' | 'R') => {
    if (side === 'L') {
      setValue('fileNameL', '');
      setValue('fileDataL', null as any);
    } else {
      setValue('fileNameR', '');
      setValue('fileDataR', null as any);
    }
  };

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    side: 'L' | 'R',
  ) => {
    e.preventDefault();
    if (side === 'L') setIsDraggingL(true);
    else setIsDraggingR(true);
  };

  const handleDragLeave = (side: 'L' | 'R') => {
    if (side === 'L') setIsDraggingL(false);
    else setIsDraggingR(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, side: 'L' | 'R') => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file, side);
    }
    handleDragLeave(side);
  };

  const renderUploadBox = (
    file: File | null,
    side: 'L' | 'R',
    inputRef: React.RefObject<HTMLInputElement | null>,
    isDragging: boolean,
  ) => {
    const isImage = file?.type?.startsWith('image/');

    return (
      <div
        className="uploadbox_sm pointer"
        onClick={() => !file && handleClick(side)}
        onDragOver={(e) => handleDragOver(e, side)}
        onDragLeave={() => handleDragLeave(side)}
        onDrop={(e) => handleDrop(e, side)}
        style={{
          height: '300px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: isDragging
            ? '2px solid #007bff'
            : '1px dashed rgba(0,0,0,0.2)',
          background: isDragging ? 'rgba(0,123,255,0.05)' : 'transparent',
          transition: 'all 0.2s ease-in-out',
        }}
      >
        {!file ? (
          <>
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/uploadbox_icon.png'}
              alt=""
            />
            <div className="uploadbox_sm_text">
              {isDragging
                ? '여기에 이미지를 놓으세요'
                : '이미지 파일을 끌어다 놓거나'}
            </div>
            <div className="uploadbox_sm_btn" role="button">
              찾아보기
            </div>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              ref={inputRef}
              onChange={(e) => handleChange(e, side)}
            />
          </>
        ) : isImage ? (
          <>
            <img
              src={URL.createObjectURL(file)}
              alt={`${side}-preview`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(side);
              }}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'rgba(0,0,0,0.5)',
                color: '#fff',
                border: 'none',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              ×
            </button>
          </>
        ) : (
          <div style={{ textAlign: 'center', color: '#555', padding: '10px' }}>
            미리보기를 할 수 없는 파일 형식입니다
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(side);
              }}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'rgba(0,0,0,0.5)',
                color: '#fff',
                border: 'none',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              ×
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="table_heading mb-15px">첨부파일</div>
      <div className="table_scroll">
        <table className="table table-bordered my_table">
          <colgroup>
            <col style={{ width: '50%' }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>L 귓본 스캔파일</th>
              <th>R 귓본 스캔파일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4px">
                {renderUploadBox(
                  selectedFileL,
                  'L',
                  fileInputRefL,
                  isDraggingL,
                )}
              </td>
              <td className="p-4px">
                {renderUploadBox(
                  selectedFileR,
                  'R',
                  fileInputRefR,
                  isDraggingR,
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default UploadFileComponent;
