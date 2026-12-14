import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { useModal } from '../../../../common/hooks/useModal';
import { formatNumberWithCommas } from '../../../../common/utils/formatNumberWithComas';
import { FranchiseForm, GetFranchiseBankCodeForm } from '../../interface/main';
import { usePutFranchiseFranchiseIdStatus } from '../hooks/usePutFranchiseFranchiseIdStatus';
import InputRadioC from '../../../../common/component/fields/radio/InputRadioC';

const Tab1 = ({
  data,
  setEditTab1Mode,
  selectFranchise,
  getFranchiseBankCode,
}: {
  data: any;
  setEditTab1Mode: (value: number) => void;
  selectFranchise: number | null;
  getFranchiseBankCode: GetFranchiseBankCodeForm[];
}) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { getValues, reset, watch } = useForm<FranchiseForm>({
    defaultValues: {
      ...data,
      franchiseId: data?.franchiseId,
      franchiseTel: data?.franchiseTel
        ? data.franchiseTel
            .split('|')
            .filter((tel: string) => tel.trim() !== '')
        : [], // ✅ '|' 분리 후 빈 값 제거
    },
  });
  const { mutate: franchiseDelete } = usePutFranchiseFranchiseIdStatus();

  // 📌 data가 들어올 때 form 초기화
  useEffect(() => {
    if (data) {
      reset({
        ...data,
        franchiseId: data?.franchiseId,
      });
    }
  }, [data, reset]);

  const handleUpdate = () => {
    setEditTab1Mode(2);
  };

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      title: '삭제',
      contents: `${data?.deleted ? '활성화' : '비활성화'}하시겠습니까?`,
      type: 'warning',
      callback: () => {
        franchiseDelete({
          franchiseId: data?.franchiseId,
          isDeleted: !data?.deleted,
        });
      },
    });
  };

  const CONTRACT_STATUS_MAP: Record<number, string> = {
    1: '작성중',
    2: '아직불가',
    3: '작성완료',
  };

  const getDdayString = (targetDate: string) => {
    if (!targetDate) return '';

    const today = dayjs().startOf('day');
    const target = dayjs(targetDate).startOf('day');
    const diff = target.diff(today, 'day');

    if (diff === 0) return 'D-DAY';
    if (diff > 0) return `D-${diff}`;
    return `D+${Math.abs(diff)}`;
  };

  // 문자열이면 배열로 변환
  const franchiseTelList = Array.isArray(data?.franchiseTel)
    ? data.franchiseTel
    : typeof data?.franchiseTel === 'string' && data?.franchiseTel !== ''
      ? data.franchiseTel.split('|')
      : []; // null, undefined, 빈문자열일 경우 빈 배열

  return (
    <div
      style={{
        opacity: selectFranchise === 0 ? 0.5 : 1,
        pointerEvents: selectFranchise === 0 ? 'none' : 'auto',
        userSelect: selectFranchise === 0 ? 'none' : 'auto',
      }}
    >
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h3 className="card_heading mb-20px">기본정보</h3>
            {selectFranchise === 0 ? null : !data?.deleted ? (
              <span className="pill_status color-4" style={{ height: '28px' }}>
                활성
              </span>
            ) : (
              <span className="pill_status color-3" style={{ height: '28px' }}>
                비활성
              </span>
            )}
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '20%' }} />
                <col style={{ width: '30%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '30%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    센터명<span className="required">*</span>
                  </th>
                  <td>{getValues('centerName')}</td>
                  <th>
                    서류 상호명<span className="required">*</span>
                  </th>
                  <td>{getValues('documentCenterName')}</td>
                </tr>
                <tr>
                  <th>
                    가맹점 구분<span className="required">*</span>
                  </th>
                  <td>
                    {getValues('franchiseCode') === 'SP1'
                      ? '메디치'
                      : getValues('franchiseCode')}
                  </td>
                  <th>
                    대표자<span className="required">*</span>
                  </th>
                  <td>{getValues('name')}</td>
                </tr>
                <tr>
                  <th>
                    휴대전화<span className="required">*</span>
                  </th>
                  <td>{getValues('phone')}</td>
                  <th>
                    이메일<span className="required">*</span>
                  </th>
                  <td>{getValues('email')}</td>
                </tr>
                <tr>
                  <th>가맹계약서 작성상태</th>
                  <td>
                    {Number(getValues('contractStatus')) === 3 ? (
                      <div className="d-flex">
                        <div className="w-50">
                          {
                            CONTRACT_STATUS_MAP[
                              Number(getValues('contractStatus'))
                            ]
                          }
                        </div>
                        <div className="w-50">{getValues('contractDate')}</div>
                      </div>
                    ) : (
                      <div className="w-50">
                        {
                          CONTRACT_STATUS_MAP[
                            Number(getValues('contractStatus'))
                          ]
                        }
                      </div>
                    )}
                  </td>
                  <th>가맹점 갱신일자</th>
                  <td>{getDdayString(getValues('birthDate'))}</td>
                </tr>
                <tr>
                  <th>사업자 등록번호</th>
                  <td>{getValues('registrationNumber')}</td>
                  <th>
                    예치금 가상계좌<span className="required">*</span>
                  </th>
                  <td>
                    [
                    {getValues('bankCode')
                      ? getFranchiseBankCode?.find(
                          (item) => item.code === getValues('bankCode'),
                        )?.name
                      : '은행명 미지정'}
                    ] {getValues('franchiseBank')}
                  </td>
                </tr>
                <tr>
                  <th>예치금 환불계좌</th>
                  <td>
                    [
                    {getValues('refundBankCode')
                      ? getFranchiseBankCode?.find(
                          (item) => item.code === getValues('refundBankCode'),
                        )?.name
                      : '은행명 미지정'}
                    ] {getValues('refundBank')}
                  </td>
                  <th>가맹점 인쇄 권한</th>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      {['PDF', 'EXCEL'].map((authority) => (
                        <>
                          <input
                            type="checkbox"
                            className="form-check-input me-1"
                            checked={getValues('authorityList')?.some(
                              (item: any) => item.authorityName === authority,
                            )}
                          />
                          <label
                            key={authority}
                            className="d-flex align-items-center"
                            style={{ padding: 0 }}
                          >
                            {authority}
                          </label>
                        </>
                      ))}
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>가맹점 CAT ID</th>
                  <td>{getValues('catId')}</td>
                  <th>가맹구분</th>
                  <td>
                    {getValues('franchiseBrand') === 'CARE'
                      ? '케어히어링'
                      : '하나히어링'}
                  </td>
                </tr>
                <tr>
                  <th>전화번호 목록</th>
                  <td className="px-5px" colSpan={3}>
                    <div className="d-flex align-items-center">
                      <div className="tokens_outer">
                        <ul className="tokens_list">
                          {(franchiseTelList ?? [])?.map(
                            (el: string, idx: number) => (
                              <li>
                                <div>{el}</div>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="h-85px">
                  <th>주소</th>
                  <td colSpan={3}>
                    <div className="d-flex mb-25px">
                      <div className="zip me-10px">{getValues('zipcode')}</div>
                      <div className="addr1">{getValues('address1')}</div>
                    </div>
                    <div className="addr2">{getValues('address2')}</div>
                  </td>
                </tr>
                <tr>
                  <th>비고</th>
                  <td colSpan={3}>{getValues('remark')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">보청기 로열티</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>로열티 적용 여부</th>
                  <td>
                    <div className="d-flex gap-20px">
                      <InputRadioC
                        options={[
                          {
                            label: '미적용',
                            id: 'flexCheckDefault1',
                            value: false,
                            checked: !watch('hearingAidRoyaltyAccept'),
                          },
                          {
                            label: '적용',
                            id: 'flexCheckDefault2',
                            value: true,
                            checked: watch('hearingAidRoyaltyAccept'),
                          },
                        ]}
                        disabled
                      />
                    </div>
                  </td>
                  <th>로열티</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('hearingAidRoyalty'))}
                    <span className="td_unit">원</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">정보 공개서 등 열람일</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>가맹계약서 열람일</th>
                  <td>{getValues('contractOpenDate')}</td>
                  <th>정보공개서 열람일</th>
                  <td>{getValues('infoOpenDate')}</td>
                </tr>
                <tr>
                  <th>가맹계약서 작성 가능일자</th>
                  <td>{getValues('contractWritableDate')}</td>
                  <th>인근 가맹점 현황문서 열람일</th>
                  <td>{getValues('currentStatusOpenDate')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {data && data.franchiseCode !== 'H' && data.franchiseCode !== 'HH' && (
        <div className="card mycard mb-20px">
          <div className="card-body">
            <h3 className="card_heading mb-20px">CMS 등록</h3>
            <div className="table_scroll">
              <table className="table table-bordered my_table table_detail">
                <colgroup>
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '16.7%' }} />
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '16.7%' }} />
                  <col style={{ width: '200px' }} />
                  <col />
                </colgroup>
                <tbody>
                  <tr>
                    <th>광고비</th>
                    <td className="text-end">
                      {formatNumberWithCommas(getValues('adFee'))}
                      <span className="td_unit">원</span>
                    </td>
                    <th>등록일자</th>
                    <td>{getValues('adFeeRegDate')}</td>
                    <th>마감일자</th>
                    <td>{getValues('adFeeEndDate')}</td>
                  </tr>
                  <tr>
                    <th>로열티</th>
                    <td className="text-end">
                      {formatNumberWithCommas(getValues('royaltyFee'))}
                      <span className="td_unit">원</span>
                    </td>
                    <th>등록일자</th>
                    <td>{getValues('royaltyFeeRegDate')}</td>
                    <th>마감일자</th>
                    <td>{getValues('royaltyFeeEndDate')}</td>
                  </tr>
                  <tr>
                    <th>ERP관리비</th>
                    <td className="text-end">
                      <DisplayNumber value={getValues('erpFee')} />
                      {/* {formatNumberWithCommas(getValues('erpFee'))} */}
                      <span className="td_unit">원</span>
                    </td>
                    <th>등록일자</th>
                    <td>{getValues('erpFeeRegDate')}</td>
                    <th>마감일자</th>
                    <td>{getValues('erpFeeEndDate')}</td>
                  </tr>
                  <tr>
                    <th>기타</th>
                    <td className="text-end">
                      {formatNumberWithCommas(getValues('etcFee'))}
                      <span className="td_unit">원</span>
                    </td>
                    <th>등록일자</th>
                    <td>{getValues('etcFeeRegDate')}</td>
                    <th>마감일자</th>
                    <td>{getValues('etcFeeEndDate')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">비용 관리</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>계약이행보증금</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('contractDeposit'))}
                    <span className="td_unit">원</span>
                  </td>
                  <th>3D도면</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('drawing3dFee'))}
                    <span className="td_unit">원</span>
                  </td>
                </tr>
                <tr>
                  <th>방음부스</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('soundproofBoothFee'))}
                    <span className="td_unit">원</span>
                  </td>
                  <th>청력검사기</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('hearingTesterFee'))}
                    <span className="td_unit">원</span>
                  </td>
                </tr>
                <tr>
                  <th>360음향스피커</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('speaker360Fee'))}
                    <span className="td_unit">원</span>
                  </td>
                  <th>하이프로노아링크</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('hiproAirlinkFee'))}
                    <span className="td_unit">원</span>
                  </td>
                </tr>
                <tr>
                  <th>3D스캐너</th>
                  <td className="text-end">
                    {formatNumberWithCommas(getValues('scanner3dFee'))}
                    <span className="td_unit">원</span>
                  </td>
                  <th></th>
                  <td className="text-end"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">자격증</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>자격증1</th>
                  <td>{getValues('certificate1')}</td>
                  <th>자격증2</th>
                  <td>{getValues('certificate2')}</td>
                </tr>
                <tr>
                  <th>수료증1</th>
                  <td>{getValues('license1')}</td>
                  <th>등록일자</th>
                  <td>{getValues('license2')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row gx-20px mb-20px">
        <div className="col-6 d-flex align-items-stretch">
          <div className="card mycard">
            <div className="card-body">
              <h3 className="card_heading mb-20px">수리장비</h3>
              <div className="table_scroll">
                <table className="table table-bordered my_table table_detail mw-unset">
                  <colgroup>
                    <col style={{ width: '200px' }} />
                    <col />
                  </colgroup>
                  <tbody>
                    <tr>
                      <th>대금수령</th>
                      <td>{getValues('repairPayment')}</td>
                    </tr>
                    <tr>
                      <th>납품완료</th>
                      <td>{getValues('repairDelivery')}</td>
                    </tr>
                    <tr>
                      <th>교육완료</th>
                      <td>{getValues('repairTraining')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 d-flex align-items-stretch">
          <div className="card mycard">
            <div className="card-body">
              <h3 className="card_heading mb-20px">방음부스</h3>
              <div className="table_scroll">
                <table className="table table-bordered my_table table_detail mw-unset">
                  <colgroup>
                    <col style={{ width: '200px' }} />
                    <col />
                  </colgroup>
                  <tbody>
                    <tr>
                      <th>대금수령</th>
                      <td>{getValues('boothPayment')}</td>
                    </tr>
                    <tr>
                      <th>납품완료</th>
                      <td>{getValues('boothDelivery')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12 d-flex align-items-center justify-content-end">
          {selectFranchise === 0 ? null : (
            <>
              <button
                className="btn btn-light color-2  w-90px btn_md "
                onClick={handleUpdate}
              >
                수정
              </button>

              <button
                className="btn btn-dark w-90px ms-5px btn_md"
                onClick={handleDelete}
              >
                {data?.deleted === true ? '활성화' : '비활성화'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tab1;
