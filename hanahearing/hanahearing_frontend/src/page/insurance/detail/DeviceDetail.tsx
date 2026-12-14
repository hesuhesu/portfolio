import { useCallback, useEffect, useRef, useState } from 'react';
import { ItemButtonA } from './features/file/ItemButtonA';
import { ItemButtonB } from './features/file/ItemButtonB';
import {
  DEVICE_FILE_FIELD_TO_PARAM_MAP,
  DeviceTabKeyName,
  FileInfo,
  InsuranceDeviceDetailRes,
} from './interface';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../../../common/hooks/useModal';
import { useGetInsuranceDeviceDetail } from './hooks/useGetInsuranceDeviceDetail';
import { usePostInsuranceDeviceUploadFile } from './hooks/usePostInsuranceDeviceUploadFile';
import { usePutInsuranceDeviceUploadFile } from './hooks/usePutInsuranceDeviceUploadFile';
import { useDeleteInsuranceDeviceUploadFile } from './hooks/useDeleteInsuranceDeviceUploadFile';
import { usePostInsuranceDevicePdf } from './hooks/usePostInsuranceDevicePdf';
import { DeviceAuthorization } from './modal/DeviceAuthorization';
import { FaxReq, InsuranceDeviceFileType } from '../../../api/insurance/device';
import { DeviceSuitableManagementClaim } from './modal/DeviceSuitableManagementClaim';
import { FaxModal } from './modal/FaxModal';
import { usePostInsuranceIdFranchiseId } from './hooks/usePostInsuranceIdFranchiseId';
import {
  InsuranceIdFranchiseIdFaxRes,
  useGetInsuranceIdFranchiseIdFax,
} from './hooks/useGetInsuranceIdFranchiseIdFax';
import { useGetInsuranceFranchiseIdFaxNumber } from './hooks/useGetInsuranceFranchiseIdFaxNumber';
import { usePutInsuranceFranchiseIdFaxNumber } from './hooks/usePutInsuranceFranchiseIdFaxNumber';
import { LoadingWrapper } from '../../../common/wrapper/LoadingWrapper';
import { DeviceSuitableManagementClaimSecond } from './modal/DeviceSuitableManagementClaimSecond';
import { DeviceSuitableManagementClaimThird } from './modal/DeviceSuitableManagementClaimThird';
import { DeviceSuitableManagementClaimFourth } from './modal/DeviceSuitableManagementClaimFourth';
import { UploaderSection } from './features/file/UploaderSection';
import { downloadSelectedDeviceFilesZip } from './utils/downloadSelectedDeviceFilesZip';
import { pickPrintFileKeyForTabValue } from './utils/pickPrintFileKeyForTabValue';

type FileUploadTabKey = keyof typeof DEVICE_FILE_FIELD_TO_PARAM_MAP;
const DEVICE_BUTTON_B_TABS: ReadonlySet<keyof InsuranceDeviceDetailRes> =
  new Set([
    'suitableManagementClaimFile',
    'suitableManagementClaimSecondFile',
    'suitableManagementClaimThirdFile',
    'suitableManagementClaimFourthFile',
    'authorizationFile',
  ]);

// 팩스 polling 최대 횟수 (5초 = 500ms × 10)
const MAX_POLLING_ATTEMPTS = 10;

const getFirstFileKey = (value: unknown): string | undefined => {
  if (Array.isArray(value)) return value[0]?.fileKey;
  if (value && typeof value === 'object' && 'fileKey' in (value as object)) {
    return (value as { fileKey?: string }).fileKey;
  }
  return undefined;
};

// 탭별 ZIP 체크: 단건·배열 모두에서 fileKey 목록 추출
const tabFileKeysFromDetail = (
  value: FileInfo | FileInfo[] | undefined,
): string[] => {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((f) => f.fileKey).filter(Boolean);
  }
  return value.fileKey ? [value.fileKey] : [];
};

