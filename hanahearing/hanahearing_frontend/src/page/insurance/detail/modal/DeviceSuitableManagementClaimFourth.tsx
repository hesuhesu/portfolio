import Modal from 'react-bootstrap/Modal';
import React, { useEffect, useRef, useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { DeviceSuitableManagementClaimInfo } from '../interface';
import { useModal } from '../../../../common/hooks/useModal';
import SignatureInner from '../../../../common/component/modal/common/SignatureInner';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { usePostSignature } from '../../../../common/hooks/useSignature';
import { usePutDeviceSuitableManagementClaim } from '../hooks/usePutDeviceSuitableManagementClaim';
import { usePostInsuranceAccessorySign } from '../hooks/usePostInsuranceAccessorysign';
import {
  DeviceSuitableManagementClaimReq,
  InsuranceDeviceFileType,
} from '../../../../api/insurance/device';
import { InsuranceAccessoryFileType } from '../../../../api/insurance/accessory';
import { usePostInsuranceDeviceSign } from '../hooks/usePostInsuranceDeviceSign';
import { useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getSignatureBackgroundImage } from '../utils/signatureUtils';

interface Props {
  show: boolean;
  handleClose: () => void;
  initialData?: DeviceSuitableManagementClaimInfo;
}

export const DeviceSuitableManagementClaimFourth = (props: Props) => {
  const { show, handleClose, initialData } = props;
  const [localDelegate, setLocalDelegate] = useState<string>(
    initialData?.delegate ?? 'D',
  );
  const { mutate: updateDeviceSuitableManagementClaim, isPending } =
    usePutDeviceSuitableManagementClaim();
  const { handleModal, resetModal } = useModal();
  const { mutate: postInsuranceDeviceSignMutate } =
    usePostInsuranceDeviceSign();
  const { mutate: postSignature } = usePostSignature();
  const queryClient = useQueryClient();
  const { id } = useParams<{ id: string }>();
  const formInitializedRef = useRef(false);

  const { register, handleSubmit, reset, watch, setValue, getValues } =
    useForm<DeviceSuitableManagementClaimReq>({
      defaultValues: {
        recipient: {
          name: '',
          jumin: '',
          phoneNumber: '',
        },
        hearingAidDevice: {
          model: '',
          serialNumber: '',
          side: '',
          manufacturer: '',
          businessNumber: '',
          purchaseDate: '',
        },
        managementProvider: {
          name: '',
          businessNumber: '',
          representative: '',
          address: '',
          phoneNumber: '',
        },
        degree: 4,
        managementChange: {
          change: '',
          option: '',
        },
        managementDates: {
          date1: '',
          date2: '',
          date3: '',
          date4: '',
        },
        managementServices: {
          serviceText1: '',
          serviceText2: '',
          serviceText3: '',
          serviceText4: '',
          serviceOX1: '',
          serviceOX2: '',
          serviceOX3: '',
          serviceOX4: '',
          serviceName1: '',
          serviceName2: '',
          serviceName3: '',
          serviceName4: '',
          totalServiceName: '',
        },
        servicePrice: '',
        selfPaymentAmount: '',
        claimAmount: '',
        bankAccount: {
          accountOption: '',
          bankName: '',
          accountNumber: '',
          accountHolderName: '',
          holderJuminOrBusinessNumber: '',
        },
        claimant: {
          name: '',
          jumin: '',
          relation: '',
          phoneNumber: '',
          representative: '',
        },
        documentYear: '',
        documentMonth: '',
        documentDay: '',
        signerName: '',
      },
    });

  // 모달이 닫힐 때 초기화 플래그 리셋
  useEffect(() => {
    if (!show) {
      formInitializedRef.current = false;
    }
  }, [show]);

  // 초기 데이터 설정 - 모달 오픈 시 최초 1회만 실행
  // 서명 저장 후 데이터 재조회 시에는 폼 리셋 방지 (서명 이미지는 initialData 직접 참조로 자동 갱신)
  useEffect(() => {
    if (!show || formInitializedRef.current) return;

    if (initialData) {
      formInitializedRef.current = true;
      setLocalDelegate(initialData?.delegate ?? 'D');
      reset({
        recipient: {
          name: initialData?.form1Name || '',
          jumin: initialData?.form1Jumin || '',
          phoneNumber: initialData?.form1Phone || '',
        },
        hearingAidDevice: {
          model: initialData?.form2Model || '',
          serialNumber: initialData?.form2Jejo || '',
          side: initialData?.form2RL || '',
          manufacturer: initialData?.form2Comp || '',
          businessNumber: initialData?.form2CorpNo || '',
          purchaseDate: initialData?.form2BuyDt || '',
        },
        managementProvider: {
          name: initialData?.form3Name || '',
          businessNumber: initialData?.form3CorpNo || '',
          representative: initialData?.form3Ceo || '',
          address: initialData?.form3Addr || '',
          phoneNumber: initialData?.form3Phone || '',
        },
        degree: initialData?.form4Chasu || 4,
        managementChange: {
          change: initialData?.form5Change || '',
          option: initialData?.form5Option || '',
        },
        managementDates: {
          date1: initialData?.form6Dt1 || '',
          date2: initialData?.form6Dt2 || '',
          date3: initialData?.form6Dt3 || '',
          date4: initialData?.form6Dt4 || '',
        },
        managementServices: {
          serviceText1: initialData?.form7Text1 || '',
          serviceText2: initialData?.form7Text2 || '',
          serviceText3: initialData?.form7Text3 || '',
          serviceText4: initialData?.form7Text4 || '',
          serviceOX1: initialData?.form7OX1 || '',
          serviceOX2: initialData?.form7OX2 || '',
          serviceOX3: initialData?.form7OX3 || '',
          serviceOX4: initialData?.form7OX4 || '',
          serviceName1: initialData?.form7Name1 || '',
          serviceName2: initialData?.form7Name2 || '',
          serviceName3: initialData?.form7Name3 || '',
          serviceName4: initialData?.form7Name4 || '',
          totalServiceName: initialData?.form7Name || '',
        },
        servicePrice: initialData?.form8Price || '',
        selfPaymentAmount: initialData?.form9MySpend || '',
        claimAmount: initialData?.form10Charge || '',
        bankAccount: {
          accountOption: initialData?.form11Option || '',
          bankName: initialData?.form11Bank || '',
          accountNumber: initialData?.form11Account || '',
          accountHolderName: initialData?.form11AccountName || '',
          holderJuminOrBusinessNumber: initialData?.form11JuminCorpNo || '',
        },
        claimant: {
          name: initialData?.form12Name || '',
          jumin: initialData?.form12Jumin || '',
          relation: initialData?.form12Relation || '',
          phoneNumber: initialData?.form12Phone || '',
          representative: initialData?.form12Ceo || '',
        },
        documentYear: initialData?.dateyyyy || '',
        documentMonth: initialData?.datemm || '',
        documentDay: initialData?.datedd || '',
        signerName: initialData?.signName || '',
      });
    } else {
      formInitializedRef.current = true;
      reset({
        recipient: {
          name: '',
          jumin: '',
          phoneNumber: '',
        },
        hearingAidDevice: {
          model: '',
          serialNumber: '',
          side: '',
          manufacturer: '',
          businessNumber: '',
          purchaseDate: '',
        },
        managementProvider: {
          name: '',
          businessNumber: '',
          representative: '',
          address: '',
          phoneNumber: '',
        },
        degree: 4,
        managementChange: {
          change: '',
          option: '',
        },
        managementDates: {
          date1: '',
          date2: '',
          date3: '',
          date4: '',
        },
        managementServices: {
          serviceText1: '',
          serviceText2: '',
          serviceText3: '',
          serviceText4: '',
          serviceOX1: '',
          serviceOX2: '',
          serviceOX3: '',
          serviceOX4: '',
          serviceName1: '',
          serviceName2: '',
          serviceName3: '',
          serviceName4: '',
          totalServiceName: '',
        },
        servicePrice: '',
        selfPaymentAmount: '',
        claimAmount: '',
        bankAccount: {
          accountOption: '',
          bankName: '',
          accountNumber: '',
          accountHolderName: '',
          holderJuminOrBusinessNumber: '',
        },
        claimant: {
          name: '',
          jumin: '',
          relation: '',
          phoneNumber: '',
          representative: '',
        },
        documentYear: '',
        documentMonth: '',
        documentDay: '',
        signerName: '',
      });
    }
  }, [initialData, show, reset]);

  const handleSignatureModal = (fileType: string) => {
    postSignature({
      callback: (signatureBase64, signatureBlob) => {
        console.log('signatureBlob', signatureBlob);
        console.log('signatureBase64', signatureBase64);
        const file = new File([signatureBlob], 'signature.png', {
          type: 'image/png',
        });
        console.log('hand');
        postInsuranceDeviceSignMutate(
          {
            fileType: fileType as InsuranceDeviceFileType,
            sign: file,
          },
          {
            onSuccess: (res) => {
              queryClient.invalidateQueries({
                queryKey: ['getInsuranceDeviceDetail', id],
              });
            },
          },
        );
      },
    });

    // handleModal({
    //   isOpen: true,
    //   title: '서명하기',
    //   className: 'modal_bill',
    //   contents: (
    //     <SignatureInner
    //       callback={(signatureBase64, signatureBlob) => {
    //         console.log('signatureBlob', signatureBlob);
    //         console.log('signatureBase64', signatureBase64);
    //         const file = new File([signatureBlob], 'signature.png', {
    //           type: 'image/png',
    //         });
    //         console.log('hand');
    //         // resetModal(3);
    //         postInsuranceAccessorySignMutate(
    //           {
    //             fileType: fileType as InsuranceAccessoryFileType,
    //             sign: file,
    //           },
    //           // {
    //           //   onSuccess: (res) => {
    //           //     if (res?.data?.code === '0000') {
    //           //       resetModal(3);
    //           //       return;
    //           //     }
    //           //   },
    //           // },
    //         );
    //       }}
    //       depth={3}
    //     />
    //   ),
    //   type: '',
    //   depth: 2,
    //   modalSize: 'md',
    // });
  };

  // 폼 제출 핸들러
  const onSubmit: SubmitHandler<DeviceSuitableManagementClaimReq> = (data) => {
    updateDeviceSuitableManagementClaim(
      {
        ...data,
        degree: 4,
        delegate: localDelegate,
      },
      {
        onSuccess: () => {
          handleClose();
        },
      },
    );
  };

  return (
    <Modal
      className="my_modal"
      // @ts-ignore
      size="lg"
      show={show}
      onHide={handleClose}
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>적합관리 급여 청구서 정보 수정하기</Modal.Title>
      </Modal.Header>
      <form onSubmit={(e) => e.preventDefault()}>
        <Modal.Body>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '150px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '30.785%' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '30.785%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={2}>1. 급여를 받을 사람</th>
                  <th>성명</th>
                  <td>
                    <input
                      type="text"
                      className="form-control "
                      {...register('recipient.name')}
                    />
                  </td>
                  <th>주민번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('recipient.jumin')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>휴대전화</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('recipient.phoneNumber')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_scroll">
            <table className="table  my_table table_detail">
              <colgroup>
                <col style={{ width: '150px' }} />
                <col style={{ width: '150px' }} />
                <col />
                <col style={{ width: '150px' }} />
                <col />
                <col style={{ width: '150px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={2}>2. 보청기</th>
                  <th>모델명</th>
                  <td>
                    <input
                      type="text"
                      className="form-control "
                      {...register('hearingAidDevice.model')}
                    />
                  </td>
                  <th>제품제조번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('hearingAidDevice.serialNumber')}
                    />
                  </td>
                  <th>착용</th>
                  <td>
                    <div className="sms_check_wrap flex-center-start">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="side1"
                          checked={watch('hearingAidDevice.side') === 'R'}
                          onChange={() =>
                            setValue('hearingAidDevice.side', 'R')
                          }
                        />
                        <label className="form-check-label" htmlFor="side1">
                          우
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="side2"
                          checked={watch('hearingAidDevice.side') === 'L'}
                          onChange={() =>
                            setValue('hearingAidDevice.side', 'L')
                          }
                        />
                        <label className="form-check-label" htmlFor="side2">
                          좌
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>구입처</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('hearingAidDevice.manufacturer')}
                    />
                  </td>
                  <th>사업자번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('hearingAidDevice.businessNumber')}
                    />
                  </td>
                  <th>구입일</th>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      className="form-control"
                      value={watch('hearingAidDevice.purchaseDate')}
                      onChange={(date) =>
                        setValue('hearingAidDevice.purchaseDate', date)
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>
                    3. 적합관리
                    <br />
                    제공업소
                  </th>
                  <th>명칭</th>
                  <td>
                    <input
                      type="text"
                      className="form-control "
                      {...register('managementProvider.name')}
                    />
                  </td>
                  <th>사업자번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementProvider.businessNumber')}
                    />
                  </td>
                  <th>대표자</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementProvider.representative')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>주소</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementProvider.address')}
                    />
                  </td>
                  <th>전화번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementProvider.phoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th colSpan={2}>4. 적합관리차수</th>
                  <td colSpan={5}>
                    <div className="sms_check_wrap flex-center-start">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementOrder1"
                          checked={watch('degree') === 1}
                          onChange={() => setValue('degree', 1)}
                        />
                        <label className="form-check-label" htmlFor="optional3">
                          1차
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementOrder2"
                          checked={watch('degree') === 2}
                          onChange={() => setValue('degree', 2)}
                        />
                        <label className="form-check-label" htmlFor="optional4">
                          2차
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementOrder3"
                          checked={watch('degree') === 3}
                          onChange={() => setValue('degree', 3)}
                        />
                        <label className="form-check-label" htmlFor="optional5">
                          3차
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementOrder4"
                          checked={watch('degree') === 4}
                          onChange={() => setValue('degree', 4)}
                        />
                        <label className="form-check-label" htmlFor="optional6">
                          4차
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th colSpan={2}>5.적합관리 업소변경</th>
                  <td>
                    <div className="sms_check_wrap flex-center-start">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementChange1"
                          checked={watch('managementChange.change') === '1'}
                          onChange={() =>
                            setValue('managementChange.change', '1')
                          }
                        />
                        <label className="form-check-label" htmlFor="optional7">
                          변경
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementChange2"
                          checked={watch('managementChange.change') === '0'}
                          onChange={() =>
                            setValue('managementChange.change', '0')
                          }
                        />
                        <label className="form-check-label" htmlFor="optional8">
                          변경 안함
                        </label>
                      </div>
                    </div>
                  </td>
                  <th>변경사유</th>
                  <td colSpan={3}>
                    <div className="sms_check_wrap flex-center-start">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementChange3"
                          checked={watch('managementChange.option') === '1'}
                          onChange={() =>
                            setValue('managementChange.option', '1')
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor="managementChange3"
                        >
                          휴폐업 등
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementChange4"
                          checked={watch('managementChange.option') === '2'}
                          onChange={() =>
                            setValue('managementChange.option', '2')
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor="managementChange4"
                        >
                          수급자 이사
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="managementChange5"
                          checked={watch('managementChange.option') === '3'}
                          onChange={() =>
                            setValue('managementChange.option', '3')
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor="managementChange5"
                        >
                          서비스 불만족
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_scroll ">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '20%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '20%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>6. 적합관리일자</th>
                  <th>7. 적합관리 서비스내용</th>
                  <th>제공여부(O,X)</th>
                  <th>적합관리 제공자 성명</th>
                  <th>급여받은 사람</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      className="form-control"
                      value={watch('managementDates.date1')}
                      onChange={(date) =>
                        setValue('managementDates.date1', date)
                      }
                    />
                  </td>
                  <td>1. 보청기 사용 및 관리에 관한 상담</td>
                  <td>
                    <div className="sms_check_wrap flex-center-center">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceO1"
                          checked={
                            watch('managementServices.serviceOX1') === '1'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX1',
                              watch('managementServices.serviceOX1') === '1'
                                ? ''
                                : '1',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceO1">
                          O
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceX1"
                          checked={
                            watch('managementServices.serviceOX1') === '0'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX1',
                              watch('managementServices.serviceOX1') === '0'
                                ? ''
                                : '0',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceX1">
                          X
                        </label>
                      </div>
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementServices.serviceName1')}
                    />
                  </td>
                  <td rowSpan={4}>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control"
                        {...register('managementServices.totalServiceName')}
                      />
                      <p
                        className="single signature"
                        style={{
                          backgroundImage: initialData?.signFileKey1
                            ? `url(${process.env.REACT_APP_FILE_SERVER_URL}/insurance_device/${initialData.signFileKey1})`
                            : 'none',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center',
                          backgroundSize: 'contain',
                          width: '30px',
                        }}
                      >
                        (인)
                      </p>
                      <button
                        type="button"
                        className="btn btn-primary w-60px btn_xs"
                        onClick={() =>
                          handleSignatureModal(
                            'SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN',
                          )
                        }
                      >
                        서명
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      className="form-control"
                      value={watch('managementDates.date2')}
                      onChange={(date) =>
                        setValue('managementDates.date2', date)
                      }
                    />
                  </td>
                  <td>2. 청각평가</td>
                  <td>
                    <div className="sms_check_wrap flex-center-center">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceO2"
                          checked={
                            watch('managementServices.serviceOX2') === '1'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX2',
                              watch('managementServices.serviceOX2') === '1'
                                ? ''
                                : '1',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceO2">
                          O
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceX2"
                          checked={
                            watch('managementServices.serviceOX2') === '0'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX2',
                              watch('managementServices.serviceOX2') === '0'
                                ? ''
                                : '0',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceX2">
                          X
                        </label>
                      </div>
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementServices.serviceName2')}
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      className="form-control"
                      value={watch('managementDates.date3')}
                      onChange={(date) =>
                        setValue('managementDates.date3', date)
                      }
                    />
                  </td>
                  <td>3. 보청기 조절</td>
                  <td>
                    <div className="sms_check_wrap flex-center-center">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceO3"
                          checked={
                            watch('managementServices.serviceOX3') === '1'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX3',
                              watch('managementServices.serviceOX3') === '1'
                                ? ''
                                : '1',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceO3">
                          O
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceX3"
                          checked={
                            watch('managementServices.serviceOX3') === '0'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX3',
                              watch('managementServices.serviceOX3') === '0'
                                ? ''
                                : '0',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceX3">
                          X
                        </label>
                      </div>
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementServices.serviceName3')}
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      className="form-control"
                      value={watch('managementDates.date4')}
                      onChange={(date) =>
                        setValue('managementDates.date4', date)
                      }
                    />
                  </td>
                  <td>4. 청능훈련 (선택)</td>
                  <td>
                    <div className="sms_check_wrap flex-center-center">
                      <div className="form-check" style={{ paddingLeft: '0' }}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceO4"
                          checked={
                            watch('managementServices.serviceOX4') === '1'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX4',
                              watch('managementServices.serviceOX4') === '1'
                                ? ''
                                : '1',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceO4">
                          O
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="serviceX4"
                          checked={
                            watch('managementServices.serviceOX4') === '0'
                          }
                          onChange={() =>
                            setValue(
                              'managementServices.serviceOX4',
                              watch('managementServices.serviceOX4') === '0'
                                ? ''
                                : '0',
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor="serviceX4">
                          X
                        </label>
                      </div>
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('managementServices.serviceName4')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_scroll">
            <table className="table  my_table table_detail">
              <colgroup>
                <col style={{ width: '150px' }} />
                <col />
                <col style={{ width: '150px' }} />
                <col />
                <col style={{ width: '150px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>8. 서비스 금액</th>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('servicePrice')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <th>9. 본인부담액</th>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('selfPaymentAmount')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <th>10. 청구금액</th>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('claimAmount')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_scroll mb-20px">
            <table className="table  my_table table_detail">
              <colgroup>
                <col style={{ width: '150px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '30.785%' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '30.785%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={3}>11. 수령계좌</th>
                  <th>계좌종류</th>
                  <td colSpan={3}>
                    <select
                      className="form-select w-340px"
                      {...register('bankAccount.accountOption')}
                      // defaultValue={
                      //   initialData?.form11Option === '1'
                      //     ? '1'
                      //     : initialData?.form11Option === '2'
                      //       ? '2'
                      //       : initialData?.form11Option === '3'
                      //         ? '3'
                      //         : ''
                      // }
                    >
                      <option value="1">가입자 또는 피부양자 계좌</option>
                      <option value="2">보조기기 판매업자 계좌</option>
                      <option value="3">
                        급여를 받을 사람 본인의 요양비등 수급계좌(압류방지 계좌)
                      </option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>금융기관명</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('bankAccount.bankName')}
                    />
                  </td>
                  <th>계좌번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('bankAccount.accountNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>예금주</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('bankAccount.accountHolderName')}
                    />
                  </td>
                  <th>
                    주민번호 또는
                    <br />
                    사업자번호
                  </th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('bankAccount.holderJuminOrBusinessNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th colSpan={2}>계약일</th>
                  <td colSpan={3}>
                    <SingleDatepicker
                      format={'date'}
                      value={
                        initialData?.dateyyyy &&
                        initialData?.datemm &&
                        initialData?.datedd
                          ? `${initialData.dateyyyy.padStart(4, '0')}-${initialData.datemm.padStart(2, '0')}-${initialData.datedd.padStart(2, '0')}`
                          : ''
                      }
                      onChange={(date) => {
                        if (date) {
                          const d = new Date(date);
                          const year = d.getFullYear().toString();
                          const month = (d.getMonth() + 1)
                            .toString()
                            .padStart(2, '0');
                          const day = d.getDate().toString().padStart(2, '0');

                          setValue('documentYear', year);
                          setValue('documentMonth', month);
                          setValue('documentDay', day);
                        } else {
                          setValue('documentYear', '');
                          setValue('documentMonth', '');
                          setValue('documentDay', '');
                        }
                      }}
                      className="form-control "
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>12. 청구인</th>
                  <th>
                    이름
                    <br />
                    (가맹점주 이름)
                  </th>
                  <td>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control"
                        {...register('claimant.name')}
                        // disabled
                      />
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          marginLeft: '8px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={localDelegate === 'M'}
                          onChange={(e) =>
                            setLocalDelegate(e.target.checked ? 'M' : 'D')
                          }
                        />
                        <span>본인</span>
                      </label>
                      <p
                        className="single signature"
                        style={{
                          backgroundImage: getSignatureBackgroundImage(
                            localDelegate,
                            initialData,
                            initialData?.delegate,
                          ),
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center',
                          backgroundSize: 'contain',
                          width: '30px',
                        }}
                      >
                        (인)
                      </p>
                      {localDelegate === 'M' && (
                        <button
                          type="button"
                          className="btn btn-primary w-60px btn_xs"
                          onClick={() =>
                            handleSignatureModal(
                              'SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH',
                            )
                          }
                        >
                          서명
                        </button>
                      )}
                    </div>
                  </td>
                  <th>주민번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.jumin')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    급여를 받을
                    <br />
                    사람과의 관계명
                  </th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.relation')}
                    />
                  </td>
                  <th>전화번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.phoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th colSpan={2}>(변경후)적합관리 제공 업소 대표자</th>
                  <td colSpan={3}>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control w-340px"
                        {...register('claimant.representative')}
                      />
                      <p
                        className="single signature"
                        style={{
                          backgroundImage:
                            initialData?.signFileKey3 === 'ceo_stamp'
                              ? `url(${process.env.REACT_APP_FILE_SERVER_URL}/insurance_device/ceo_stamp)`
                              : `url(${process.env.REACT_APP_FILE_SERVER_URL}/user/${initialData?.signFileKey3})`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center',
                          backgroundSize: 'contain',
                          width: '30px',
                        }}
                      >
                        (인)
                      </p>
                      {/* <button
                        type="button"
                        className="btn btn-primary w-60px btn_xs"
                        onClick={() =>
                          handleSignatureModal('PAYMENT_CLAIM_RECIPIENT_SIGN')
                        }
                      >
                        서명
                      </button> */}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            type="submit"
            className="btn btn-primary color-3 btn_sm w-60px"
            disabled={isPending}
            onClick={() => handleSubmit(onSubmit)()}
          >
            {isPending ? '저장중...' : '저장'}
          </button>
          <button
            type="button"
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={handleClose}
          >
            취소
          </button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};
