import Modal from 'react-bootstrap/Modal';
import React, { useEffect, useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import {
  InsuranceAccessoryFileType,
  PaymentClaimReq,
} from '../../../../api/insurance/accessory';
import { PaymentClaimInfo } from '../interface';
import { usePutPaymentClaim } from '../hooks/usePutPaymentClaim';
import { useModal } from '../../../../common/hooks/useModal';
import SignatureInner from '../../../../common/component/modal/common/SignatureInner';
import { usePostInsuranceAccessorySign } from '../hooks/usePostInsuranceAccessorysign';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { usePostSignature } from '../../../../common/hooks/useSignature';

interface Props {
  show: boolean;
  handleClose: () => void;
  initialData?: PaymentClaimInfo;
}

export const PaymentClaim = (props: Props) => {
  const { show, handleClose, initialData } = props;
  const { mutate: updatePaymentClaim, isPending } = usePutPaymentClaim();
  const { handleModal, resetModal } = useModal();
  const { mutate: postInsuranceAccessorySignMutate } =
    usePostInsuranceAccessorySign();
  const { mutate: postSignature } = usePostSignature();

  const { register, handleSubmit, reset, watch, setValue, getValues } =
    useForm<PaymentClaimReq>({
      defaultValues: {
        recipient: {
          name: '',
          jumin: '',
          homePhoneNumber: '',
          mobilePhoneNumber: '',
          disabilityName: '',
          disabilityDegree: '',
        },
        assistiveDevice: {
          name: '',
          purchaseDate: '',
          modelName: '',
          manufacturer: '',
          manufactureDate: '',
          productSerialNo: '',
          standardCode: '',
        },
        claimant: {
          family: {
            name: '',
            jumin: '',
            relation: '',
            homePhoneNumber: '',
            mobilePhoneNumber: '',
          },
          seller: {
            companyName: '',
            companyNumber: '',
            representativeName: '',
            telephoneNumber: '',
            address: '',
          },
        },
        purchaseInfo: {
          companyName: '',
          representative: '',
          businessNo: '',
          phoneNumber: '',
          address: '',
        },
        standardAmount1: '',
        notifiedAmount1: '',
        actualPurchaseAmount1: '',
        selfPaymentAmount1: '',
        claimAmount1: '',
        standardAmount2: '',
        notifiedAmount2: '',
        actualPurchaseAmount2: '',
        selfPaymentAmount2: '',
        claimAmount2: '',
        standardAmount3: '',
        notifiedAmount3: '',
        actualPurchaseAmount3: '',
        selfPaymentAmount3: '',
        claimAmount3: '',
        standardAmount4: '',
        notifiedAmount4: '',
        actualPurchaseAmount4: '',
        selfPaymentAmount4: '',
        claimAmount4: '',
        bankAccount: {
          accountType: null,
          bankName: '',
          accountNo: '',
          accountHolder: '',
          juminOrBusinessNo: '',
        },
        form11Name: '',
        form11Jumin: '',
        form11Relation: '',
        form11Phone: '',
        contractYear: '',
        contractMonth: '',
        contractDay: '',
      },
    });

  // 초기 데이터 설정
  useEffect(() => {
    if (initialData) {
      reset({
        recipient: {
          name: initialData?.form1Name || '',
          jumin: initialData?.form1Jumin || '',
          homePhoneNumber: initialData?.form1Tel || '',
          mobilePhoneNumber: initialData?.form1Phone || '',
          disabilityName: initialData?.form1Disable || '',
          disabilityDegree: initialData?.form1DisableDegree || '',
        },
        assistiveDevice: {
          name: initialData?.form2Name || '',
          purchaseDate: initialData?.form2BuyDt || '',
          modelName: initialData?.form2Model || '',
          manufacturer: initialData?.form2Company || '',
          manufactureDate: initialData?.form2MadeDt || '',
          productSerialNo: initialData?.form2Serial || '',
          standardCode: initialData?.form2Code || '',
        },
        claimant: {
          family: {
            name: initialData?.form3Name || '',
            jumin: initialData?.form3Jumin || '',
            relation: initialData?.form3Relation || '',
            homePhoneNumber: initialData?.form3Tel || '',
            mobilePhoneNumber: initialData?.form3Phone || '',
          },
          seller: {
            companyName: initialData?.form3CompanyName || '',
            companyNumber: initialData?.form3CompanyNumber || '',
            representativeName: initialData?.form3Representative || '',
            telephoneNumber: initialData?.form3CompanyTel || '',
            mobilePhoneNumber: initialData?.form3CompanyPhone || '',
            address: initialData?.form4Address || '',
          },
        },
        purchaseInfo: {
          companyName: initialData?.form4Name || '',
          representative: initialData?.form4Representative || '',
          businessNo: initialData?.form4Number || '',
          phoneNumber: initialData?.form4Tel || '',
          address: initialData?.form4Address || '',
        },
        standardAmount1: initialData?.form5Standard1 || '',
        notifiedAmount1: initialData?.form6Notice1 || '',
        actualPurchaseAmount1: initialData?.form7Amount1 || '',
        selfPaymentAmount1: initialData?.form8Amount1 || '',
        claimAmount1: initialData?.form9Amount1 || '',
        standardAmount2: initialData?.form5Standard2 || '',
        notifiedAmount2: initialData?.form6Notice2 || '',
        actualPurchaseAmount2: initialData?.form7Amount2 || '',
        selfPaymentAmount2: initialData?.form8Amount2 || '',
        claimAmount2: initialData?.form9Amount2 || '',
        standardAmount3: initialData?.form5Standard3 || '',
        notifiedAmount3: initialData?.form6Notice3 || '',
        actualPurchaseAmount3: initialData?.form7Amount3 || '',
        selfPaymentAmount3: initialData?.form8Amount3 || '',
        claimAmount3: initialData?.form9Amount3 || '',
        standardAmount4: initialData?.form5Standard4 || '',
        notifiedAmount4: initialData?.form6Notice4 || '',
        actualPurchaseAmount4: initialData?.form7Amount4 || '',
        selfPaymentAmount4: initialData?.form8Amount4 || '',
        claimAmount4: initialData?.form9Amount4 || '',
        bankAccount: {
          accountType:
            (initialData?.form10AccountType as
              | 'SUBSCRIBER'
              | 'SELLER'
              | 'BENEFICIARY') || null,
          bankName: initialData?.form10Bank || '',
          accountNo: initialData?.form10Account || '',
          accountHolder: initialData?.form10Owner || '',
          juminOrBusinessNo: initialData?.form10Number || '',
        },
        form11Name: initialData?.form11Name || '',
        form11Jumin: initialData?.form11Jumin || '',
        form11Relation: initialData?.form11Relation || '',
        form11Phone: initialData?.form11Phone || '',

        contractYear: initialData?.writtenYear || '',
        contractMonth: initialData?.writtenMonth || '',
        contractDay: initialData?.writtenDay || '',
      });
    } else {
      // 모달이 열릴 때 기본값으로 리셋
      reset({
        recipient: {
          name: '',
          jumin: '',
          homePhoneNumber: '',
          mobilePhoneNumber: '',
          disabilityName: '',
          disabilityDegree: '',
        },
        assistiveDevice: {
          name: '',
          purchaseDate: '',
          modelName: '',
          manufacturer: '',
          manufactureDate: '',
          productSerialNo: '',
          standardCode: '',
        },
        claimant: {
          family: {
            name: '',
            jumin: '',
            relation: '',
            homePhoneNumber: '',
            mobilePhoneNumber: '',
          },
          seller: {
            companyName: '',
            companyNumber: '',
            representativeName: '',
            telephoneNumber: '',
            address: '',
          },
        },
        purchaseInfo: {
          companyName: '',
          representative: '',
          businessNo: '',
          phoneNumber: '',
          address: '',
        },
        standardAmount1: '',
        notifiedAmount1: '',
        actualPurchaseAmount1: '',
        selfPaymentAmount1: '',
        claimAmount1: '',
        standardAmount2: '',
        notifiedAmount2: '',
        actualPurchaseAmount2: '',
        selfPaymentAmount2: '',
        claimAmount2: '',
        standardAmount3: '',
        notifiedAmount3: '',
        actualPurchaseAmount3: '',
        selfPaymentAmount3: '',
        claimAmount3: '',
        standardAmount4: '',
        notifiedAmount4: '',
        actualPurchaseAmount4: '',
        selfPaymentAmount4: '',
        claimAmount4: '',
        bankAccount: {
          accountType: null,
          bankName: '',
          accountNo: '',
          accountHolder: '',
          juminOrBusinessNo: '',
        },
        form11Name: '',
        form11Jumin: '',
        form11Relation: '',
        form11Phone: '',

        contractYear: '',
        contractMonth: '',
        contractDay: '',
      });
    }
  }, [initialData, reset]);

  const handleSignatureModal = (fileType: string) => {
    postSignature({
      callback: (signatureBase64, signatureBlob) => {
        console.log('signatureBlob', signatureBlob);
        console.log('signatureBase64', signatureBase64);
        const file = new File([signatureBlob], 'signature.png', {
          type: 'image/png',
        });
        console.log('hand');
        postInsuranceAccessorySignMutate({
          fileType: fileType as InsuranceAccessoryFileType,
          sign: file,
        });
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
  const onSubmit: SubmitHandler<PaymentClaimReq> = (data) => {
    updatePaymentClaim(
      {
        ...data,
        claimant: {
          ...data.claimant,
          seller: {
            ...data.claimant.seller,
            representative: data.claimant.seller.representativeName,
            businessNo: data.claimant.seller.companyNumber,
            phoneNumber: data.claimant.seller.telephoneNumber,
            mobilePhoneNumber: data.claimant.seller.mobilePhoneNumber,
          },
        },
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
        <Modal.Title>지급청구서 정보 수정하기</Modal.Title>
      </Modal.Header>
      <form onSubmit={(e) => e.preventDefault()}>
        <Modal.Body>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '150px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '385px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '385px' }} />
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
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('recipient.mobilePhoneNumber')}
                    />
                  </td>
                  <th>장애정도</th>
                  <td>
                    <select
                      className="form-select"
                      {...register('recipient.disabilityDegree')}
                    >
                      <option value="0">장애 없음</option>
                      <option value="1">심하지 않은 장애</option>
                      <option value="2">심한 장애</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th rowSpan={4}>2. 보조기기</th>
                  <th>명칭</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('assistiveDevice.name')}
                    />
                  </td>
                  <th>구입일</th>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      value={watch('assistiveDevice.purchaseDate')}
                      onChange={(date) =>
                        setValue('assistiveDevice.purchaseDate', date)
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <th>모델명</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('assistiveDevice.modelName')}
                    />
                  </td>
                  <th>제조(수입)업소명</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('assistiveDevice.manufacturer')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>제조일</th>
                  <td colSpan={3}>
                    <SingleDatepicker
                      format={'date'}
                      value={watch('assistiveDevice.manufactureDate')}
                      onChange={(date) =>
                        setValue('assistiveDevice.manufactureDate', date)
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <th>제품제조번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('assistiveDevice.productSerialNo')}
                    />
                  </td>
                  <th>표준코드</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('assistiveDevice.standardCode')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_scroll">
            <table className="table my_table table_detail">
              <colgroup>
                <col style={{ width: '150px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col />
                <col style={{ width: '100px' }} />
                <col />
                <col style={{ width: '100px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={5}>3. 급여를 받을 사람 외 청구인</th>
                  <th rowSpan={2}>가족</th>
                  <th>성명</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.family.name')}
                    />
                  </td>
                  <th>주민번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.family.jumin')}
                    />
                  </td>
                  <th>관계</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.family.relation')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>연락처</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.family.homePhoneNumber')}
                    />
                  </td>
                  <th>휴대전화</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.family.mobilePhoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>판매업자</th>
                  <th>상호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.seller.companyName')}
                    />
                  </td>
                  <th>사업자번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.seller.companyNumber')}
                    />
                  </td>
                  <th>대표자</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.seller.representativeName')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>연락처</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.seller.telephoneNumber')}
                    />
                  </td>
                  <th>휴대전화</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('claimant.seller.mobilePhoneNumber')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_scroll">
            <table className="table my_table table_detail">
              <colgroup>
                <col style={{ width: '150px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '385px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '385px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={3}>4. 구입처</th>
                  <th>상호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('purchaseInfo.companyName')}
                    />
                  </td>
                  <th>대표자</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('purchaseInfo.representative')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>사업자번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('purchaseInfo.businessNo')}
                    />
                  </td>
                  <th>전화번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('purchaseInfo.phoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>주소</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('purchaseInfo.address')}
                    />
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
                  <th>5. 기준액</th>
                  <th>6. 고시금액</th>
                  <th>7. 실구입금액</th>
                  <th>8. 본인부담액</th>
                  <th>9. 청구금액</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('standardAmount1')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('notifiedAmount1')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('actualPurchaseAmount1')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('selfPaymentAmount1')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('claimAmount1')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('standardAmount2')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('notifiedAmount2')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('actualPurchaseAmount2')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('selfPaymentAmount2')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('claimAmount2')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('standardAmount3')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('notifiedAmount3')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('actualPurchaseAmount3')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('selfPaymentAmount3')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('claimAmount3')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('standardAmount4')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('notifiedAmount4')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('actualPurchaseAmount4')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('selfPaymentAmount4')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('claimAmount4')}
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
                <col style={{ width: '385px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '385px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={3}>10. 수령계좌</th>
                  <th>계좌종류</th>
                  <td colSpan={3}>
                    <select
                      className="form-select w-351px"
                      {...register('bankAccount.accountType')}
                    >
                      <option value="SUBSCRIBER">
                        가입자 또는 피부양자 계좌
                      </option>
                      <option value="SELLER">보조기기 판매업자 계좌</option>
                      <option value="BENEFICIARY">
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
                      {...register('bankAccount.accountNo')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>예금주</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('bankAccount.accountHolder')}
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
                      {...register('bankAccount.juminOrBusinessNo')}
                    />
                  </td>
                </tr>
                <tr>
                  <th colSpan={2}>계약일</th>
                  <td colSpan={3}>
                    <SingleDatepicker
                      format={'date'}
                      value={initialData?.form11Date}
                      onChange={(date) => {
                        if (date) {
                          const d = new Date(date);
                          const year = d.getFullYear().toString();
                          const month = (d.getMonth() + 1)
                            .toString()
                            .padStart(2, '0');
                          const day = d.getDate().toString().padStart(2, '0');

                          setValue('contractYear', year);
                          setValue('contractMonth', month);
                          setValue('contractDay', day);
                        } else {
                          setValue('contractYear', '');
                          setValue('contractMonth', '');
                          setValue('contractDay', '');
                        }
                      }}
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>11. 청구인</th>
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
                        {...register('form11Name')}
                        // disabled
                      />
                      <p
                        className="single signature"
                        style={{
                          backgroundImage: `url(${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${initialData?.form11SignFileKey})`,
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
                          handleSignatureModal('PAYMENT_CLAIM_CLAIMANT_SIGN')
                        }
                      >
                        서명
                      </button>
                    </div>
                  </td>
                  <th>주민번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('form11Jumin')}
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
                      {...register('form11Relation')}
                    />
                  </td>
                  <th>전화번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('form11Phone')}
                    />
                  </td>
                </tr>
                <tr>
                  <th colSpan={2}>급여를 받을 사람</th>
                  <td colSpan={3}>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control w-351px"
                        {...register('recipient.name')}
                      />
                      <p
                        className="single signature"
                        style={{
                          backgroundImage: `url(${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${initialData?.signFileKey})`,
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
                          handleSignatureModal('PAYMENT_CLAIM_RECIPIENT_SIGN')
                        }
                      >
                        서명
                      </button>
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
