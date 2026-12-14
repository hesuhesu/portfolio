import Modal from 'react-bootstrap/Modal';
import React, { useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { AuthorizationReq } from '../../../../api/insurance/accessory';
import { AuthorizationInfo } from '../interface';
import { useModal } from '../../../../common/hooks/useModal';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { usePatchDeviceAuthorization } from '../hooks/usePatchDeviceAuthorization';
import { usePostInsuranceDeviceSign } from '../hooks/usePostInsuranceDeviceSign';
import { InsuranceDeviceFileType } from '../../../../api/insurance/device';
import { usePostSignature } from '../../../../common/hooks/useSignature';
import { useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

interface Props {
  show: boolean;
  handleClose: () => void;
  initialData?: AuthorizationInfo;
  productName: string;
}

export const DeviceAuthorization = (props: Props) => {
  const { show, handleClose, initialData, productName } = props;
  const { mutate: updateAuthorization, isPending } =
    usePatchDeviceAuthorization();
  const { handleModal, resetModal } = useModal();
  const { mutate: postInsuranceDeviceSignMutate } =
    usePostInsuranceDeviceSign();
  const { mutate: postSignature } = usePostSignature();
  const queryClient = useQueryClient();
  const { id } = useParams<{ id: string }>();

  const { register, handleSubmit, reset, watch, setValue } =
    useForm<AuthorizationReq>({
      defaultValues: {
        delegator: {
          subName: '',
          subJumin: '',
          deputyName: '',
          deputyBirthDate: '',
          deputyRelation: '',
          phoneNumber: '',
          isAgreeSMS: false,
        },
        seller: {
          name: '',
          businessNumber: '',
          representativeName: '',
          telephoneNumber: '',
          phoneNumber: '',
        },
        remark: '',
        delegationDate: '',
        writtenDate: '',
      },
    });

  // 초기 데이터 설정
  useEffect(() => {
    if (initialData) {
      reset({
        delegator: {
          subName: initialData?.form1Name || '',
          subJumin: initialData?.form1Jumin || '',
          deputyName: initialData?.form1LegalName || '',
          deputyBirthDate: initialData?.form1LegalBirthDate || '',
          deputyRelation: initialData?.form1LegalRelation || '',
          phoneNumber: initialData?.form1PhoneNumber || '',
          isAgreeSMS: initialData?.form1SmsAgree ?? false,
        },
        seller: {
          name: initialData?.form2Name || '',
          businessNumber: initialData?.form2BusinessNumber || '',
          representativeName: initialData?.form2OwnerName || '',
          telephoneNumber: initialData?.form2PhoneNumber || '',
          phoneNumber: initialData?.form2PhoneNumber || '',
        },
        remark: initialData?.form3Remark || '',
        delegationDate: initialData?.writtenDate || '',
        writtenDate: initialData?.writtenDate || '',
      });
    } else {
      // 모달이 열릴 때 기본값으로 리셋
      reset({
        delegator: {
          subName: '',
          subJumin: '',
          deputyName: '',
          deputyBirthDate: '',
          deputyRelation: '',
          phoneNumber: '',
          isAgreeSMS: false,
        },
        seller: {
          name: '',
          businessNumber: '',
          representativeName: '',
          telephoneNumber: '',
          phoneNumber: '',
        },
        remark: '',
        delegationDate: '',
        writtenDate: '',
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
    //         postInsuranceDeviceSignMutate(
    //           {
    //             fileType: fileType as InsuranceDeviceFileType,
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
    //       depth={1}
    //     />
    //   ),
    //   type: '',
    //   depth: 2,
    //   modalSize: 'md',
    // });
  };

  // 폼 제출 핸들러
  const onSubmit: SubmitHandler<AuthorizationReq> = (data) => {
    updateAuthorization(data, {
      onSuccess: () => {
        handleClose();
      },
    });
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
        <Modal.Title>위임장 정보 수정하기</Modal.Title>
      </Modal.Header>
      <form onSubmit={(e) => e.preventDefault()}>
        <Modal.Body>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '250px' }} />
                <col style={{ width: '250px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={6}>1. 위임인</th>
                  <th rowSpan={2}>가입자 또는 피부양자</th>
                  <th>성명</th>
                  <td colSpan={2}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('delegator.subName')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>주민번호</th>
                  <td colSpan={2}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('delegator.subJumin')}
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={3}>법정대리인 또는 가족</th>
                  <th>성명</th>
                  <td colSpan={2}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('delegator.deputyName')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>생년월일</th>
                  <td colSpan={2}>
                    <div className="w-364px">
                      <SingleDatepicker
                        format={'date'}
                        value={watch('delegator.deputyBirthDate')}
                        onChange={(date) =>
                          setValue('delegator.deputyBirthDate', date)
                        }
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>가입자-피부양자와의 관계</th>
                  <td colSpan={2}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('delegator.deputyRelation')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>전화번호</th>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register('delegator.phoneNumber')}
                    />
                  </td>
                  <th>문자메시지 수신동의</th>
                  <td>
                    <div className="sms_check_wrap flex-center-start">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="optional1Agree"
                          // {...register('delegator.isAgreeSMS')}
                          checked={watch('delegator.isAgreeSMS') === true}
                          onChange={() =>
                            setValue('delegator.isAgreeSMS', true)
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor="optional1Agree"
                        >
                          동의함
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="optional1Disagree"
                          // {...register('delegator.isAgreeSMS')}
                          checked={watch('delegator.isAgreeSMS') === false}
                          onChange={() =>
                            setValue('delegator.isAgreeSMS', false)
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor="optional1Disagree"
                        >
                          동의하지 않음
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th rowSpan={4}>2. 보조기기 판매업자</th>
                  <th>상호</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('seller.name')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>사업자등록번호</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('seller.businessNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>대표자 성명</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('seller.representativeName')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>전화번호</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      {...register('seller.phoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>3. 위임사항</th>
                  <th>보조기기 품목명</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control w-364px"
                      value={productName}
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <th>위임사항 내용</th>
                  <td colSpan={3}>
                    <input
                      type="text"
                      className="form-control"
                      {...register('remark')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>4. 위임기간</th>
                  <td colSpan={4}>
                    보조기기를 구입한 날부터 내구연한 만료일까지(단, 보청기의
                    경우 후기 적합관리 급여 지급 완료일까지)
                  </td>
                </tr>
                <tr>
                  <th>계약일</th>
                  <td colSpan={4}>
                    <SingleDatepicker
                      format={'date'}
                      value={watch('writtenDate')}
                      onChange={(date) => setValue('writtenDate', date)}
                    />
                  </td>
                </tr>
                <tr>
                  <th>위임인(고객)</th>
                  <th>성명</th>
                  <td colSpan={3}>
                    <div className="modal_sign_wrap">
                      <input
                        type="text"
                        className="form-control w-364px"
                        {...register('delegator.subName')}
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
                          handleSignatureModal('AUTHORIZATION_SIGN')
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
