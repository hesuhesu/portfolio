import { useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import { GetContractFormList } from '../../../../interfaces/계약';

const BASE_URL = getFileServerBaseUrl();

const ContractDetailModal = ({
  depth,
  data,
}: {
  depth: number;
  data: GetContractFormList;
}) => {
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!data?.url) return;

    const url = `${BASE_URL}/Contract/${data.contractId}/${data.url}`;
    setFileUrl(url);
    setIsLoaded(false); // 🔥 중요: 데이터 바뀌면 다시 로딩 상태 초기화
  }, [data]);

  const handleDownloadFile = async () => {
    if (!fileUrl || !data?.url) return;

    const response = await fetch(fileUrl);
    const blob = await response.blob();

    const blobUrl = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = data.url;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(blobUrl);
  };

  return (
    <>
      <section className='modal_body'>
        <div className='contract_img_wrap'>
          {/* ✅ 로딩 중 skeleton */}
          {!isLoaded && <div className='skeleton' />}

          {/* ✅ 이미지 */}
          {fileUrl && (
            <img
              alt='contract'
              src={fileUrl}
              onLoad={() => setIsLoaded(true)}
              style={{
                opacity: isLoaded ? 1 : 0,
                transition: 'opacity 1s ease',
              }}
            />
          )}
        </div>
      </section>

      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='이미지 다운로드'
            className='color1 download'
            onClick={handleDownloadFile}
            disabled={!fileUrl}
          />
        </div>
      </footer>
    </>
  );
};
export default ContractDetailModal;
