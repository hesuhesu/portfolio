import { Modal } from 'react-bootstrap';
import React from 'react';
import InputTextUc from '../../../../../../../common/component/fields/text/InputTextUc';
import SingleDatepicker from '../../../../../../../common/component/datepicker/SingleDatepicker';
import RangeDatepicker from '../../../../../../../common/component/datepicker/RangeDatepicker';
import { UseFormReturn } from 'react-hook-form/dist/types';
import { useWatch } from 'react-hook-form';
import { useModal } from '../../../../../../../common/hooks/useModal';
import {
  ExperienceFile,
  ExperienceType,
} from '../../../../../../experience/interface';
import { usePostSignature } from '../../../../../../../common/hooks/useSignature';

type PropsType = {
  form: UseFormReturn<ExperienceType>;
  setSignatureCallback: (
    file: File | ExperienceFile,
    type: '' | 'agent',
  ) => any;
};

export default function ExperienceAcceptanceInner({
  form,
  setSignatureCallback,
}: PropsType) {
  const { resetModal } = useModal();
  const { control, watch, setValue, getValues } = form;

  const { mutate: postSignature } = usePostSignature();

  const familyTypeSelect = useWatch({
    control,
    name: 'experienceAcceptance.familyTypeSelect',
  });
  const familyType = useWatch({
    control,
    name: 'experienceAcceptance.familyType',
  });
  const agentTypeSelect = useWatch({
    control,
    name: 'experienceAcceptance.agentTypeSelect',
  });
  const agentType = useWatch({
    control,
    name: 'experienceAcceptance.agentType',
  });
  const birth = useWatch({ control, name: 'experienceAcceptance.birth' });
  const experienceStartAt = useWatch({
    control,
    name: 'experienceAcceptance.experienceStartAt',
  });
  const experienceEndAt = useWatch({
    control,
    name: 'experienceAcceptance.experienceEndAt',
  });
  const acceptanceSignature = useWatch({
    control,
    name: 'acceptanceSignature',
  });
  const acceptanceAgentSignature = useWatch({
    control,
    name: 'acceptanceAgentSignature',
  });
  const writtenAt = useWatch({
    control,
    name: 'experienceAcceptance.writtenAt',
  });

  const btnSignature = (type: '' | 'agent') => {
    const randomNumber = Math.floor(Math.random() * 100000000)
      .toString()
      .padStart(8, '0');

    postSignature({
      callback: (b64, blob) => {
        setSignatureCallback(
          new File([blob], `exp_signature_${randomNumber}.png`, {
            type: blob.type,
          }),
          type,
        );
      },
    });
  };

  return (
    <>
      <Modal.Body>
        <div className="table_stats">기본 정보</div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col width="150px" />
            <col width="230px" />
            <col width="150px" />
            <col width="230px" />
          </colgroup>
          <tbody>
            <tr>
              <th>성명</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.name'}
                />
              </td>
              <th>생년월일</th>
              <td className="px-5px">
                <SingleDatepicker
                  format={'date'}
                  value={birth}
                  onChange={(date) =>
                    setValue('experienceAcceptance.birth', date)
                  }
                />
              </td>
            </tr>
            <tr>
              <th>주소</th>
              <td className="px-5px" colSpan={3}>
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.address'}
                />
              </td>
            </tr>
            <tr>
              <th>체험 기간</th>
              <td className="px-5px">
                <RangeDatepicker
                  rangeWrapperClassName="d-flex align-items-center gap-1"
                  value={experienceStartAt}
                  valueEnd={experienceEndAt}
                  onChange={(date) =>
                    setValue('experienceAcceptance.experienceStartAt', date)
                  }
                  onChangeEnd={(date) =>
                    setValue('experienceAcceptance.experienceEndAt', date)
                  }
                />
              </td>
              <th>사용자 연락처</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.userTel'}
                />
              </td>
            </tr>
            <tr>
              <th>가족 연락처</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.familyTel'}
                />
              </td>
              <th>가족 관계</th>
              <td className="px-5px">
                <div className="d-flex gap-1">
                  <select
                    className="form-select w-90px"
                    onChange={(e) => {
                      setValue(
                        'experienceAcceptance.familyTypeSelect',
                        e.target.value,
                      );

                      if (e.target.value === '직접입력') {
                        setValue('experienceAcceptance.familyType', '');
                      } else {
                        setValue(
                          'experienceAcceptance.familyType',
                          e.target.value,
                        );
                      }
                    }}
                    value={familyTypeSelect}
                  >
                    <option value="">선택</option>
                    <option value="남편">남편</option>
                    <option value="부인">부인</option>
                    <option value="따님">따님</option>
                    <option value="아드님">아드님</option>
                    <option value="며느님">며느님</option>
                    <option value="사위">사위</option>
                    <option value="아버지">아버지</option>
                    <option value="어머니">어머니</option>
                    <option value="직접입력">직접입력</option>
                  </select>
                  <input
                    type="text"
                    className="form-control"
                    value={familyType}
                    onChange={(e) => {
                      setValue(
                        'experienceAcceptance.familyType',
                        e.target.value,
                      );
                    }}
                    disabled={familyTypeSelect !== '직접입력'}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <th>보청기모델명(R)</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.hearingAidModelRight'}
                  disabled
                />
              </td>
              <th>시리얼번호</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.hearingAidModelRightSerial'}
                  disabled
                />
              </td>
            </tr>
            <tr>
              <th>보청기모델명(L)</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.hearingAidModelLeft'}
                  disabled
                />
              </td>
              <th>시리얼번호</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.hearingAidModelLeftSerial'}
                  disabled
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className="table_stats mt-15px">법정대리인 정보</div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col width="150px" />
            <col width="230px" />
            <col width="150px" />
            <col width="230px" />
          </colgroup>
          <tbody>
            <tr>
              <th>성명</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.agentName'}
                />
              </td>
              <th>서명</th>
              <td>
                <div className="d-flex justify-content-between align-items-center">
                  {acceptanceAgentSignature ? (
                    <span className="text-primary">서명완료</span>
                  ) : (
                    <span className="text-danger">서명필요</span>
                  )}
                  <button
                    className="btn btn-primary color-2 w-80px h-34px"
                    onClick={() => btnSignature('agent')}
                  >
                    서명하기
                  </button>
                </div>
              </td>
            </tr>
            <tr>
              <th>연락처</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.agentTel'}
                />
              </td>
              <th>사용자와의 관계</th>
              <td className="px-5px">
                <div className="d-flex gap-1">
                  <select
                    className="form-select w-90px"
                    onChange={(e) => {
                      setValue(
                        'experienceAcceptance.agentTypeSelect',
                        e.target.value,
                      );

                      if (e.target.value === '직접입력') {
                        setValue('experienceAcceptance.agentType', '');
                      } else {
                        setValue(
                          'experienceAcceptance.agentType',
                          e.target.value,
                        );
                      }
                    }}
                    value={agentTypeSelect}
                  >
                    <option value="">선택</option>
                    <option value="남편">남편</option>
                    <option value="부인">부인</option>
                    <option value="따님">따님</option>
                    <option value="아드님">아드님</option>
                    <option value="며느님">며느님</option>
                    <option value="사위">사위</option>
                    <option value="아버지">아버지</option>
                    <option value="어머니">어머니</option>
                    <option value="직접입력">직접입력</option>
                  </select>
                  <input
                    type="text"
                    className="form-control"
                    value={agentType}
                    onChange={(e) => {
                      setValue(
                        'experienceAcceptance.agentType',
                        e.target.value,
                      );
                    }}
                    disabled={agentTypeSelect !== '직접입력'}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="table_stats mt-15px">동의자 정보</div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col width="150px" />
            <col width="230px" />
            <col width="150px" />
            <col width="230px" />
          </colgroup>
          <tbody>
            <tr>
              <th>동의자</th>
              <td className="px-5px">
                <InputTextUc
                  control={control}
                  name={'experienceAcceptance.consenter'}
                />
              </td>
              <th>서명</th>
              <td>
                <div className="d-flex justify-content-between align-items-center">
                  {acceptanceSignature ? (
                    <span className="text-primary">서명완료</span>
                  ) : (
                    <span className="text-danger">서명필요</span>
                  )}
                  <button
                    className="btn btn-primary color-2 w-80px h-34px"
                    onClick={() => btnSignature('')}
                  >
                    서명하기
                  </button>
                </div>
              </td>
            </tr>
            <tr>
              <th>작성일자</th>
              <td className="px-5px">
                <SingleDatepicker
                  format={'date'}
                  value={writtenAt}
                  onChange={(date) =>
                    setValue('experienceAcceptance.writtenAt', date)
                  }
                />
              </td>
              <th></th>
              <td></td>
            </tr>
          </tbody>
        </table>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary btn_sm w-60px"
          onClick={() => resetModal(1)}
        >
          확인
        </button>
      </Modal.Footer>
    </>
  );
}
