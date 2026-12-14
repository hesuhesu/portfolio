import { useRef, useState } from 'react';
import { usePostManageAuthMaster } from '../../hooks/계정관리/usePostManageAuthMaster';
import TotalBtn from '../components/button/TotalBtn';
import { useModal } from '../hooks/useModal';

const MasterFileUploadModal = ({
  depth,
  mode,
}: {
  depth: number;
  mode: 'customer' | 'manager';
}) => {
  const { handleModal, resetModal } = useModal();

  // const customerForm = useForm<any>();
  // const managerForm = useForm<any>();

  const { mutate: postManageAuthMaster } = usePostManageAuthMaster();

  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleFileClick = () => {
    fileRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFile(file);
  };

  const handleUpload = () => {
    if (!file) {
      handleModal({
        isOpen: true,
        contents: '업로드할 파일을 선택해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '등록된 파일을 업로드 하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        if (mode === 'customer') {
          postManageAuthMaster(
            { file: file },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  resetModal(depth);
                }
              },
            },
          );
        } else if (mode === 'manager') {
          postManageAuthMaster(
            { file: file },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  resetModal(depth);
                }
              },
            },
          );
        }
      },
    });
  };

  return (
    <>
      <section className='modal_body'>
        <table className='my_table col_table mb-12px'>
          <colgroup>
            <col style={{ width: '140px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>마스터 파일</th>
              <td>
                <div className='flex_row_center g-6px'>
                  <input
                    ref={fileRef}
                    type='file'
                    accept='.xls,.xlsx'
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />

                  {/* 파일명 표시 input */}
                  <input
                    type='text'
                    className='my_input file pointer'
                    placeholder='파일을 업로드 해주세요.'
                    readOnly
                    value={file ? file.name : ''}
                    onClick={handleFileClick}
                  />

                  {/* 첨부 버튼 */}
                  <TotalBtn
                    btnText='첨부파일'
                    className='color2 file w-70px h-34px'
                    onClick={handleFileClick}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div className='guide_wrap'>
          <h5 className='guide_title'>확인</h5>
          <ul className='guide_list'>
            <li>
              {mode === 'customer' ? 'Customer' : 'Manager'} Master 엑셀 파일을
              업로드 할 수 있습니다.
            </li>
            <li>업로드 한 파일은 사이트 내 사용자 계정 데이터에 반영됩니다.</li>
          </ul>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='파일 업로드'
            className='color1 upload'
            onClick={handleUpload}
          />
        </div>
      </footer>
    </>
  );
};

export default MasterFileUploadModal;
