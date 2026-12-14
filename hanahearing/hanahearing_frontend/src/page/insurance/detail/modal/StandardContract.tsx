import Modal from 'react-bootstrap/Modal';
import React, { useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import {
  InsuranceAccessoryFileType,
  PaymentClaimReq,
  StandardContractReq,
} from '../../../../api/insurance/accessory';
import { StandardContractInfo } from '../interface';
import { usePutPaymentClaim } from '../hooks/usePutPaymentClaim';
import { usePatchStandardContract } from '../hooks/usePatchStandardContract';
import { useModal } from '../../../../common/hooks/useModal';
import SignatureInner from '../../../../common/component/modal/common/SignatureInner';
import { usePostInsuranceAccessorySign } from '../hooks/usePostInsuranceAccessorysign';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { usePostSignature } from '../../../../common/hooks/useSignature';

interface Props {
  show: boolean;
  handleClose: () => void;
  initialData?: StandardContractInfo;
}

export const StandardContract = (props: Props) => {
  const { show, handleClose, initialData } = props;
  const { handleModal, resetModal } = useModal();
  const { mutate: updateStandardContract, isPending } =
    usePatchStandardContract();
  const { mutate: postInsuranceAccessorySignMutate } =
    usePostInsuranceAccessorySign();
  const { mutate: postSignature } = usePostSignature();

  const { register, handleSubmit, reset, watch, setValue } =
    useForm<StandardContractReq>({
      defaultValues: {
        right: {
          model: '',
          price: '',
          manufacturer: '',
          type: '',
        },
        left: {
          model: '',
          price: '',
          manufacturer: '',
          type: '',
        },
        total: '',
        contractDt: '',
        recipient: {
          name: '',
          birthDate: '',
          address: '',
          phoneNumber: '',
        },
        seller: {
          companyName: '',
          companyNumber: '',
          representativeName: '',
          telephoneNumber: '',
          address: '',
        },
        deputy: {
          name: '',
          relation: '',
          birthDate: '',
          phoneNumber: '',
          address: '',
        },
      },
    });
  // 초기 데이터 설정
  useEffect(() => {
    if (initialData) {
      reset({
        right: {
          model: initialData.rightModel || '',
          price: initialData.rightPrice || '',
          manufacturer: initialData.rightManufacturer || '',
          type: initialData.rightType || '',
        },
        left: {
          model: initialData.leftModel || '',
          price: initialData.leftPrice || '',
          manufacturer: initialData.leftManufacturer || '',
          type: initialData.leftType || '',
        },
        total: initialData.total || '',
        contractDt: initialData.contractDt || '',
        recipient: {
          name: initialData.form1Name || '',
          birthDate: initialData.form1BirthDate || '',
          address: initialData.form1Address || '',
          phoneNumber: initialData.form1PhoneNumber || '',
        },
        seller: {
          companyName: initialData.form2Name || '',
          companyNumber: initialData.form2BusinessNumber || '',
          representativeName: initialData.form2OwnerName || '',
          telephoneNumber: initialData.form2PhoneNumber || '',
          address: initialData.form2Address || '',
        },
        deputy: {
          name: initialData.form3Name || '',
          relation: initialData.form3Relationship || '',
          birthDate: initialData.form3BirthDate || '',
          phoneNumber: initialData.form3PhoneNumber || '',
          address: initialData.form3Address || '',
        },
      });
    } else {
      // 모달이 열릴 때 기본값으로 리셋
      reset({
        right: {
          model: '',
          price: '',
          manufacturer: '',
          type: '',
        },
        left: {
          model: '',
          price: '',
          manufacturer: '',
          type: '',
        },
        total: '',
        contractDt: '',
        recipient: {
          name: '',
          birthDate: '',
          address: '',
          phoneNumber: '',
        },
        seller: {
          companyName: '',
          companyNumber: '',
          representativeName: '',
          telephoneNumber: '',
          address: '',
        },
        deputy: {
          name: '',
          relation: '',
          birthDate: '',
          phoneNumber: '',
          address: '',
        },
      });
    }
  }, [initialData, reset]);

  // 폼 제출 핸들러
  const onSubmit: SubmitHandler<StandardContractReq> = (data) => {
    updateStandardContract(data, {
      onSuccess: () => {
        handleClose();
      },
    });
  };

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
    //         postInsuranceAccessorySignMutate({
    //           fileType: fileType as InsuranceAccessoryFileType,
    //           sign: file,
    //         });
    //       }}
    //       depth={3}
    //     />
    //   ),
    //   type: '',
    //   depth: 2,
    //   modalSize: 'md',
    // });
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
        <Modal.Title>표준계약서 정보 수정하기</Modal.Title>
      </Modal.Header>
      <form onSubmit={(e) => e.preventDefault()}>
        <Modal.Body>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '100px' }} />
                <col />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th rowSpan={2}>구분</th>
                  <th rowSpan={2}>모델명</th>
                  <th colSpan={2}>구입금액</th>
                  <th rowSpan={2}>제조사</th>
                  <th rowSpan={2}>형태</th>
                </tr>
                <tr>
                  <th>단가</th>
                  <th>계</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>오른쪽 귀</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('right.model')}
                    />
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('right.price')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td rowSpan={2}>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('total')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('right.manufacturer')}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('right.type')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>왼쪽 귀</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('left.model')}
                    />
                  </td>
                  <td>
                    <div className="flex-center-center">
                      <input
                        type="text"
                        className="form-control"
                        {...register('left.price')}
                      />
                      <span className="ms-5px">원</span>
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('left.manufacturer')}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('left.type')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>계약일</th>
                  <td colSpan={5}>
                    <SingleDatepicker
                      format={'date'}
                      value={watch('contractDt')}
                      onChange={(date) => setValue('contractDt', date)}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '100px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '385px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '385px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th colSpan={5}>계약담당자</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th rowSpan={3} className="text-center">
                    갑(수급자)
                  </th>
                  <th>성명</th>
                  <td colSpan={3}>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control"
                        {...register('recipient.name')}
                      />
                      <p
                        className="single signature"
                        style={{
                          backgroundImage: initialData?.form1SignFileKey
                            ? `url(${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${initialData.form1SignFileKey})`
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
                            'STANDARD_CONTRACT_RECIPIENT_SIGN',
                          )
                        }
                      >
                        서명
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>생년월일</th>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      value={watch('recipient.birthDate')}
                      onChange={(date) => setValue('recipient.birthDate', date)}
                    />
                  </td>
                  <th>연락처</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('recipient.phoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>주소</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('recipient.address')}
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={3} className="text-center">
                    을(판매자)
                  </th>
                  <th>등록업소명</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('seller.companyName')}
                    />
                  </td>
                  <th>사업자등록번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('seller.companyNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>사업주성명</th>
                  <td>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control"
                        {...register('seller.representativeName')}
                      />
                      <p
                        className="single signature"
                        style={{
                          backgroundImage: initialData?.form2SignFileKey
                            ? `url(${process.env.REACT_APP_FILE_SERVER_URL}/hanahearingFile/${initialData.form2SignFileKey === 'ceo_stamp' ? 'insurance_accessory/ceo_stamp' : 'insurance_accessory/' + initialData.form2SignFileKey})`
                            : 'none',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center',
                          backgroundSize: 'contain',
                          width: '30px',
                        }}
                      >
                        (인)
                      </p>
                      {/* form2(판매자)는 유저가 저장한 서명 사용 → 서명 버튼 없음 */}
                    </div>
                  </td>
                  <th>연락처</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('seller.telephoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>주소</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('seller.address')}
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={3} className="text-center">
                    병<br />
                    (수급자의 대리인)
                  </th>
                  <th>성명</th>
                  <td>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control"
                        {...register('deputy.name')}
                      />
                      <p
                        className="single signature"
                        style={{
                          backgroundImage: initialData?.form3SignFileKey
                            ? `url(${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${initialData.form3SignFileKey})`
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
                          handleSignatureModal('STANDARD_CONTRACT_DEPUTY_SIGN')
                        }
                      >
                        서명
                      </button>
                    </div>
                  </td>
                  <th>관계</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('deputy.relation')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>생년월일</th>
                  <td>
                    <SingleDatepicker
                      format={'date'}
                      value={watch('deputy.birthDate')}
                      onChange={(date) => setValue('deputy.birthDate', date)}
                    />
                  </td>
                  <th>연락처</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('deputy.phoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>주소</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('deputy.address')}
                    />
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
