import { useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostVendorBalance } from '../../../../hooks/거래잔액확인/usePostVendorBalance';

const ExcelUploadModal = ({ depth }: { depth: number }) => {
  const { handleModal, resetModal } = useModal();

  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const { mutate: postVendorBalance } = usePostVendorBalance();

  const handleFileClick = () => {
    fileRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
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
      contents: '등록한 파일을 업로드 하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        postVendorBalance(
          { file: file },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                resetModal(depth);
              }
            },
          },
        ); // 🔥 여기!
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
              <th>파일 업로드</th>
              <td>
                <div className='flex_row_center g-6px'>
                  {/* 숨겨진 파일 input */}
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
            <li>SAP에서 다운받은 엑셀 파일을 업로드 할 수 있습니다.</li>
            <li>업로드 한 파일은 거래 잔액 확인 페이지에만 반영됩니다.</li>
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

export default ExcelUploadModal;
