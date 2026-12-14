import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InsuranceAccessoryFileType } from '../../../api/insurance/accessory';
import Spinner from '../../../common/component/Spinner';
import { useModal } from '../../../common/hooks/useModal';
import { LoadingWrapper } from '../../../common/wrapper/LoadingWrapper';
import {
  ACCESSORY_TAB_ITEMS,
  AccessoryTabKey,
} from './constants/accessoryTabs';
import { AccessoryDocumentList } from './features/file/AccessoryDocumentList';
import { UploaderSection } from './features/file/UploaderSection';
import { useAccessoryFaxFlow } from './hooks/useAccessoryFaxFlow';
import { useAccessoryFileActions } from './hooks/useAccessoryFileActions';
import { useDeleteInsuranceAccessoryUploadFile } from './hooks/useDeleteInsuranceAccessoryUploadFile';
import { useGetInsuranceAccessoryDetail } from './hooks/useGetInsuranceAccessoryDetail';
import { useGetInsuranceFranchiseIdFaxNumber } from './hooks/useGetInsuranceFranchiseIdFaxNumber';
import { usePostInsuranceAccessoryIdPrintPaymentClaim } from './hooks/usePostInsuranceAccessoryIdPrintPaymentClaim';
import { usePostInsuranceAccessoryIdPrintStandardContract } from './hooks/usePostInsuranceAccessoryIdPrintStandardContract';
import { usePostInsuranceAccessoryPdf } from './hooks/usePostInsuranceAccessoryPdf';
import { usePostInsuranceIdFranchiseId } from './hooks/usePostInsuranceIdFranchiseId';
import { usePutInsuranceAccessoryUploadFile } from './hooks/usePutInsuranceAccessoryUploadFile';
import { usePutInsuranceFranchiseIdFaxNumber } from './hooks/usePutInsuranceFranchiseIdFaxNumber';
import { usePostInsuranceAccessoryUploadFile } from './hooks/usePostInsuranceAccessoryUploadFile';
import {
  FILE_FIELD_TO_PARAM_MAP,
  FileInfo,
  InsuranceAccessoryDetailRes,
  TabKeyName,
} from './model';
import { Authorization } from './modal/Authorization';
import { FaxModal } from './modal/FaxModal';
import { PaymentClaim } from './modal/PaymentClaim';
import { SendOkModal } from './modal/SendOkModal';
import { StandardContract } from './modal/StandardContract';
import { downloadSelectedAccessoryFilesZip } from './utils/downloadSelectedAccessoryFilesZip';
import { pickPrintFileKeyForTabValue } from './utils/pickPrintFileKeyForTabValue';
import { printFile } from './utils/printFile';

type FileUploadTabKey = keyof typeof FILE_FIELD_TO_PARAM_MAP;

const getFirstFileKey = (value: unknown): string | undefined => {
  if (Array.isArray(value)) return value[0]?.fileKey;
  if (value && typeof value === 'object' && 'fileKey' in (value as any)) {
    return (value as { fileKey?: string }).fileKey;
  }
  return undefined;
};

const getAccessoryUploadMode = (
  tabKey: AccessoryTabKey,
): 'append' | 'replace' => {
  const tabMeta = ACCESSORY_TAB_ITEMS.find((item) => item.key === tabKey);
  return tabMeta?.kind === 'A' ? 'append' : 'replace';
};

