import { Modal, Tab, Tabs } from 'react-bootstrap';
import { usePostCustomerFileCustomerIdFileType } from '../hooks/usePostCustomerFileCustomerIdFileType';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRef, useState, useEffect, useMemo } from 'react';

/** 이경사진 타입 여부 (3: L, 4: R) */
const isEarPictureType = (t: string) => t === '3' || t === '4';

/** 타입별 파일 목록 초기값 (이경사진은 R/L 분리) */
const getInitialFilesByType = (type: string): Record<string, File[]> =>
  isEarPictureType(type) ? { '3': [], '4': [] } : { [type]: [] };

/** 타입별 미리보기 인덱스 초기값 */
const getInitialIndexByType = (type: string): Record<string, number> =>
  isEarPictureType(type) ? { '3': 0, '4': 0 } : { [type]: 0 };

const AddFileModal = ({ data, type }: { data: number; type: string }) => {
  const [fileType, setFileType] = useState<string>(type);
  /** 타입(탭)별 파일 목록 - 이경사진은 R/L 각각 유지 */
  const [selectedFilesByType, setSelectedFilesByType] = useState<
    Record<string, File[]>
  >(() => getInitialFilesByType(type));
  /** 타입별 미리보기 인덱스 */
  const [currentIndexByType, setCurrentIndexByType] = useState<
    Record<string, number>
  >(() => getInitialIndexByType(type));
  const { resetModal } = useModal();
  const { mutate: postCustomerFileCustomerIdFileType } =
    usePostCustomerFileCustomerIdFileType();

  const [dragOver, setDragOver] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  /** 현재 탭의 파일 목록 / 미리보기 인덱스 */
  const files = selectedFilesByType[fileType] ?? [];
  const idx = currentIndexByType[fileType] ?? 0;

  // 현재 탭 파일 목록 변경 시 해당 탭 인덱스 보정
  useEffect(() => {
    if (files.length === 0) {
      setCurrentIndexByType((prev) => ({ ...prev, [fileType]: 0 }));
    } else if (idx >= files.length) {
      setCurrentIndexByType((prev) => ({
        ...prev,
        [fileType]: files.length - 1,
      }));
    }
  }, [fileType, files.length, idx]);

  /** 현재 탭에 파일 추가 */
  const addFiles = (newFiles: FileList | File[]) => {
    const filesArray = Array.from(newFiles);
    setSelectedFilesByType((prev) => ({
      ...prev,
      [fileType]: [...(prev[fileType] ?? []), ...filesArray],
    }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleAddPicture = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (event) => {
      const target = event.target as HTMLInputElement;
      if (target.files && target.files.length > 0) {
        addFiles(target.files);
      }
    };
    input.click();
  };

  /** 현재 탭에서 선택한 이미지 삭제 */
  const handleDeletePicture = () => {
    const list = selectedFilesByType[fileType] ?? [];
    const updated = list.filter((_, i) => i !== idx);
    setSelectedFilesByType((prev) => ({ ...prev, [fileType]: updated }));
    setCurrentIndexByType((prev) => ({
      ...prev,
      [fileType]:
        updated.length === 0
          ? 0
          : idx >= updated.length
            ? updated.length - 1
            : idx,
    }));
  };

  /** 미리보기 이전 */
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndexByType((prev) => ({
      ...prev,
      [fileType]: idx === 0 ? files.length - 1 : idx - 1,
    }));
  };

  /** 미리보기 다음 */
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndexByType((prev) => ({
      ...prev,
      [fileType]: idx === files.length - 1 ? 0 : idx + 1,
    }));
  };

  /** 이경사진일 때 R 또는 L에 파일이 하나라도 있는지 */
  const hasAnyEarPictureFiles = useMemo(() => {
    if (!isEarPictureType(type)) return false;
    const r = selectedFilesByType['4']?.length ?? 0;
    const l = selectedFilesByType['3']?.length ?? 0;
    return r + l > 0;
  }, [type, selectedFilesByType]);

  const hasCurrentTypeFiles = (selectedFilesByType[fileType] ?? []).length > 0;
  /** 저장 버튼 비활성: 이경사진은 R·L 모두 비어있을 때, 그 외는 현재 탭 비어있을 때 */
  const isSaveDisabled = isEarPictureType(type)
    ? !hasAnyEarPictureFiles
    : !hasCurrentTypeFiles;

  /** 저장: 이경사진은 R/L 각각 API 호출(최대 2회), 그 외는 1회. 성공 처리(쿼리 무효화·모달 닫기)는 훅에서 수행 */
  const handleSave = () => {
    if (isEarPictureType(type)) {
      const toSave = (
        [
          ['4', selectedFilesByType['4'] ?? []],
          ['3', selectedFilesByType['3'] ?? []],
        ] as [string, File[]][]
      ).filter(([, f]) => f.length > 0);
      if (toSave.length === 0) return;
      toSave.forEach(([t, f]) => {
        postCustomerFileCustomerIdFileType({
          customerId: data,
          fileType: t,
          files: f,
        });
      });
    } else {
      const filesToSend = selectedFilesByType[fileType] ?? [];
      if (filesToSend.length === 0) return;
      postCustomerFileCustomerIdFileType({
        customerId: data,
        fileType,
        files: filesToSend,
      });
    }
  };

  const handleClose = () => resetModal(1);

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>
          {type === '2'
            ? '오디오그램'
            : type === '3' || type === '4'
              ? '이경사진'
              : type === '5'
                ? '사진'
                : ''}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {type === '4' || type === '3' ? (
          <Tabs
            defaultActiveKey={type}
            className="my_tabs mb-15px"
            onSelect={(k) => {
              if (k) setFileType(k);
            }}
          >
            <Tab eventKey="4" title="R"></Tab>
            <Tab eventKey="3" title="L"></Tab>
          </Tabs>
        ) : null}

        <div className="table_scrollx">
          <table className="table table-bordered my_table mw-unset w-100">
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th style={{ height: '500px' }}>파일 업로드</th>
                <td className="p-4px">
                  <div
                    ref={dropRef}
                    className="uploadbox_sm pointer"
                    onClick={handleAddPicture}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    style={{
                      height: '500px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {files.length === 0 ? (
                      <>
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/uploadbox_icon.png'
                          }
                          alt=""
                        />
                        <div className="uploadbox_sm_text">
                          첨부할 파일을 끌어다 놓거나
                        </div>
                        <div className="uploadbox_sm_btn" role="button">
                          찾아보기
                        </div>
                      </>
                    ) : (
                      <>
                        <img
                          src={URL.createObjectURL(files[idx])}
                          alt={`preview-${idx}`}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            transition: 'transform 0.3s ease-in-out',
                          }}
                        />
                        {files.length > 1 && (
                          <>
                            <button
                              onClick={handlePrev}
                              style={{
                                position: 'absolute',
                                left: '10px',
                                background: 'rgba(0,0,0,0.5)',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '50%',
                                width: '30px',
                                height: '30px',
                                cursor: 'pointer',
                              }}
                            >
                              ‹
                            </button>
                            <button
                              onClick={handleNext}
                              style={{
                                position: 'absolute',
                                right: '10px',
                                background: 'rgba(0,0,0,0.5)',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '50%',
                                width: '30px',
                                height: '30px',
                                cursor: 'pointer',
                              }}
                            >
                              ›
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePicture();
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
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 btn_sm w-60px"
          onClick={handleSave}
          disabled={isSaveDisabled}
        >
          저장
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={handleClose}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
};

export default AddFileModal;
