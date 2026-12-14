import { useEffect, useRef, useState } from 'react';
import { useGetCustomerUploadSample } from '../hooks/useGetCustomerUploadSample';
import { usePostCustomerUploadExcel } from '../hooks/usePostCustomerUploadExcel';
import { useModal } from '../../../../common/hooks/useModal';
import { useGetCustomerUploadFileHistoryId } from '../hooks/useGetCustomerUploadFileHistoryId';

const Filter = () => {
  const { handleModal } = useModal();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState('');
  const { refetch } = useGetCustomerUploadSample();
  const [fileData, setFileData] = useState<number | null>(null);
  const { mutate: postCustomerUploadExcel } = usePostCustomerUploadExcel();
  const { data: getCustomerUploadFileHistoryId } =
    useGetCustomerUploadFileHistoryId(fileData);

  // 🔽 샘플 파일 다운로드
  const handleDownload = async () => {
    try {
      const { data: response } = await refetch();
      if (!response || !response.data) return;

      const blob = new Blob([response.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `customer_excel.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('엑셀 다운로드 실패:', error);
    }
  };

  // 🔽 업로드 결과 엑셀 자동 다운로드
  useEffect(() => {
    if (!getCustomerUploadFileHistoryId) return;
    try {
      const blob = new Blob([getCustomerUploadFileHistoryId.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `고객등록_결과.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setFileData(null);
    } catch (error) {
      console.error('엑셀 다운로드 실패:', error);
    }
  }, [getCustomerUploadFileHistoryId]);

  // 🔽 파일 선택 시 파일 이름 및 객체 저장
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setSelectedFileName(file.name);
    e.target.value = ''; // 같은 파일 다시 선택 가능하도록 초기화
  };

  // 🔽 업로드 버튼 클릭 시 실행
  const handleUpload = () => {
    if (!selectedFile) return;

    postCustomerUploadExcel(selectedFile, {
      onSuccess: (res) => {
        if (String(res?.data?.body?.code) === '0000') {
          handleModal({
            isOpen: true,
            title: '고객 엑셀 업로드 결과',
            modalSize: 'md',
            contents:
              res?.data?.body?.result?.msg + '[확인 클릭 시 결과 다운로드]',
            type: 'warning',
            callback: () => {
              setFileData(res?.data?.body?.result?.historyId);
            },
          });
        }
      },
    });
  };

  return (
    <>
      <div className="filter_wrap lbl_120">
        <div className="row">
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label className="form-label frm_label w-120px mw-unset">
                Excel 파일 업로드
              </label>
              <input
                type="text"
                className="form-control w-200px"
                placeholder="선택된 파일 없음"
                value={selectedFileName}
                readOnly
              />
              <button
                className="btn btn-success w-80px btn_sm ms-5px"
                onClick={() => fileInputRef.current?.click()}
              >
                파일선택
              </button>
              {/* 숨겨진 파일 업로드 input */}
              <input
                type="file"
                ref={fileInputRef}
                accept=".xls,.xlsx"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <button
                className="btn btn-primary w-80px btn_sm ms-5px"
                onClick={handleUpload}
                disabled={!selectedFile}
              >
                업로드
              </button>
            </div>
          </div>
          <div className="col-md-8 col-12">
            <div className="frm_row d-flex justify-content-end">
              <button
                className="btn btn-light color-3 w-120px btn_md"
                onClick={handleDownload}
              >
                <img
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'
                  }
                  alt=""
                  className="me-5px"
                />
                샘플 파일 다운
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Filter;
