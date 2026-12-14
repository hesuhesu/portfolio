import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useModal } from '../../../../../../common/hooks/useModal';
import { useAppToast } from '../../../../../../common/hooks/useAppToast';
import {
  CustomerFile,
  CustomerInfo,
  CustomerTermsAgreement,
  GetCustomerCustomerIdForm,
  MoAppCodeSummary,
} from '../interface';
import PersonalInformationModal from '../mod/PersonalInformationModal';
import MoAppCodeOtpModal from '../mod/MoAppCodeOtpModal';
import { usePostCustomerMoAppCode } from '../hooks/usePostCustomerMoAppCode';
import { usePostCustomerMoAppOtp } from '../hooks/usePostCustomerMoAppOtp';
import { copyTextToClipboard } from '../../../../../../common/utils/copyTextToClipboard';
import DisplayNumber from '../../../../../../common/component/fields/number/DisplayNumber';
import { openPrivacyConsentPdfPreviewModal } from '../utils/openPrivacyConsentPdfPreviewModal';
import PrivacyConsentModalInner from '../mod/PrivacyConsentModalInner';

const BasicInfo = ({
  data,
  customerInfo,
  customerProfilePhoto,
  customerTermsAgreement,
  moAppCode,
}: {
  data: GetCustomerCustomerIdForm;
  customerInfo: CustomerInfo;
  customerProfilePhoto: CustomerFile;
  customerTermsAgreement: CustomerTermsAgreement | null;
  moAppCode?: MoAppCodeSummary | null;
}) => {
  const { handleModal, resetModal } = useModal();
  const showToast = useAppToast();
  const customerId = Number(customerInfo?.customerId);
  const [appCode, setAppCode] = useState(moAppCode?.code ?? '');
  const [isGeneratingConsentPdf, setIsGeneratingConsentPdf] = useState(false);

  useEffect(() => {
    setAppCode(moAppCode?.code ?? '');
  }, [moAppCode?.code]);

  const { mutate: issueAppCode, isPending: isIssuingAppCode } =
    usePostCustomerMoAppCode(customerId);

  const showOtpError = (message: string) => {
    handleModal({
      isOpen: true,
      title: 'OTP 발급',
      contents: message,
      type: 'error',
    });
  };

  const { mutate: issueOtp, isPending: isIssuingOtp } = usePostCustomerMoAppOtp(
    customerId,
    (result) => {
      handleModal({
        isOpen: true,
        className: 'my_modal mo-app-otp-modal',
        modalSize: 'md',
        contents: (
          <MoAppCodeOtpModal
            customerId={customerId}
            customerName={customerInfo?.name ?? ''}
            franchiseName={customerInfo?.franchiseName}
            initialOtp={result}
          />
        ),
        type: '',
      });
    },
    showOtpError,
  );

  const handleIssueAppCode = () => {
    if (isIssuingAppCode) return;
    issueAppCode(undefined, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.data?.result?.code) {
          setAppCode(res.data.result.code);
        }
      },
    });
  };

  const handleIssueOtp = () => {
    if (isIssuingOtp || !appCode) return;
    issueOtp();
  };

  const handleCopyCustomerId = async (e: React.MouseEvent) => {
    const copied = await copyTextToClipboard(String(customerId));
    if (copied) {
      showToast('고객코드가 클립보드로 복사되었습니다.', {
        x: e.clientX,
        y: e.clientY,
      });
    }
  };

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

  // 서명된 동의서 PDF 미리보기 (+ 수정 후 재조회용 optionals 오버라이드)
  const handleViewPrivacyConsentPdf = async (optionalsOverride?: {
    optional1AgreeYn?: string | null;
    optional2AgreeYn?: string | null;
  }) => {
    if (!customerTermsAgreement?.agreedAt) {
      return;
    }
    const optional1AgreeYn =
      optionalsOverride?.optional1AgreeYn ??
      customerTermsAgreement.optional1Agree;
    const optional2AgreeYn =
      optionalsOverride?.optional2AgreeYn ??
      customerTermsAgreement.optional2Agree;
    const defaultPhone =
      data?.customerPhoneNumberList?.find((phone) => phone.defaultFlag === true)
        ?.number ||
      data?.customerPhoneNumberList?.[0]?.number ||
      '';
    try {
      setIsGeneratingConsentPdf(true);
      await openPrivacyConsentPdfPreviewModal(handleModal, {
        customerName: customerInfo?.name ?? '',
        phoneNumber: defaultPhone,
        agreedAt: customerTermsAgreement.agreedAt,
        signatureFileKey: data?.customerSignFile?.fileKey,
        requireAgreeYn: customerTermsAgreement.requireAgree,
        optional1AgreeYn,
        optional2AgreeYn,
        onEdit: () => {
          resetModal(1);
          handleModal({
            isOpen: true,
            type: '',
            title: '선택동의 수정',
            className: 'my_modal my_modal_1000',
            modalSize: 'lg',
            depth: 1,
            contents: (
              <PrivacyConsentModalInner
                mode="edit"
                customerId={customerId}
                customerName={customerInfo?.name ?? ''}
                phoneNumber={defaultPhone}
                agreedAt={customerTermsAgreement.agreedAt}
                signatureFileKey={data?.customerSignFile?.fileKey}
                requireAgreeYn={customerTermsAgreement.requireAgree}
                optional1AgreeYn={optional1AgreeYn}
                optional2AgreeYn={optional2AgreeYn}
                depth={1}
                onSaved={async (saved) => {
                  showToast('선택동의가 저장되었습니다.');
                  await handleViewPrivacyConsentPdf({
                    optional1AgreeYn: saved.optional1Agree,
                    optional2AgreeYn: saved.optional2Agree,
                  });
                }}
              />
            ),
          });
        },
      });
    } catch {
      handleModal({
        isOpen: true,
        title: '미리보기 실패',
        contents:
          '개인정보 동의서 PDF를 만들지 못했습니다. 서명 이미지 또는 네트워크 상태를 확인해 주세요.',
        type: 'error',
      });
    } finally {
      setIsGeneratingConsentPdf(false);
    }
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
    <div className="card-body">
      <h3 className="card_heading mb-20px">기본정보</h3>
      <table className="table table-bordered my_table mw-unset mb-20px">
        <colgroup>
          <col style={{ width: '140px' }} />
          <col />
        </colgroup>
        <tbody>
          <tr className="h-85px">
            <th>고객정보</th>
            <td>
              <div className="custinq_pic">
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
                  <div
                    className="mb-10px pointer"
                    style={{ textAlign: 'center' }}
                    title="클릭 시 고객 ID 복사"
                    onClick={handleCopyCustomerId}
                  >
                    {customerInfo?.alias ?? '-'}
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
                      <span className="pill_status color-3 h-30px">비활성</span>
                    )}
                  </div>
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <th>이름</th>
            <td>{customerInfo?.name}</td>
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
            <th>가입경로</th>
            <td>
              {[
                customerInfo?.referralSource,
                customerInfo?.referralSourceDetail,
              ]
                .filter(Boolean)
                .join(' > ') || '-'}
            </td>
          </tr>
          <tr>
            <th>담당자</th>
            <td>{customerInfo?.chargeUserName}</td>
          </tr>
          <tr>
            <th>앱 코드</th>
            <td>
              <div className="mo-app-code-row">
                {!appCode ? (
                  <button
                    type="button"
                    className="btn btn-primary color-3 w-130px btn_sm"
                    onClick={handleIssueAppCode}
                    disabled={isIssuingAppCode}
                  >
                    발급
                  </button>
                ) : (
                  <>
                    <div className="mo-app-code-chip">
                      <span className="mo-app-code-chip__text">{appCode}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary color-3 w-130px btn_sm flex-shrink-0"
                      onClick={handleIssueOtp}
                      disabled={isIssuingOtp}
                    >
                      OTP 생성
                    </button>
                  </>
                )}
              </div>
            </td>
          </tr>
          <tr>
            <th>앱 적립금</th>
            <td>
              <DisplayNumber value={customerInfo?.appPoint || '-'} />
            </td>
          </tr>
          <tr>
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
                <div className="d-flex align-items-center flex-wrap">
                  <span>
                    {'[' +
                      (customerTermsAgreement?.agreeType === '1'
                        ? '오프라인 서명'
                        : customerTermsAgreement?.agreeType === '2'
                          ? '문자 링크 동의'
                          : customerTermsAgreement?.agreeType) +
                      '] ' +
                      dayjs(customerTermsAgreement?.agreedAt).format(
                        'YYYY-MM-DD',
                      )}
                  </span>
                  <button
                    type="button"
                    className="btn btn-primary color-3 btn_sm ms-5px"
                    onClick={handleViewPrivacyConsentPdf}
                    disabled={isGeneratingConsentPdf}
                  >
                    정보동의하고 보기
                  </button>
                </div>
              )}
            </td>
          </tr>
        </tbody>
      </table>
      <button
        className="btn btn_md btn-outline-primary w-212px m-auto"
        onClick={handleAddTab}
      >
        보조기기 급여 청구 서류
      </button>
    </div>
  );
};

export default BasicInfo;
