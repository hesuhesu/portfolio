import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { formatNumberComma } from '../../../../common/utils/formatNumberComma';
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import { useDeleteContract } from '../../../../hooks/계약/useDeleteContract';
import { useGetVendorCommon } from '../../../../hooks/기타거래처관련/useGetVendorCommon';
import { GetContractDetailIdForm } from '../../../../interfaces/계약';
import { GetVendorCommonForm } from '../../../../interfaces/기타거래처관련';
import { isVendor } from '../../../../common/utils/role';

const BASE_URL = getFileServerBaseUrl();

const List = ({
  getContractDetailId,
}: {
  getContractDetailId: GetContractDetailIdForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const { data: getVendorCommon } = useGetVendorCommon(
    isVendor(jwt?.role) || !jwt ? false : true,
  );
  const { mutate: deleteContract } = useDeleteContract();

  useEffect(() => {
    if (!getContractDetailId) {
      setFileUrl(null);
      return;
    }

    if (getContractDetailId.url) {
      const url = `${BASE_URL}/Contract/${getContractDetailId.contractId}/${getContractDetailId.url}`;
      setFileUrl(url);
    } else {
      setFileUrl(null); // 🔥 이거 필수
    }
  }, [getContractDetailId]);

  const handleGoToList = () => goToNavigation('contract/management', {}, false);

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      contents: '해당 계약을 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        deleteContract({ id: getContractDetailId?.contractId });
      },
    });
  };

  const handleModify = () =>
    goToNavigation(
      `contract/management/modify/${getContractDetailId?.contractId}`,
      {},
      false,
    );

  const handleDownloadFile = async () => {
    if (!fileUrl || !getContractDetailId?.url) return;

    const response = await fetch(fileUrl);
    const blob = await response.blob();

    const blobUrl = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = getContractDetailId.url;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(blobUrl);
  };

  return (
    <>
      <section className='main_contents'>
        <h5 className='sub_title'>기본정보</h5>
        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '180px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                계약일자<span className='required'>*</span>
              </th>
              <td className='t-left'>
                {getContractDetailId?.contractDate
                  ? dayjs(getContractDetailId.contractDate).format('YYYY.MM.DD')
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>등록일시</th>
              <td className='t-left'>
                {getContractDetailId?.createdAt
                  ? dayjs(getContractDetailId.createdAt).format(
                      'YYYY.MM.DD HH:mm:ss',
                    )
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>
                거래처<span className='required'>*</span>
              </th>
              <td className='t-left'>
                {getContractDetailId?.code
                  ? getVendorCommon?.find(
                      (vendor: GetVendorCommonForm) =>
                        vendor.code === getContractDetailId.code,
                    )?.name
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>
                패키지 종류<span className='required'>*</span>
              </th>
              <td className='t-left'>
                {getContractDetailId?.kindOfPackage === 1
                  ? '뉴 패키지'
                  : getContractDetailId?.kindOfPackage === 2
                    ? '총액 패키지'
                    : '-'}
              </td>
            </tr>
            <tr>
              <th className='ptb-0px'>
                계약 금액<span className='required'>*</span>
                <br />
                {/* <span className='mini_t2'>(세금계산서 발행액)</span> */}
              </th>
              <td className='t-left'>
                {getContractDetailId?.contractAmount
                  ? formatNumberComma(getContractDetailId.contractAmount)
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>계약서 이미지</th>
              <td className='t-left'>
                <div className='contract_img_wrap in-table'>
                  {fileUrl && <img alt='contract' src={fileUrl ?? ''} />}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div className='flex_row_between_center'>
          <TotalBtn
            btnText='목록'
            className='color2'
            onClick={handleGoToList}
          />
          <div className='flex_row_center g-8px'>
            <TotalBtn btnText='삭제' className='grey1' onClick={handleDelete} />
            <TotalBtn
              btnText='수정 '
              className='grey3'
              onClick={handleModify}
            />
            <TotalBtn
              btnText='이미지 다운로드'
              className='color1 download'
              onClick={handleDownloadFile}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;
