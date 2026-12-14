import dayjs from 'dayjs';
import { useModal } from '../../../../../../common/hooks/useModal';
import {
  CustomerFile,
  CustomerInfo,
  CustomerTermsAgreement,
  GetCustomerCustomerIdForm,
} from '../interface';
import PersonalInformationModal from '../mod/PersonalInformationModal';
import { useEffect, useState } from 'react';

const BasicInfo = ({
  data,
  customerInfo,
  customerProfilePhoto,
  customerTermsAgreement,
}: {
  data: GetCustomerCustomerIdForm;
  customerInfo: CustomerInfo;
  customerProfilePhoto: CustomerFile;
  customerTermsAgreement: CustomerTermsAgreement | null;
}) => {
  const { handleModal } = useModal();

  const handlePersonalInfomationModal = () => {
    // 개인정보 동의 모달
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal send_text',
      modalSize: 'sm',
      contents: <PersonalInformationModal data={data} />,
      type: '',
    });
  };

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const defaultImage =
    customerInfo?.gender === '1'
      ? `${process.env.PUBLIC_URL}/assets/icons/icon_male.svg`
      : customerInfo?.gender === '2'
        ? `${process.env.PUBLIC_URL}/assets/icons/icon_female.png`
        : `${process.env.PUBLIC_URL}/assets/icons/customer_pic.png`;

  useEffect(() => {
    const fetchImage = async () => {
      if (customerProfilePhoto?.fileKey) {
        const url = `${process.env.REACT_APP_FILE_SERVER_URL}/customer/${customerProfilePhoto.fileKey}`;
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error('이미지 응답 오류');
          const blob = await response.blob();
          const objectUrl = URL.createObjectURL(blob);
          setPreviewUrl(objectUrl);
        } catch (error) {
          console.error('이미지 fetch 실패:', error);
          setPreviewUrl(defaultImage); // 실패 시 기본 이미지 설정
        }
      } else {
        setPreviewUrl(defaultImage); // fileKey가 없을 때 기본 이미지 설정
      }
    };

    fetchImage();

    return () => {
      if (previewUrl && previewUrl !== defaultImage) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [customerProfilePhoto?.fileKey, defaultImage]);

  const handleAddTab = () =>
    // 보조기기 급여 청구 서류 메뉴로 이동
    window.open(
      `${process.env.PUBLIC_URL}/insurance/accessory/management`,
      '_blank',
    );

  return (
    <>
      <div className="card-body">
        <h3 className="card_heading mb-20px">기본정보</h3>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col style={{ width: '140px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr className="h-85px">
              <th>고객정보</th>
              <td>
                <div
                  className="custinq_pic"
                  style={{ height: 'fit-content', alignItems: 'center' }}
                >
                  {/* <div className="male"></div>
                                <div className="female"></div> */}
                  <div
                    className="default"
                    style={{
                      backgroundImage: previewUrl
                        ? `url(${previewUrl})`
                        : `url(${defaultImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                    }}
                  ></div>
                  <div>
                    <div className="mb-10px" style={{ textAlign: 'center' }}>
                      {customerInfo?.name ? customerInfo?.name : ''}
                    </div>
                    {/* <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexRadioCheckDefault1"
                        checked={customerInfo?.isActive}
                        disabled
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexRadioCheckDefault1"
                      ></label>
                    </div> */}
                    <div
                      className="mb-10px"
                      style={{
                        textAlign: 'center',
                        justifyContent: 'center',
                        alignContent: 'center',
                        display: 'flex',
                        marginLeft: '0',
                      }}
                    >
                      {customerInfo?.isActive ? (
                        <span className="pill_status color-4 h-30px">활성</span>
                      ) : (
                        <span className="pill_status color-3 h-30px">
                          비활성
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>별칭</th>
              <td>{customerInfo?.alias}</td>
            </tr>
            <tr>
              <th>구분</th>
              <td>
                {customerInfo?.type === '1'
                  ? '구매'
                  : customerInfo?.type === '2'
                    ? '미구매'
                    : 'T 착용'}
              </td>
            </tr>
            <tr>
              <th>생년월일</th>
              <td>
                {customerInfo?.birth && customerInfo?.birth}
                {customerInfo?.birth
                  ? ` (만 ${dayjs().year() - dayjs(customerInfo?.birth).year()}세)`
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>성별</th>
              <td>
                {customerInfo?.gender === '1'
                  ? '남성'
                  : customerInfo?.gender === '2'
                    ? '여성'
                    : '-'}
              </td>
            </tr>
            <tr>
              <th>장애정도</th>
              <td>
                {customerInfo?.disability === '0'
                  ? '없음'
                  : customerInfo?.disability === '1'
                    ? '경증'
                    : '중증'}
              </td>
            </tr>
            <tr>
              <th>담당자</th>
              <td>{customerInfo?.chargeUserName}</td>
            </tr>
            {/* <tr>
              <th>정보동의</th>
              <td>
                {customerTermsAgreement === null ? (
                  <button
                    className="btn btn-primary color-3 w-130px btn_sm"
                    onClick={handlePersonalInfomationModal}
                  >
                    개인정보 동의하기
                  </button>
                ) : (
                  '[' +
                  (customerTermsAgreement?.agreeType === '1'
                    ? '오프라인 서명'
                    : customerTermsAgreement?.agreeType === '2'
                      ? '문자 링크 동의'
                      : customerTermsAgreement?.agreeType) +
                  '] ' +
                  dayjs(customerTermsAgreement?.agreedAt).format('YYYY-MM-DD')
                )}
              </td>
            </tr> */}
          </tbody>
        </table>
        {/* <button
          className="btn btn_md btn-outline-primary w-212px m-auto"
          onClick={handleAddTab}
        >
          보조기기 급여 청구 서류
        </button> */}
      </div>
    </>
  );
};

export default BasicInfo;
