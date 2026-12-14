import { useEffect, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import { useModal } from '../../../../common/hooks/useModal';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { useDeleteFile } from '../../../../hooks/file/useDeleteFile';
import { useGetFile } from '../../../../hooks/file/useGetFile';
import { usePostFile } from '../../../../hooks/file/usePostFile';
import { GetFileApiForm, GetFileForm } from '../../../../interface/file';
import { Row } from '../features/Right/TabContainer';
import { usePatchFile } from '../../../../hooks/file/usePatchFile';
import { useQueryClient } from '@tanstack/react-query';
import { setY } from '../../../../common/utils/setY';

const MAX_IMAGES = 5;
const CONTAINER_SIZE = 160; // 최대 160px

const PictureUploadPopup = ({
  onClose,
  position,
  data,
  setRows,
  mode = 1, // 1: 처치 및 처방, 2: 과거 진료 기록
}: {
  onClose: () => void;
  position: { x: number; y: number };
  data: any;
  setRows?: React.Dispatch<React.SetStateAction<Row[]>>;
  mode?: number;
}) => {
  const qc = useQueryClient();
  const queryDate = new URLSearchParams(window.location.search).get('date');
  const { handleModal } = useModal();
  // getFile을 source of truth로 사용
  const { data: getFile, refetch } = useGetFile({
    parentDomainOid: data?.diaryLogOid ?? null,
    fileType: 'IMAGE',
    fileDomain: 'DIARY_LOG',
  } as GetFileApiForm);

  // post/delete mutate
  const { mutate: postFile } = usePostFile();
  const { mutate: patchFile } = usePatchFile();
  const { mutate: deleteFile } = useDeleteFile();

  // 변경
  const [activeOid, setActiveOid] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 임시 저장 상태
  // 이미지별 편집 상태 관리
  const [editState, setEditState] = useState<
    Record<number, { file: File; previewUrl: string }>
  >({});

  const [cropArea, setCropArea] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [pos, setPos] = useState({
    x: position.x - 530,
    y: setY(position.y, 537),
  });

  const fileEntry = getFile?.find(
    (file: GetFileForm) => file.oid === activeOid,
  );

  // getFile이 바뀔 때 (초기 포함) 부모에 전달
  useEffect(() => {
    if (getFile) {
      if (data?.mid !== undefined) {
        setRows &&
          setRows((prev: Row[]) =>
            prev.map((row: Row) =>
              row.mid === data.mid
                ? {
                    ...row,
                    imageList: (getFile ?? []) as GetFileForm[],
                  }
                : row,
            ),
          );
      }
      if (mode === 2) {
        // qc.invalidateQueries({
        //   queryKey: [
        //     'getDiaryLogOne',
        //     data?.diaryOid,
        //     localStorage.getItem('schoolSub'),
        //     'asc',
        //     data?.diaryLogOid,
        //   ],
        // });
        qc.setQueryData(
          [
            'getDiaryLogOne',
            data?.diaryOid,
            localStorage.getItem('schoolSub'),
            'asc',
            data?.diaryLogOid,
          ],
          (oldData: any) => {
            return oldData;
          },
        );
        qc.invalidateQueries({
          queryKey: ['getDiaryLogHistory'],
        });
      } else if (mode === 3) {
        qc.invalidateQueries({
          queryKey: ['getDiaryLogStatus'],
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getFile]);

  /** 💾 선택 이미지 다운로드 */
  const handleDownload = () => {
    if (activeOid === null || !getFile || !fileEntry) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '다운로드할 사진을 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    let base64 = fileEntry.file;
    const safeName = fileEntry.originName ?? `사진_${activeOid + 1}.jpg`;

    try {
      // 1) data:image/..;base64, 이미 있는 형태인지 확인
      if (!base64.startsWith('data:image')) {
        // 🔥 raw base64 형태 → JPEG 헤더 붙여서 dataURL 로 변환
        base64 = `data:image/jpeg;base64,${base64}`;
      }

      // 2) base64 → byte array 변환
      const byteString = atob(base64.split(',')[1]);
      const len = byteString.length;
      const bytes = new Uint8Array(len);

      for (let i = 0; i < len; i++) {
        bytes[i] = byteString.charCodeAt(i);
      }

      // 3) Blob 생성
      const blob = new Blob([bytes], { type: 'image/jpeg' });
      const url = URL.createObjectURL(blob);

      // 4) 다운로드
      const a = document.createElement('a');
      a.href = url;
      a.download = safeName;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '다운로드 중 오류가 발생했습니다.',
        type: 'alert',
      });
    }
  };

  /** 📸 파일 업로드 핸들러 (서버로 직접 업로드) */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    const existingCount = getFile?.length ?? 0;
    const remainingSlots = MAX_IMAGES - existingCount;

    if (newFiles.length > remainingSlots) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: `사진은 최대 ${MAX_IMAGES}개까지 등록할 수 있습니다. (${remainingSlots}개만 업로드됩니다)`,
        type: 'alert',
      });
    }

    const filesToAdd = newFiles.slice(0, remainingSlots);

    filesToAdd.forEach((file) => {
      // postFile은 단일 파일도 배열로 넣음
      postFile(
        {
          parentDomainOid: data?.diaryLogOid ?? null,
          fileType: 'IMAGE',
          fileDomain: 'DIARY_LOG',
          files: [file],
        },
        {
          onSuccess: (res) => {
            // 업로드 성공 시 목록 재조회
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              return;
            }
          },
        },
      );
    });
    // input 초기화
    e.target.value = '';
  };

  /** 🗑️ 이미지 삭제 (oid 기반) */
  const handleDelete = (index: number) => {
    const target = getFile.find((file: GetFileForm) => file.oid === index);

    if (!target.oid) {
      // oid 없으면 그냥 refetch
      refetch();
      return;
    }

    deleteFile(
      { fileDomain: 'DIARY_LOG', oid: target.oid },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setActiveOid((prev) => {
              if (prev === null) return null;
              if (prev > target.oid) return prev - 1;
              if (prev === target.oid) return null;
              return prev;
            });
            return;
          }
        },
      },
    );
  };

  /** 🖼️ 업로드 버튼 클릭 */
  const handleAddClick = () => {
    const existingCount = getFile?.length ?? 0;
    if (existingCount >= MAX_IMAGES) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: `사진은 최대 ${MAX_IMAGES}개까지 등록할 수 있습니다.`,
        type: 'alert',
      });
      return;
    }
    fileInputRef.current?.click();
  };

  /** 🔄 회전 기능 (캔버스 → Blob → 업로드 → 기존 파일 삭제 → refetch) */
  const handleRotate = () => {
    if (activeOid === null || !getFile || !fileEntry || !imgRef.current) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    const currentEdit = editState[fileEntry.oid]?.file;
    const imgSrc = currentEdit
      ? URL.createObjectURL(currentEdit)
      : getImageSrc(fileEntry.file);
    img.src = imgSrc;

    img.onload = () => {
      // 캔버스에 90도 회전
      const canvas = document.createElement('canvas');
      canvas.width = img.height;
      canvas.height = img.width;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '이미지 처리에 실패했습니다.',
          type: 'alert',
        });
        return;
      }
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((90 * Math.PI) / 180);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      canvas.toBlob((blob) => {
        if (!blob) {
          handleModal({
            isOpen: true,
            title: '오류',
            contents: '이미지 처리에 실패했습니다.',
            type: 'alert',
          });
          return;
        }

        const rotatedFile = new File(
          [blob],
          fileEntry.originName ?? 'rotated.png',
          {
            type: 'image/png',
          },
        );
        const preview = URL.createObjectURL(rotatedFile);

        setEditState((prev) => ({
          ...prev,
          [fileEntry.oid]: { file: rotatedFile, previewUrl: preview },
        }));
        // patchFile(
        //   {
        //     parentDomainOid: data?.diaryLogOid ?? null,
        //     fileType: 'IMAGE',
        //     fileDomain: 'DIARY_LOG',
        //     file: rotatedFile,
        //     fileOid: fileEntry.oid,
        //   },
        //   {
        //     onSuccess: (res) => {
        //       if (String(res?.data?.code) === '0000' && res?.status === 200) {
        //         refetch();
        //       }
        //     },
        //   },
        // );
      }, 'image/png');
    };

    img.onerror = () => {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '이미지 로드에 실패했습니다.',
        type: 'alert',
      });
    };
  };

  /** 드래그 시작점 계산 (선택된 이미지 DOM 기준) */
  const getImageDisplayInfo = () => {
    if (!imgRef.current) return null;
    const img = imgRef.current;
    const scale = Math.min(
      CONTAINER_SIZE / img.naturalWidth,
      CONTAINER_SIZE / img.naturalHeight,
    );
    const displayWidth = img.naturalWidth * scale;
    const displayHeight = img.naturalHeight * scale;
    const offsetX = (CONTAINER_SIZE - displayWidth) / 2;
    const offsetY = (CONTAINER_SIZE - displayHeight) / 2;
    return { scale, displayWidth, displayHeight, offsetX, offsetY };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const info = getImageDisplayInfo();
    if (!info) return;

    const x = e.nativeEvent.offsetX - info.offsetX;
    const y = e.nativeEvent.offsetY - info.offsetY;

    if (x < 0 || y < 0 || x > info.displayWidth || y > info.displayHeight)
      return;

    setCropArea({ x, y, w: 0, h: 0 });
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !cropArea) return;
    const info = getImageDisplayInfo();
    if (!info) return;

    let currentX = e.nativeEvent.offsetX - info.offsetX;
    let currentY = e.nativeEvent.offsetY - info.offsetY;

    currentX = Math.max(0, Math.min(currentX, info.displayWidth));
    currentY = Math.max(0, Math.min(currentY, info.displayHeight));

    setCropArea({
      ...cropArea,
      w: currentX - cropArea.x,
      h: currentY - cropArea.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  /** 자르기: 캔버스에서 추출 → Blob → 업로드 → 기존 파일 삭제 → refetch */
  const handleCrop = () => {
    if (activeOid === null || !cropArea || !imgRef.current || !getFile) return;

    const img = imgRef.current;
    const info = getImageDisplayInfo();
    if (!info) return;

    const scaleX = img.naturalWidth / info.displayWidth;
    const scaleY = img.naturalHeight / info.displayHeight;

    const sx =
      cropArea.w < 0 ? (cropArea.x + cropArea.w) * scaleX : cropArea.x * scaleX;
    const sy =
      cropArea.h < 0 ? (cropArea.y + cropArea.h) * scaleY : cropArea.y * scaleY;
    const sw = Math.abs(cropArea.w) * scaleX;
    const sh = Math.abs(cropArea.h) * scaleY;

    if (sw <= 0 || sh <= 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '유효한 영역을 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = sw;
    canvas.height = sh;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tempImg = new Image();
    const currentEdit = editState[fileEntry.oid]?.file;
    tempImg.crossOrigin = 'anonymous';
    tempImg.src = currentEdit
      ? URL.createObjectURL(currentEdit)
      : getImageSrc(fileEntry.file);
    tempImg.onload = () => {
      ctx.drawImage(tempImg, sx, sy, sw, sh, 0, 0, sw, sh);
      canvas.toBlob((blob) => {
        if (!blob) {
          handleModal({
            isOpen: true,
            title: '오류',
            contents: '이미지 처리 중 오류가 발생했습니다.',
            type: 'alert',
          });
          return;
        }

        const croppedFile = new File(
          [blob],
          fileEntry.originName ?? 'cropped.png',
          {
            type: 'image/png',
          },
        );
        const preview = URL.createObjectURL(croppedFile);

        setEditState((prev) => ({
          ...prev,
          [fileEntry.oid]: { file: croppedFile, previewUrl: preview },
        }));
        // patchFile(
        //   {
        //     parentDomainOid: data?.diaryLogOid ?? null,
        //     fileType: 'IMAGE',
        //     fileDomain: 'DIARY_LOG',
        //     file: croppedFile,
        //     fileOid: fileEntry.oid,
        //   },
        //   {
        //     onSuccess: (res) => {
        //       if (String(res?.data?.code) === '0000' && res?.status === 200) {
        //         refetch();
        //       }
        //     },
        //   },
        // );
        // ✅ 자르기 후 선택 영역 초기화
        setCropArea(null);
      }, 'image/png');
    };

    tempImg.onerror = () => {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '이미지 로드에 실패했습니다.',
        type: 'alert',
      });
    };
  };

  const handleSaveEdit = () => {
    if (activeOid !== null && editState[activeOid]) {
      const { file } = editState[activeOid];

      patchFile(
        {
          parentDomainOid: data?.diaryLogOid ?? null,
          fileType: 'IMAGE',
          fileDomain: 'DIARY_LOG',
          file,
          fileOid: activeOid,
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              // 저장 후 상태 초기화
              setEditState((prev) => {
                const copy = { ...prev };
                delete copy[activeOid];
                return copy;
              });
              setActiveOid(null); // 선택 해제
              setCropArea(null);
            }
          },
        },
      );
    } else {
      // 편집할 내용 없으면 그냥 선택 해제
      setActiveOid(null);
      setCropArea(null);
    }
  };

  const handleShowBigger = () => {
    if (activeOid === null || !getFile || !fileEntry) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '확대할 사진을 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '사진 크게보기',
      contents: (
        <div
          style={{
            border: '3px solid #18AFBA',
            borderRadius: '12px',
            overflow: 'hidden',
            display: 'inline-block',
          }}
        >
          <img
            alt='bigger'
            src={getImageSrc(fileEntry.file)}
            width={500}
            height={500}
            style={{ objectFit: 'contain' }}
          />
        </div>
      ),
      type: '',
      width: '550px',
    });
  };

  // 이미지 파일로 변환
  const getImageSrc = (base64: string) => {
    return base64.startsWith('data:')
      ? base64
      : `data:image/jpeg;base64,${base64}`;
  };

  return (
    <>
      <DraggableWrapper
        position={pos}
        onPositionChange={setPos}
        style={{ width: 520 }}
        cancelClassName='upload_img'
      >
        <div className='popup_wrap ver3 w-520px'>
          <header className='popup_header'>
            <div className='flex_row'>
              <h3>사진첨부</h3>
              <div className='wrap_bg_text me-15px mr-12px'>
                <span>
                  {data?.grade ? data?.grade : '-'}학년{' '}
                  {data?.className ? data?.className : '-'}반{' '}
                  {data?.stdNo ? data?.stdNo : '-'}번 <span className='mark1' />
                  {data?.name ? data?.name : '-'}{' '}
                  {data?.gender === 'M'
                    ? '남자'
                    : data?.gender === 'F'
                      ? '여자'
                      : '기타'}
                </span>
              </div>
              {/* <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input h-34px w-185px'
                  placeholder='날짜 선택'
                  disabled={true}
                  value={queryDate ?? ''}
                />
              </div> */}
            </div>
            <button className='popup_closed' onClick={onClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon.svg`}
              />
            </button>
          </header>

          <main className='popup_body'>
            {/* 파일이 하나도 없을 때 */}
            {(getFile?.length ?? 0) === 0 ? (
              <div
                className='file_upload_wrap mt-18px mb-15px pointer'
                onClick={handleAddClick}
              >
                <button className='file_add'>
                  <img
                    alt='icon'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/file_upload_icon.svg`}
                  />
                </button>
                <span>사진을 첨부해주세요.</span>
              </div>
            ) : (
              <div className='photo_list_wrap mt-18px mb-15px'>
                {(getFile ?? []).map((fileEntry: GetFileForm) => (
                  <article
                    key={fileEntry.oid}
                    className={`photo ${activeOid === fileEntry.oid ? 'active' : ''}`}
                    onClick={() => setActiveOid(fileEntry.oid)} // ✅ index 대신 oid 저장
                  >
                    <button
                      className='img_del'
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(fileEntry.oid); // ✅ 삭제도 index로 기존 : fileEntry.oid
                      }}
                    />
                    <img
                      alt='uploaded'
                      // src={getImageSrc(fileEntry.file)}
                      src={`${import.meta.env.VITE_FILE_SERVER_URL}/api/file/download/${fileEntry?.oid}?fileDomain=DIARY_LOG&d=${Date.now()}`}
                    />
                  </article>
                ))}
                {(getFile?.length ?? 0) < MAX_IMAGES && (
                  <div
                    className='file_upload_wrap pointer'
                    onClick={handleAddClick}
                  >
                    <button className='file_add'>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/file_upload_icon.svg`}
                      />
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className='guide_text_wrap'>
              <div className='guide_icon'></div>
              <p className='f-222'>사진은 5개까지 등록이 가능합니다.</p>
            </div>

            {/** 사진 수정 영역 */}
            {getFile &&
              getFile.length > 0 &&
              activeOid !== null &&
              fileEntry && (
                <div className='mt-20px'>
                  <p className='mini_title'>첨부사진</p>
                  <div className='upload_img_edit_sec'>
                    <div
                      className='upload_img'
                      style={{
                        width: `${CONTAINER_SIZE}px`,
                        height: `${CONTAINER_SIZE}px`,
                        position: 'relative',
                        overflow: 'hidden',
                        border: '2px solid #18AFBA',
                        borderRadius: '12px',
                        backgroundColor: '#fafafa',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                        cursor: 'crosshair',
                      }}
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                    >
                      <img
                        ref={imgRef}
                        alt='selected'
                        src={
                          editState[fileEntry.oid]?.previewUrl ??
                          getImageSrc(fileEntry.file)
                        }
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100%',
                          objectFit: 'contain',
                          userSelect: 'none',
                          pointerEvents: 'none',
                        }}
                      />
                      {cropArea && (
                        <div
                          style={{
                            position: 'absolute',
                            left:
                              cropArea.w < 0
                                ? cropArea.x + cropArea.w
                                : cropArea.x,
                            top:
                              cropArea.h < 0
                                ? cropArea.y + cropArea.h
                                : cropArea.y,
                            width: Math.abs(cropArea.w),
                            height: Math.abs(cropArea.h),
                            border: '2px dashed #18AFBA',
                            backgroundColor: 'rgba(24,175,186,0.15)',
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                    </div>

                    <div className='img_edit_btns_wrap'>
                      <div className='img_edit_btn cut'>
                        <button onClick={handleCrop}></button>
                        <span>자르기</span>
                      </div>
                      <div className='img_edit_btn rotate'>
                        <button onClick={handleRotate}></button>
                        <span>회전</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            <input
              ref={fileInputRef}
              type='file'
              accept='image/*'
              multiple
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
            {(getFile?.length ?? 0) > 0 && (
              <div className='flex_row_between mt-20px'>
                <TotalBtn
                  btnText='크게보기'
                  className='line w-92px h-46px'
                  onClick={handleShowBigger}
                />
                <div className='flex_row'>
                  <TotalBtn
                    btnText='다운로드'
                    className='excel w-92px h-46px'
                    onClick={handleDownload}
                  />
                  {activeOid ? (
                    <TotalBtn
                      btnText='수정'
                      className='line w-92px h-46px me-5px'
                      onClick={handleSaveEdit}
                    />
                  ) : (
                    <TotalBtn
                      btnText='저장'
                      className='line w-92px h-46px me-5px'
                      onClick={onClose}
                    />
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </DraggableWrapper>
    </>
  );
};

export default PictureUploadPopup;
