import { useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostVendorTransaction } from '../../../../hooks/거래관련/usePostVendorTransaction';

const ExcelUploadModal = ({ depth }: { depth: number }) => {
  const { handleModal, resetModal } = useModal();

  const fileRef = useRef<HTMLInputElement>(null);
  const fileRef2 = useRef<HTMLInputElement>(null);
  const fileRef3 = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  const [fileName2, setFileName2] = useState('');
  const [fileName3, setFileName3] = useState('');

  const { mutate: postVendorTransaction } = usePostVendorTransaction();

  const handleFileClick = (index: number) => {
    if (index === 1) fileRef.current?.click();
    if (index === 2) fileRef2.current?.click();
    if (index === 3) fileRef3.current?.click();
  };

  const handleFileChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (index === 1) setFileName(file.name);
    if (index === 2) setFileName2(file.name);
    if (index === 3) setFileName3(file.name);
  };

  const handleUpload = () => {
    if (!fileName && !fileName2 && !fileName3) {
      handleModal({
        isOpen: true,
        contents: '업로드할 파일이 없습니다.\n 파일을 업로드 해주세요.',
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
        postVendorTransaction(
          {
            balance: fileRef.current?.files?.[0] || null,
            sale: fileRef2.current?.files?.[0] || null,
            payment: fileRef3.current?.files?.[0] || null,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                resetModal(depth);
              }
            },
          },
        );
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
              <th>Balance 파일</th>
              <td>
                <div className='flex_row_center g-6px'>
                  {/* 숨겨진 파일 input */}
                  <input
                    ref={fileRef}
                    type='file'
                    accept='.xls,.xlsx'
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileChange(1, e)}
                  />

                  {/* 파일명 표시 input */}
                  <input
                    type='text'
                    className='my_input file pointer'
                    placeholder='파일을 업로드 해주세요.'
                    readOnly
                    value={fileName}
                    onClick={() => handleFileClick(1)}
                  />

                  {/* 첨부 버튼 */}
                  <TotalBtn
                    btnText='첨부파일'
                    className='color2 file w-70px h-34px'
                    onClick={() => handleFileClick(1)}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <th>판매 파일</th>
              <td>
                <div className='flex_row_center g-6px'>
                  {/* 숨겨진 파일 input */}
                  <input
                    ref={fileRef2}
                    type='file'
                    accept='.xls,.xlsx'
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileChange(2, e)}
                  />

                  {/* 파일명 표시 input */}
                  <input
                    type='text'
                    className='my_input file pointer'
                    placeholder='파일을 업로드 해주세요.'
                    readOnly
                    value={fileName2}
                    onClick={() => handleFileClick(2)}
                  />

                  {/* 첨부 버튼 */}
                  <TotalBtn
                    btnText='첨부파일'
                    className='color2 file w-70px h-34px'
                    onClick={() => handleFileClick(2)}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <th>입금 파일</th>
              <td>
                <div className='flex_row_center g-6px'>
                  {/* 숨겨진 파일 input */}
                  <input
                    ref={fileRef3}
                    type='file'
                    accept='.xls,.xlsx'
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileChange(3, e)}
                  />

                  {/* 파일명 표시 input */}
                  <input
                    type='text'
                    className='my_input file pointer'
                    placeholder='파일을 업로드 해주세요.'
                    readOnly
                    value={fileName3}
                    onClick={() => handleFileClick(3)}
                  />

                  {/* 첨부 버튼 */}
                  <TotalBtn
                    btnText='첨부파일'
                    className='color2 file w-70px h-34px'
                    onClick={() => handleFileClick(3)}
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
            <li>
              업로드 한 파일은 거래 내역 조회 페이지와 계약 조회(관리) 페이지에
              반영됩니다.
            </li>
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
