import { useEffect, useState } from 'react';
import { GetCustomerCustomerIdForm } from '../../left/default/interface';
import { usePostCustomerFileCustomerIdFileType } from '../hooks/usePostCustomerFileCustomerIdFileType';
import { useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import DeleteModal from '../mod/DeleteModal';
import AddFileModal from '../mod/AddFileModal';

interface PictureStructure {
  fileName: File;
  customerFileId: number;
}

const Picture = ({
  data,
  editMode,
}: {
  data: GetCustomerCustomerIdForm;
  editMode: boolean;
}) => {
  const { handleModal } = useModal();
  const [picture, setPicture] = useState<PictureStructure[]>([]);
  const { mutate: postCustomerFileCustomerIdFileType } =
    usePostCustomerFileCustomerIdFileType();

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // 사진 목록이 변경될 때 현재 인덱스를 조정
    if (picture.length === 0) {
      setCurrentIndex(0);
      return;
    }
    if (currentIndex >= picture.length) {
      setCurrentIndex(picture.length - 1);
    }
  }, [picture, currentIndex]);

  useEffect(() => {
    if (!data) return;

    const fetchImagesSequentially = async () => {
      const photoFiles = data?.photoFile || [];
      const result: PictureStructure[] = [];

      for (const file of photoFiles) {
        if (file.fileKey) {
          const fileKey = file.fileKey;
          const url = `${process.env.REACT_APP_FILE_SERVER_URL}/customer/${fileKey}`;
          try {
            const response = await fetch(url);
            const blob = await response.blob();

            // 확장자 추출
            const extension = blob.type === 'image/svg+xml' ? 'svg' : 'jpg';
            const fileName = `profile.${extension}`;

            // Blob → File 변환
            const newFile = new File([blob], fileName, {
              type: blob.type || 'image/jpeg',
            });

            result.push({
              fileName: newFile,
              customerFileId: file.customerFileId,
            });
          } catch (error) {
            console.error('이미지 fetch 실패:', error);
          }
        }
      }

      setPicture(result); // 순차적으로 받은 결과를 한 번에 반영
    };

    setPicture([]); // 초기화
    fetchImagesSequentially(); // 실행
  }, [data]);

  const handleDeletePicture = (item: PictureStructure) => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_bill_spec',
      modalSize: 'xl',
      noHeader: true,
      contents: <DeleteModal data={item} type="5" />,
      type: '',
    });
  };

  const handleAddPicture = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_bill_spec',
      modalSize: 'xl',
      noHeader: true,
      contents: <AddFileModal data={data?.customerInfo?.customerId} type="5" />,
      type: '',
    });
  };

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">사진</div>
          <div className="myaccordion_toolbar">
            {!editMode && (
              <button
                className="btn btn-light color-3 w-40px btn_xs"
                onClick={handleAddPicture}
              >
                +
              </button>
            )}
            {/* <button className="btn btn-default p-0 ms-10px">
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/myaccordion_btn_up.png'
                }
                alt=""
              />
            </button> */}
          </div>
        </div>
        {picture?.length > 0 && (
          <div
            style={{
              position: 'relative',
              width: '350px',
              height: '350px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              margin: '20px auto',
            }}
          >
            {/* 이전 버튼 */}
            {picture.length > 1 && (
              <button
                style={{
                  position: 'absolute',
                  left: 0,
                  zIndex: 2,
                  background: 'rgba(0,0,0,0.5)',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 12px',
                  cursor: 'pointer',
                  borderRadius: '0 4px 4px 0',
                }}
                onClick={() =>
                  setCurrentIndex((prev) =>
                    prev === 0 ? picture?.length - 1 : prev - 1,
                  )
                }
              >
                ◀
              </button>
            )}

            {/* 이미지 표시 */}
            <img
              className="pointer"
              src={URL.createObjectURL(picture[currentIndex]?.fileName)}
              alt={`ear-${currentIndex}`}
              style={{
                maxWidth: '350px',
                maxHeight: '350px',
                width: 'auto',
                height: 'auto',
                borderRadius: '8px',
                backgroundColor: '#eee',
              }}
              onClick={() => handleDeletePicture(picture[currentIndex])}
            />

            {/* 다음 버튼 */}
            {picture.length > 1 && (
              <button
                style={{
                  position: 'absolute',
                  right: 0,
                  zIndex: 2,
                  background: 'rgba(0,0,0,0.5)',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 12px',
                  cursor: 'pointer',
                  borderRadius: '4px 0 0 4px',
                }}
                onClick={() =>
                  setCurrentIndex((prev) =>
                    prev === picture?.length - 1 ? 0 : prev + 1,
                  )
                }
              >
                ▶
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Picture;
