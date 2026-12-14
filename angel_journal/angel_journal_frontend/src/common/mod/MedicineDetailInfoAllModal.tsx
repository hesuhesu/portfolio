import { usePostAuthDecode } from '../../hooks/auth/usePostAuthDecode';
import { useGetMedicineBangOid } from '../../hooks/medicine/useMedicineBangOid';
import { isInnerUrl, navigateAsSSO } from '../../utils/pageSSO';
import TotalBtn from '../components/basic/TotalBtn';
import { useModal } from '../hooks/useModal';

const MedicineDetailInfoAllModal = ({
  medicineOid,
}: {
  medicineOid: number;
}) => {
  const { handleModal } = useModal();
  const { data: getMedicineBangOid } = useGetMedicineBangOid(medicineOid);
  const { mutate: postAuthDecode } = usePostAuthDecode();

  const handleDetail = () => {
    if (!getMedicineBangOid?.url) {
      handleModal({
        isOpen: true,
        title: '약품정보 상세보기',
        contents: '관련 링크가 없습니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    // 천사방 or 힐링샘 링크인 경우만 SSO
    // 의약품 링크라 할지라도 혹시 모르니 체크
    if (!isInnerUrl(getMedicineBangOid.url)) {
      window.open(getMedicineBangOid.url, '_blank');
      return;
    }

    const id = localStorage.getItem('authId');
    const pw = localStorage.getItem('authPw');

    let decryptedId = '';
    let decryptedPw = '';

    postAuthDecode(String(id), {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000') {
          decryptedId = res?.data?.result;
          postAuthDecode(String(pw), {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000') {
                decryptedPw = res?.data?.result;
                navigateAsSSO(
                  decryptedId,
                  decryptedPw,
                  getMedicineBangOid?.url,
                  true,
                );
                return;
              }
            },
          });
        }
      },
    });
  };

  return (
    <>
      {/* 의약품 상세 정보 보기 */}
      {/* <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title='의약품 상세 정보 보기' onClose={onClose} /> */}
      <div className='modal_body'>
        <div className='my_table_wrap mb-20px'>
          <table className='my_table basic_table col_table'>
            <colgroup>
              <col style={{ width: '140px' }} />
            </colgroup>
            <tbody>
              <tr>
                <th>약품명</th>
                <td>
                  {getMedicineBangOid?.name ? getMedicineBangOid?.name : '-'}
                </td>
              </tr>
              <tr>
                <th>구분</th>
                <td>
                  {getMedicineBangOid?.type ? getMedicineBangOid?.type : '-'}
                </td>
              </tr>
              <tr>
                <th>형태</th>
                <td>
                  {getMedicineBangOid?.form ? getMedicineBangOid?.form : '-'}
                </td>
              </tr>
              <tr>
                <th>용법/용량</th>
                <td>
                  {getMedicineBangOid?.usage ? getMedicineBangOid?.usage : '-'}
                </td>
              </tr>
              <tr>
                <th>효능/효과</th>
                <td>
                  {getMedicineBangOid?.effect
                    ? getMedicineBangOid?.effect
                    : '-'}
                </td>
              </tr>
              <tr>
                <th>보관방법</th>
                <td>
                  {getMedicineBangOid?.storeMethod
                    ? getMedicineBangOid?.storeMethod
                    : '-'}
                </td>
              </tr>
              <tr>
                <th>규격</th>
                <td>
                  {getMedicineBangOid?.size ? getMedicineBangOid?.size : '-'}
                </td>
              </tr>
              <tr>
                <th>제조사</th>
                <td>
                  {getMedicineBangOid?.maker ? getMedicineBangOid?.maker : '-'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className='flex_end'>
          <TotalBtn
            btnText='약품정보 상세보기'
            className='color1 w-148px'
            onClick={handleDetail}
          />
        </div>
      </div>
      {/* </ReusableModal> */}
    </>
  );
};

export default MedicineDetailInfoAllModal;