export const DeviceDetail = () => {
  const navigate = useNavigate();
  const { handleModal, resetModal } = useModal();

  const [tabkey, setTabkey] =
    useState<keyof InsuranceDeviceDetailRes>('hearingTestFile');
  // Device도 Accessory와 동일하게 ButtonA/B 기준으로 업로드 정책을 분리한다.
  const uploadMode = DEVICE_BUTTON_B_TABS.has(tabkey) ? 'replace' : 'append';
  const allowMultiple = uploadMode === 'append';
  const [faxModalShow, setFaxModalShow] = useState<boolean>(false);
  const [checkedFileKeys, setCheckedFileKeys] = useState<string[]>([]);
  const [viewerSelectedFileKey, setViewerSelectedFileKey] = useState<
    string | undefined
  >();
  const [sendKey, setSendKey] = useState<string | null>(null);
  const [isPolling, setIsPolling] = useState(false);
  const [pollingCount, setPollingCount] = useState(0);
  const [faxSending, setFaxSending] = useState(false);
  const [
    suitableManagementClaimModalShow,
    setSuitableManagementClaimModalShow,
  ] = useState<boolean>(false);
  const [
    suitableManagementClaimSecondModalShow,
    setSuitableManagementClaimSecondModalShow,
  ] = useState<boolean>(false);
  const [
    suitableManagementClaimThirdModalShow,
    setSuitableManagementClaimThirdModalShow,
  ] = useState<boolean>(false);
  const [
    suitableManagementClaimFourthModalShow,
    setSuitableManagementClaimFourthModalShow,
  ] = useState<boolean>(false);
  const [authorizationModalShow, setAuthorizationModalShow] =
    useState<boolean>(false);
  const [faxNumberChange, setFaxNumberChange] = useState('');

  const {
    data: insuranceDetail,
    isLoading,
    error,
  } = useGetInsuranceDeviceDetail();
  const { data: faxNumber } = useGetInsuranceFranchiseIdFaxNumber();
  const { mutate: uploadFileMutate } = usePostInsuranceDeviceUploadFile();
  const { mutate: uploadReplaceFileMutate } = usePutInsuranceDeviceUploadFile();
  const { mutate: deleteUploadFileMutate } =
    useDeleteInsuranceDeviceUploadFile();
  const { mutate: postInsuranceDevicePdfMutate } = usePostInsuranceDevicePdf();
  const { mutate: postInsuranceIdFranchiseIdMutation } =
    usePostInsuranceIdFranchiseId();
  const { mutate: putFaxNumberMutation } =
    usePutInsuranceFranchiseIdFaxNumber();
  const {
    data: faxList,
    refetch,
    error: faxFetchError,
    isFetching: faxIsFetching,
  } = useGetInsuranceIdFranchiseIdFax(sendKey ?? '', isPolling);

  // refetch를 ref로 저장하여 의존성 배열에서 제거
  const refetchRef = useRef(refetch);
  useEffect(() => {
    refetchRef.current = refetch;
  }, [refetch]);

  // handleModal을 ref로 저장하여 의존성 배열에서 제거
  const handleModalRef = useRef(handleModal);
  useEffect(() => {
    handleModalRef.current = handleModal;
  }, [handleModal]);

  // 안정화된 의존성 값 추출 (원시값)
  const faxListLength = Array.isArray(faxList) ? faxList.length : 0;
  // API가 단일 객체(status)를 반환할 때도 전송 완료로 처리
  const faxCompleted =
    faxListLength > 0 ||
    (faxList != null &&
      !Array.isArray(faxList) &&
      (faxList as InsuranceIdFranchiseIdFaxRes).status === 'COMPLETED');

  // fax
  useEffect(() => {
    if (faxNumber) setFaxNumberChange(faxNumber);
  }, [faxNumber]);

  const handleSendFax = () => {
    if (!tabkey) return;

    const faxData: FaxReq = {
      fileKeys: checkedFileKeys,
      insuranceType: 'DEVICE',
      resendReason: '',
    };
    handleModal({
      isOpen: true,
      title: '확인',
      contents: `${checkedFileKeys?.length > 10 ? '첨부 파일이 10개를 초과하는 경우\n10개 단위로 나누어 전송됩니다.\n\n' : ''}팩스를 보내시겠습니까?`,
      type: 'warning',
      callback: () => {
        postInsuranceIdFranchiseIdMutation(faxData, {
          onSuccess: (res) => {
            const key = res.data?.result;
            setSendKey(key);
            setPollingCount(0);
            setIsPolling(true);
            setFaxSending(true); // 로딩 표시
          },
        });
      },
    });
  };

  // 팩스 전송 폴링 로직 (5초 타임아웃)
  useEffect(() => {
    if (!sendKey || !isPolling) return;

    // API 요청 중이면 응답 대기
    if (faxIsFetching) {
      return;
    }

    // 로컬 변수로 에러 코드 추출 (상태가 아닌 직접 값 사용)
    const currentErrorCode = (faxFetchError as any)?.data?.code ?? null;

    // 성공 체크 (실제 전송 완료)
    if (faxCompleted) {
      setIsPolling(false);
      setPollingCount(0);
      setFaxSending(false);
      setSendKey(null);
      handleModalRef.current({
        isOpen: true,
        title: '팩스 전송 완료',
        contents: '팩스가 성공적으로 전송되었습니다.',
        type: 'confirm',
      });
      return;
    }

    // 5초 후 타임아웃 체크
    if (pollingCount >= MAX_POLLING_ATTEMPTS) {
      if (currentErrorCode === 'E940011') {
        // 전송중 상태가 유지되면 → 전송 요청 성공
        setIsPolling(false);
        setPollingCount(0);
        setFaxSending(false);
        setSendKey(null);
        handleModalRef.current({
          isOpen: true,
          title: '팩스 전송 요청 완료',
          contents: '팩스 전송 요청이 정상 접수되었습니다.',
          type: 'confirm',
        });
      } else {
        // 5초 후에도 응답 없음 → 경고
        setIsPolling(false);
        setPollingCount(0);
        setFaxSending(false);
        setSendKey(null);
        handleModalRef.current({
          isOpen: true,
          title: '팩스 상태 확인 불가',
          contents:
            '팩스 전송 상태를 확인할 수 없습니다. 나중에 다시 확인해주세요.',
          type: 'alert',
        });
      }
      return;
    }

    // 전송중 상태 → 계속 polling (5초까지)
    if (currentErrorCode === 'E940011' || currentErrorCode === null) {
      const timer = setTimeout(() => {
        setPollingCount((prev) => prev + 1);
        refetchRef.current();
      }, 500);
      return () => clearTimeout(timer);
    } else {
      // 기타 에러 → 즉시 실패 처리
      setIsPolling(false);
      setPollingCount(0);
      setFaxSending(false);
      setSendKey(null);
      handleModalRef.current({
        isOpen: true,
        title: '팩스 전송 실패',
        contents: '팩스 전송에 실패했습니다. 다시 시도해주세요.',
        type: 'error',
      });
    }
  }, [
    sendKey,
    isPolling,
    faxListLength,
    faxCompleted,
    faxFetchError,
    faxIsFetching,
    pollingCount,
  ]);

  // pdf 생성
  useEffect(() => {
    if (!isLoading && insuranceDetail) {
      const targetTabs: (keyof InsuranceDeviceDetailRes)[] = [
        'suitableManagementClaimFile',
        'suitableManagementClaimSecondFile',
        'suitableManagementClaimThirdFile',
        'suitableManagementClaimFourthFile',
        'authorizationFile',
      ];

      if (targetTabs.includes(tabkey)) {
        const fileInfo = insuranceDetail[tabkey] as FileInfo | null;
        if (!fileInfo || fileInfo.fileKey === null || fileInfo.fileKey === '') {
          postInsuranceDevicePdfMutate(
            DEVICE_FILE_FIELD_TO_PARAM_MAP[
              tabkey as FileUploadTabKey
            ] as InsuranceDeviceFileType,
          );
        }
      }
    }
  }, [tabkey]);

  // DeviceUploaderSection 콜백 함수들 (메모이제이션으로 불필요한 리렌더링 방지)
  const handleDeleteFile = useCallback(
    (fileKey?: string) => {
      deleteUploadFileMutate({
        fileType: DEVICE_FILE_FIELD_TO_PARAM_MAP[tabkey as FileUploadTabKey],
        fileKey,
      });
    },
    [tabkey, deleteUploadFileMutate],
  );

  const handleUploadFile = useCallback(
    (files: File[]) => {
      uploadFileMutate({
        fileType: DEVICE_FILE_FIELD_TO_PARAM_MAP[tabkey as FileUploadTabKey],
        files,
      });
    },
    [tabkey, uploadFileMutate],
  );

  const handleReplaceFile = useCallback(
    (files: File[]) => {
      uploadReplaceFileMutate({
        fileType: DEVICE_FILE_FIELD_TO_PARAM_MAP[tabkey as FileUploadTabKey],
        files,
      });
    },
    [tabkey, uploadReplaceFileMutate],
  );

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        데이터를 불러오는 중 오류가 발생했습니다.
      </div>
    );
  }

  const handlePrint = () => {
    const fileType = DEVICE_FILE_FIELD_TO_PARAM_MAP[tabkey as FileUploadTabKey];

    const printFile = (fileUrl: string) => {
      fetch(fileUrl)
        .then((res) => {
          if (!res.ok) throw new Error('파일을 불러올 수 없습니다.');
          return res.blob();
        })
        .then((blob) => {
          const blobUrl = URL.createObjectURL(blob);

          // iframe 생성
          const iframe = document.createElement('iframe');
          iframe.style.position = 'fixed';
          iframe.style.width = '0';
          iframe.style.height = '0';
          iframe.style.border = '0';
          iframe.src = blobUrl;

          document.body.appendChild(iframe);

          iframe.onload = () => {
            // iframe 안에서 프린트 실행
            iframe.contentWindow?.focus();
            iframe.contentWindow?.print();

            // 프린트 후 정리
            // setTimeout(() => {
            //   document.body.removeChild(iframe);
            //   URL.revokeObjectURL(blobUrl);
            // }, 1000);
          };
        })
        .catch(() => alert('문서를 불러오는 데 실패했습니다.'));
    };

    const fileKey = pickPrintFileKeyForTabValue(
      insuranceDetail?.[tabkey],
      viewerSelectedFileKey,
      getFirstFileKey,
    );
    if (fileKey) {
      const fileUrl = `${process.env.REACT_APP_FILE_SERVER_URL}/insurance_device/${fileKey}`;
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
    await downloadSelectedDeviceFilesZip(
      insuranceDetail,
      checkedFileKeys,
      handleModal,
    );
  };

  return (
    <LoadingWrapper isLoading={isLoading}>
      {/* {faxSending && <Spinner />} */}
      <FaxModal
        show={faxModalShow}
        handleClose={() => setFaxModalShow(false)}
      />
      <DeviceSuitableManagementClaim
        show={suitableManagementClaimModalShow}
        handleClose={() => setSuitableManagementClaimModalShow(false)}
        initialData={insuranceDetail?.suitableManagementClaim}
      />
      <DeviceSuitableManagementClaimSecond
        show={suitableManagementClaimSecondModalShow}
        handleClose={() => setSuitableManagementClaimSecondModalShow(false)}
        initialData={insuranceDetail?.suitableManagementClaimSecond}
      />
      <DeviceSuitableManagementClaimThird
        show={suitableManagementClaimThirdModalShow}
        handleClose={() => setSuitableManagementClaimThirdModalShow(false)}
        initialData={insuranceDetail?.suitableManagementClaimThird}
      />
      <DeviceSuitableManagementClaimFourth
        show={suitableManagementClaimFourthModalShow}
        handleClose={() => setSuitableManagementClaimFourthModalShow(false)}
        initialData={insuranceDetail?.suitableManagementClaimFourth}
      />
      <DeviceAuthorization
        show={authorizationModalShow}
        handleClose={() => setAuthorizationModalShow(false)}
        initialData={insuranceDetail?.authorization}
        productName={insuranceDetail?.productName ?? ''}
      />
      <div className="row-content">
        <div className="left_content">
          <h3 className="page_title mb-20px">후기 적합관리 급여 청구 작성</h3>
          <div className="card mycard">
            <div className="card-body">
              <div className="d-flex align-items-start justify-content-between">
                <h3 className="card_heading">{DeviceTabKeyName[tabkey]}</h3>
                {[
                  'suitableManagementClaimFile',
                  'suitableManagementClaimSecondFile',
                  'suitableManagementClaimThirdFile',
                  'suitableManagementClaimFourthFile',
                  'authorizationFile',
                ].includes(tabkey) && (
                  <button
                    className="btn btn-fix w-110p btn_md ms-20px"
                    onClick={() => {
                      if (tabkey === 'suitableManagementClaimFile')
                        setSuitableManagementClaimModalShow(true);
                      else if (tabkey === 'suitableManagementClaimSecondFile')
                        setSuitableManagementClaimSecondModalShow(true);
                      else if (tabkey === 'suitableManagementClaimThirdFile')
                        setSuitableManagementClaimThirdModalShow(true);
                      else if (tabkey === 'suitableManagementClaimFourthFile')
                        setSuitableManagementClaimFourthModalShow(true);
                      else if (tabkey === 'authorizationFile')
                        setAuthorizationModalShow(true);
                    }}
                  >
                    정보 수정하기
                  </button>
                )}
              </div>

              <UploaderSection
                fileDomain="insurance_device"
                insuranceDetail={insuranceDetail}
                tabkey={tabkey}
                tabKeyName={DeviceTabKeyName}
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
              {' '}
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
            <ItemButtonA
              enable={tabkey === 'hearingTestFile'}
              title={'청력검사지'}
              handleTab={() => setTabkey('hearingTestFile')}
              data={insuranceDetail?.hearingTestFile}
              checked={(() => {
                const keys = tabFileKeysFromDetail(
                  insuranceDetail?.hearingTestFile,
                );
                return (
                  keys.length > 0 &&
                  keys.every((k) => checkedFileKeys.includes(k))
                );
              })()}
              onChangeChecked={(checked) => {
                const fileKeys = tabFileKeysFromDetail(
                  insuranceDetail?.hearingTestFile,
                );
                if (fileKeys.length === 0) return;
                setCheckedFileKeys((prev) => {
                  if (checked) {
                    return [...new Set([...prev, ...fileKeys])];
                  }
                  return prev.filter((k) => !fileKeys.includes(k));
                });
              }}
            />
            <ItemButtonA
              enable={tabkey === 'fittingReportFile'}
              title={'피팅리포트'}
              handleTab={() => setTabkey('fittingReportFile')}
              data={insuranceDetail?.fittingReportFile}
              checked={(() => {
                const keys = tabFileKeysFromDetail(
                  insuranceDetail?.fittingReportFile,
                );
                return (
                  keys.length > 0 &&
                  keys.every((k) => checkedFileKeys.includes(k))
                );
              })()}
              onChangeChecked={(checked) => {
                const fileKeys = tabFileKeysFromDetail(
                  insuranceDetail?.fittingReportFile,
                );
                if (fileKeys.length === 0) return;
                setCheckedFileKeys((prev) => {
                  if (checked) {
                    return [...new Set([...prev, ...fileKeys])];
                  }
                  return prev.filter((k) => !fileKeys.includes(k));
                });
              }}
            />
            <ItemButtonA
              enable={tabkey === 'paymentReceiptFile'}
              title={'자부담 영수증'}
              handleTab={() => setTabkey('paymentReceiptFile')}
              data={insuranceDetail?.paymentReceiptFile}
              checked={(() => {
                const keys = tabFileKeysFromDetail(
                  insuranceDetail?.paymentReceiptFile,
                );
                return (
                  keys.length > 0 &&
                  keys.every((k) => checkedFileKeys.includes(k))
                );
              })()}
              onChangeChecked={(checked) => {
                const fileKeys = tabFileKeysFromDetail(
                  insuranceDetail?.paymentReceiptFile,
                );
                if (fileKeys.length === 0) return;
                setCheckedFileKeys((prev) => {
                  if (checked) {
                    return [...new Set([...prev, ...fileKeys])];
                  }
                  return prev.filter((k) => !fileKeys.includes(k));
                });
              }}
            />
            <ItemButtonA
              enable={tabkey === 'taxInvoiceFile'}
              title={'세금계산서(선택)'}
              handleTab={() => setTabkey('taxInvoiceFile')}
              data={insuranceDetail?.taxInvoiceFile}
              checked={(() => {
                const keys = tabFileKeysFromDetail(
                  insuranceDetail?.taxInvoiceFile,
                );
                return (
                  keys.length > 0 &&
                  keys.every((k) => checkedFileKeys.includes(k))
                );
              })()}
              onChangeChecked={(checked) => {
                const fileKeys = tabFileKeysFromDetail(
                  insuranceDetail?.taxInvoiceFile,
                );
                if (fileKeys.length === 0) return;
                setCheckedFileKeys((prev) => {
                  if (checked) {
                    return [...new Set([...prev, ...fileKeys])];
                  }
                  return prev.filter((k) => !fileKeys.includes(k));
                });
              }}
            />
            <ItemButtonB
              enable={tabkey === 'suitableManagementClaimFile'}
              title={'후기 적합관리 급여 청구서(1차)'}
              handleTab={() => setTabkey('suitableManagementClaimFile')}
              data={insuranceDetail?.suitableManagementClaimFile}
              checked={checkedFileKeys.includes(
                insuranceDetail?.suitableManagementClaimFile?.fileKey || '',
              )}
              onChangeChecked={(checked) => {
                const fileKey =
                  insuranceDetail?.suitableManagementClaimFile?.fileKey;
                if (!fileKey) return;

                setCheckedFileKeys((prev) =>
                  checked
                    ? [...prev, fileKey]
                    : prev.filter((key) => key !== fileKey),
                );
              }}
            />
            <ItemButtonB
              enable={tabkey === 'suitableManagementClaimSecondFile'}
              title={'후기 적합관리 급여 청구서(2차)'}
              handleTab={() => setTabkey('suitableManagementClaimSecondFile')}
              data={insuranceDetail?.suitableManagementClaimSecondFile}
              checked={checkedFileKeys.includes(
                insuranceDetail?.suitableManagementClaimSecondFile?.fileKey ||
                  '',
              )}
              onChangeChecked={(checked) => {
                const fileKey =
                  insuranceDetail?.suitableManagementClaimSecondFile?.fileKey;
                if (!fileKey) return;

                setCheckedFileKeys((prev) =>
                  checked
                    ? [...prev, fileKey]
                    : prev.filter((key) => key !== fileKey),
                );
              }}
            />
            <ItemButtonB
              enable={tabkey === 'suitableManagementClaimThirdFile'}
              title={'후기 적합관리 급여 청구서(3차)'}
              handleTab={() => setTabkey('suitableManagementClaimThirdFile')}
              data={insuranceDetail?.suitableManagementClaimThirdFile}
              checked={checkedFileKeys.includes(
                insuranceDetail?.suitableManagementClaimThirdFile?.fileKey ||
                  '',
              )}
              onChangeChecked={(checked) => {
                const fileKey =
                  insuranceDetail?.suitableManagementClaimThirdFile?.fileKey;
                if (!fileKey) return;

                setCheckedFileKeys((prev) =>
                  checked
                    ? [...prev, fileKey]
                    : prev.filter((key) => key !== fileKey),
                );
              }}
            />
            <ItemButtonB
              enable={tabkey === 'suitableManagementClaimFourthFile'}
              title={'후기 적합관리 급여 청구서(4차)'}
              handleTab={() => setTabkey('suitableManagementClaimFourthFile')}
              data={insuranceDetail?.suitableManagementClaimFourthFile}
              checked={checkedFileKeys.includes(
                insuranceDetail?.suitableManagementClaimFourthFile?.fileKey ||
                  '',
              )}
              onChangeChecked={(checked) => {
                const fileKey =
                  insuranceDetail?.suitableManagementClaimFourthFile?.fileKey;
                if (!fileKey) return;

                setCheckedFileKeys((prev) =>
                  checked
                    ? [...prev, fileKey]
                    : prev.filter((key) => key !== fileKey),
                );
              }}
            />
            <ItemButtonB
              enable={tabkey === 'authorizationFile'}
              title={'위임장(선택)'}
              handleTab={() => setTabkey('authorizationFile')}
              data={insuranceDetail?.authorizationFile}
              checked={checkedFileKeys.includes(
                insuranceDetail?.authorizationFile?.fileKey || '',
              )}
              onChangeChecked={(checked) => {
                const fileKey = insuranceDetail?.authorizationFile?.fileKey;
                if (!fileKey) return;

                setCheckedFileKeys((prev) =>
                  checked
                    ? [...prev, fileKey]
                    : prev.filter((key) => key !== fileKey),
                );
              }}
            />
            <ItemButtonA
              enable={tabkey === 'identificationFile'}
              title={'신분증'}
              handleTab={() => setTabkey('identificationFile')}
              data={insuranceDetail?.identificationFile}
              checked={(() => {
                const keys = tabFileKeysFromDetail(
                  insuranceDetail?.identificationFile,
                );
                return (
                  keys.length > 0 &&
                  keys.every((k) => checkedFileKeys.includes(k))
                );
              })()}
              onChangeChecked={(checked) => {
                const fileKeys = tabFileKeysFromDetail(
                  insuranceDetail?.identificationFile,
                );
                if (fileKeys.length === 0) return;
                setCheckedFileKeys((prev) => {
                  if (checked) {
                    return [...new Set([...prev, ...fileKeys])];
                  }
                  return prev.filter((k) => !fileKeys.includes(k));
                });
              }}
            />
            <ItemButtonA
              enable={tabkey === 'otherDocumentsFile'}
              title={'기타서류'}
              handleTab={() => setTabkey('otherDocumentsFile')}
              data={insuranceDetail?.otherDocumentsFile}
              checked={(() => {
                const keys = tabFileKeysFromDetail(
                  insuranceDetail?.otherDocumentsFile,
                );
                return (
                  keys.length > 0 &&
                  keys.every((k) => checkedFileKeys.includes(k))
                );
              })()}
              onChangeChecked={(checked) => {
                const fileKeys = tabFileKeysFromDetail(
                  insuranceDetail?.otherDocumentsFile,
                );
                if (fileKeys.length === 0) return;
                setCheckedFileKeys((prev) => {
                  if (checked) {
                    return [...new Set([...prev, ...fileKeys])];
                  }
                  return prev.filter((k) => !fileKeys.includes(k));
                });
              }}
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
                      e.preventDefault(); // 엔터 기본 동작 방지 (중요)
                      putFaxNumberMutation(faxNumberChange);

                      // 커서 제거 (포커스 해제)
                      (e.target as HTMLInputElement).blur();
                    }
                  }}
                  onBlur={() => putFaxNumberMutation(faxNumberChange)}
                />
                <button className="btn btn-default p-0 ms-8px">
                  <img
                    className="m-0"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_edit_phone.png'
                    }
                    alt="edit icon"
                    onClick={() => putFaxNumberMutation(faxNumberChange)}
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
                    const allTabs: (keyof InsuranceDeviceDetailRes)[] = [
                      'hearingTestFile',
                      'fittingReportFile',
                      'paymentReceiptFile',
                      'taxInvoiceFile',
                      'suitableManagementClaimFile',
                      'suitableManagementClaimSecondFile',
                      'suitableManagementClaimThirdFile',
                      'suitableManagementClaimFourthFile',
                      'authorizationFile',
                      'identificationFile',
                      'otherDocumentsFile',
                    ];

                    const allFileKeys = allTabs.flatMap((tab) => {
                      const v = insuranceDetail?.[tab];
                      if (Array.isArray(v)) {
                        return v
                          .map((f) => (f as FileInfo).fileKey)
                          .filter((key): key is string => !!key);
                      }
                      const fk = (v as FileInfo | undefined)?.fileKey;
                      return fk ? [fk] : [];
                    });

                    setCheckedFileKeys(allFileKeys);
                  }}
                >
                  전체선택
                </button>

                <button
                  className="btn btn-primary color-3 btn_md ms-5px"
                  onClick={() => handleSendFax()}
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