// 액세서리 보험 상세 페이지 조립부: 데이터 훅과 UI 컴포넌트 연결만 담당한다.
export const Detail = () => {
  const navigate = useNavigate();
  const { handleModal } = useModal();
  const {
    data: insuranceDetail,
    isLoading,
    error,
  } = useGetInsuranceAccessoryDetail();

  const { data: faxNumber } = useGetInsuranceFranchiseIdFaxNumber();
  const [checkedFileKeys, setCheckedFileKeys] = useState<string[]>([]);
  const [viewerSelectedFileKey, setViewerSelectedFileKey] = useState<
    string | undefined
  >();
  const [tabkey, setTabkey] = useState<AccessoryTabKey>('prescriptionFile');
  const [sendOkModalShow, setSendOkModalShow] = useState<boolean>(false);
  const [faxModalShow, setFaxModalShow] = useState<boolean>(false);
  const [paymentClaimModalShow, setPaymentClaimModalShow] =
    useState<boolean>(false);
  const [standardContractModalShow, setStandardContractModalShow] =
    useState<boolean>(false);
  const [authorizationModalShow, setAuthorizationModalShow] =
    useState<boolean>(false);
  const [faxNumberChange, setFaxNumberChange] = useState('');

  const { mutate: uploadFileMutate } = usePostInsuranceAccessoryUploadFile();
  const { mutate: uploadReplaceFileMutate } =
    usePutInsuranceAccessoryUploadFile();
  const { mutate: deleteUploadFileMutate } =
    useDeleteInsuranceAccessoryUploadFile();
  const { mutate: postInsuranceAccessoryPdfMutate } =
    usePostInsuranceAccessoryPdf();
  const { mutate: postInsuranceIdFranchiseIdMutation } =
    usePostInsuranceIdFranchiseId();
  const { mutate: putFaxNumberMutation } =
    usePutInsuranceFranchiseIdFaxNumber();
  const printPaymentClaim = usePostInsuranceAccessoryIdPrintPaymentClaim(
    insuranceDetail?.saleId || 0,
  );
  const printStandardContract =
    usePostInsuranceAccessoryIdPrintStandardContract(
      insuranceDetail?.saleId || 0,
    );

  const uploadMode = getAccessoryUploadMode(tabkey);
  const allowMultiple = uploadMode === 'append';

  const { handleDeleteFile, handleUploadFile, handleReplaceFile } =
    useAccessoryFileActions({
      tabkey,
      uploadFileMutate,
      uploadReplaceFileMutate,
      deleteUploadFileMutate,
    });

  const { faxSending, triggerSendFax } = useAccessoryFaxFlow({
    tabkey,
    checkedFileKeys,
    insuranceDetail: insuranceDetail ?? undefined,
    postInsuranceIdFranchiseId: postInsuranceIdFranchiseIdMutation,
    handleModal,
  });

  useEffect(() => {
    if (faxNumber) setFaxNumberChange(faxNumber);
  }, [faxNumber]);

  // Enter/Blur/저장 버튼에서 동일 로직으로 저장해 중복 요청을 줄인다.
  const saveFaxNumber = () => {
    const nextFaxNumber = faxNumberChange.trim();
    if (!nextFaxNumber || nextFaxNumber === faxNumber) return;
    putFaxNumberMutation(nextFaxNumber);
  };

  const handlePrint = () => {
    const fileType = FILE_FIELD_TO_PARAM_MAP[tabkey as FileUploadTabKey];

    if (tabkey === 'paymentClaimFile') {
      printPaymentClaim.mutate(fileType, {
        onSuccess: () => {
          const fileKey = insuranceDetail?.paymentClaimFile?.fileKey;
          if (!fileKey) {
            alert('해당 문서는 출력할 수 없습니다.');
            return;
          }
          const fileUrl = `${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${fileKey}`;
          if (fileUrl) printFile(fileUrl);
        },
      });
      return;
    }

    if (tabkey === 'standardContractFile') {
      printStandardContract.mutate(fileType, {
        onSuccess: () => {
          const fileKey = insuranceDetail?.standardContractFile?.fileKey;
          if (!fileKey) {
            alert('해당 문서는 출력할 수 없습니다.');
            return;
          }
          const fileUrl = `${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${fileKey}`;
          if (fileUrl) printFile(fileUrl);
        },
      });
      return;
    }

    const fileKey = pickPrintFileKeyForTabValue(
      insuranceDetail?.[tabkey],
      viewerSelectedFileKey,
      getFirstFileKey,
    );
    if (fileKey) {
      const fileUrl = `${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${fileKey}`;
      printFile(fileUrl);
    } else {
      alert('해당 문서는 출력할 수 없습니다.');
    }
  };

  const handlePrintSelectedItems = async () => {
    if (checkedFileKeys.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '출력할 선택항목이 없습니다.',
        type: 'warning',
      });
      return;
    }
    if (!insuranceDetail) return;
    await downloadSelectedAccessoryFilesZip(
      insuranceDetail,
      checkedFileKeys,
      handleModal,
    );
  };

  useEffect(() => {
    if (!isLoading && insuranceDetail) {
      const targetTabs: (keyof InsuranceAccessoryDetailRes)[] = [
        'paymentClaimFile',
        'standardContractFile',
        'authorizationFile',
      ];

      if (targetTabs.includes(tabkey)) {
        const fileInfo = insuranceDetail[tabkey] as FileInfo | null | undefined;
        if (!fileInfo || fileInfo.fileKey === null || fileInfo.fileKey === '') {
          postInsuranceAccessoryPdfMutate(
            FILE_FIELD_TO_PARAM_MAP[
              tabkey as FileUploadTabKey
            ] as InsuranceAccessoryFileType,
          );
        }
      }
    }
  }, [tabkey]);

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        데이터를 불러오는 중 오류가 발생했습니다.
      </div>
    );
  }

  return (
    <LoadingWrapper isLoading={isLoading}>
      {faxSending && <Spinner />}
      <SendOkModal
        show={sendOkModalShow}
        handleClose={() => setSendOkModalShow(false)}
      />
      <FaxModal
        show={faxModalShow}
        handleClose={() => setFaxModalShow(false)}
      />
      <PaymentClaim
        show={paymentClaimModalShow}
        handleClose={() => setPaymentClaimModalShow(false)}
        initialData={insuranceDetail?.paymentClaim}
      />
      <StandardContract
        show={standardContractModalShow}
        handleClose={() => setStandardContractModalShow(false)}
        initialData={insuranceDetail?.standardContract}
      />
      <Authorization
        show={authorizationModalShow}
        handleClose={() => setAuthorizationModalShow(false)}
        initialData={insuranceDetail?.authorization}
        productName={insuranceDetail?.productName ?? ''}
      />

      <div className="row-content">
        <div className="left_content">
          <h3 className="page_title mb-20px">보청기 구입 급여 청구 작성</h3>
          <div className="card mycard">
            <div className="card-body">
              <div className="d-flex align-items-start justify-content-between">
                <h3 className="card_heading">{TabKeyName[tabkey]}</h3>
                {[
                  'paymentClaimFile',
                  'standardContractFile',
                  'authorizationFile',
                ].includes(tabkey) && (
                  <button
                    className="btn btn-fix w-110p btn_md ms-20px"
                    onClick={() => {
                      if (tabkey === 'paymentClaimFile')
                        setPaymentClaimModalShow(true);
                      else if (tabkey === 'standardContractFile')
                        setStandardContractModalShow(true);
                      else if (tabkey === 'authorizationFile')
                        setAuthorizationModalShow(true);
                    }}
                  >
                    정보 수정하기
                  </button>
                )}
              </div>

              <UploaderSection
                fileDomain="insurance_accessory"
                insuranceDetail={insuranceDetail ?? undefined}
                tabkey={tabkey}
                tabKeyName={TabKeyName}
                uploadMode={uploadMode}
                allowMultiple={allowMultiple}
                onDeleteFile={handleDeleteFile}
                onUploadFile={handleUploadFile}
                onReplaceFile={handleReplaceFile}
                onViewerFileKeyChange={setViewerSelectedFileKey}
              />
              <div className="row mt-20px med-fbtn-wrap">
                <div className="col-md-6 col-12">
                  <div className="d-flex">
                    <button
                      className="btn btn-success btn_md w-60px"
                      onClick={handlePrint}
                    >
                      출력
                    </button>
                    <button
                      className="btn btn-primary color-3 btn_md ms-5px"
                      onClick={handlePrintSelectedItems}
                    >
                      선택항목 출력
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="right_wrapper_content"></div>

        <div className="right-content">
          <div className="right-header f-semibold">
            <p>{insuranceDetail?.productName || '제품명 정보 없음'}</p>
            <span className="f-15">
              <img
                className="me-5px"
                src={process.env.PUBLIC_URL + '/assets/icons/customer_icon.svg'}
                alt="customer icon"
              />
              {insuranceDetail?.customerAlias ||
                insuranceDetail?.customerName ||
                '고객명 정보 없음'}{' '}
              고객님
            </span>
          </div>
          <div className="rightbar-content f-18">
            <AccessoryDocumentList
              insuranceDetail={insuranceDetail ?? undefined}
              tabkey={tabkey}
              checkedFileKeys={checkedFileKeys}
              setTabkey={setTabkey}
              setCheckedFileKeys={setCheckedFileKeys}
            />

            <div className="div_btn_phone mb-0">
              <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
                <i className="icon_call"></i>수신번호
              </label>
              <div className="btn_phone_field">
                <input
                  type="text"
                  className="form-control txt_phone"
                  value={faxNumberChange ?? '팩스 수신번호를 입력해 주세요'}
                  onChange={(e) => setFaxNumberChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      saveFaxNumber();
                      (e.target as HTMLInputElement).blur();
                    }
                  }}
                  onBlur={saveFaxNumber}
                />
                <button className="btn btn-default p-0 ms-8px">
                  <img
                    className="m-0"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_edit_phone.png'
                    }
                    alt="edit icon"
                    onClick={saveFaxNumber}
                  />
                </button>
              </div>
            </div>

            <div className="rightbar-footer">
              <button
                className="btn btn-light w-90px btn_md"
                onClick={() => navigate(-1)}
              >
                목록
              </button>
              <div className="rightbtn-wrap">
                <button
                  className="btn btn-primary w-90px btn_md"
                  onClick={() => {
                    if (!insuranceDetail) return;
                    const allFileKeys = ACCESSORY_TAB_ITEMS.flatMap((tab) => {
                      const value = insuranceDetail?.[tab.key] as unknown;
                      if (Array.isArray(value)) {
                        return value
                          .map((file) => file?.fileKey)
                          .filter((key): key is string => !!key);
                      }
                      const singleKey = getFirstFileKey(value);
                      return singleKey ? [singleKey] : [];
                    });
                    setCheckedFileKeys(allFileKeys);
                  }}
                >
                  전체선택
                </button>

                <button
                  className="btn btn-primary color-3 btn_md ms-5px"
                  onClick={triggerSendFax}
                >
                  선택 건 팩스 보내기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LoadingWrapper>
  );
};
