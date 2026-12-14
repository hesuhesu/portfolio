import dayjs from 'dayjs';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useGetNewStatisticsNewStatisticsId } from '../../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsNewStatisticsId';
import { usePostNewStatisticsNewStatisticsId } from '../../../../../auto_hooks/신규통계컨트롤러/usePostNewStatisticsNewStatisticsId';
import { PostNewStatisticsNewStatisticsIdApiForm } from '../../../../../auto_interfaces/신규통계컨트롤러';
import Datepicker from '../../../../../common/component/datepicker/Datepicker';
import InputNumberUc from '../../../../../common/component/fields/number/InputNumberUc';
import { useGetFranchise } from '../../../../franchise/main/hooks/useGetFranchise';
import ModifyChannelManagement from './ModifyChannelManagement';
import { formatThousandsKo } from '../../../../../common/utils/formater';
import { useModal } from '../../../../../common/hooks/useModal';

const ModifyInputInfo = ({
  id,
  setMode,
}: {
  id: number;
  setMode: React.Dispatch<React.SetStateAction<'modify' | 'register' | ''>>;
}) => {
  const { handleModal } = useModal();

  // 전 가맹점
  const { data: getFranchise } = useGetFranchise();
  // 신규 통계 상세 조회
  const { data: getNewstatisticsNewstatisticsId } =
    useGetNewStatisticsNewStatisticsId({ newStatisticsId: id });
  // 신규 통계 정보 수정
  const { mutate: postNewStatisticsNewStatisticsId } =
    usePostNewStatisticsNewStatisticsId();

  const form = useForm<PostNewStatisticsNewStatisticsIdApiForm>();

  useEffect(() => {
    if (!getNewstatisticsNewstatisticsId) return;
    form.reset({
      ...getNewstatisticsNewstatisticsId,
      franchiseId: getNewstatisticsNewstatisticsId.franchiseId ?? null,
    });
  }, [getNewstatisticsNewstatisticsId]);

  const onSubmit = (data: PostNewStatisticsNewStatisticsIdApiForm) => {
    const invalidReasons: string[] = [];

    data.adList?.forEach((channel, channelIndex) => {
      if (
        channel?.newStatisticsChannelId === 0 ||
        channel?.newStatisticsChannelId == null
      ) {
        invalidReasons.push(
          `${channelIndex + 1}번째 채널의 채널명이 선택되지 않았습니다.`,
        );
      }

      channel?.subList?.forEach((platform, platformIndex) => {
        if (
          platform?.newStatisticsPlatformId === 0 ||
          platform?.newStatisticsPlatformId == null
        ) {
          invalidReasons.push(
            `${channelIndex + 1}번째 채널의 ${
              platformIndex + 1
            }번째 플랫폼이 선택되지 않았습니다.`,
          );
        }
      });
    });

    if (invalidReasons.length > 0) {
      handleModal({
        isOpen: true,
        contents: invalidReasons.join('\n'),
        type: 'alert',
        depth: 1,
      });
      return;
    }
    postNewStatisticsNewStatisticsId(
      { ...data, newStatisticsId: id },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            setMode('');
          }
        },
      },
    );
  };

  return (
    <FormProvider {...form}>
      <div
        className={`myaccordion active`}
        // style={{
        //   borderBottomLeftRadius: '0px',
        //   borderBottomRightRadius: '0px',
        // }}
      >
        <div className="myaccordion_header">
          <h3 className="card_heading">입력 정보</h3>
          <div className="myaccordion_toolbar"></div>
        </div>
        <div className="myaccordion_content light">
          <div className="table_stats f-15">기본정보</div>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
              </colgroup>
              <tbody>
                <tr className="borderline-top">
                  <th>가맹점</th>
                  <td className="px-5px">
                    <select
                      className="form-select"
                      {...form.register('franchiseId')}
                      disabled
                    >
                      {getFranchise?.map(
                        (franchise: {
                          franchiseId: number;
                          centerName: string;
                        }) => (
                          <option
                            key={franchise.franchiseId}
                            value={franchise.franchiseId}
                          >
                            {franchise.centerName}
                          </option>
                        ),
                      )}
                    </select>
                  </td>
                  <th>년월</th>
                  <td className="px-5px">
                    <Datepicker
                      selectedDate={
                        getNewstatisticsNewstatisticsId?.baseAt
                          ? dayjs(
                              getNewstatisticsNewstatisticsId.baseAt,
                            ).toDate()
                          : null
                      }
                      setSelectedDate={(date) => {}}
                      disabled
                    />
                  </td>
                  <th>
                    매출<span className="f-12">(만원)</span>
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control text-end"
                      value={
                        getNewstatisticsNewstatisticsId?.saleTotal
                          ? formatThousandsKo(
                              getNewstatisticsNewstatisticsId?.saleTotal,
                            )
                          : '자동 지정'
                      }
                      readOnly
                    />
                  </td>
                  <th>
                    물류비용<span className="f-12">(만원)</span>
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control text-end"
                      value={
                        getNewstatisticsNewstatisticsId?.purchaseTotal
                          ? formatThousandsKo(
                              getNewstatisticsNewstatisticsId?.purchaseTotal,
                            )
                          : '자동 지정'
                      }
                      readOnly
                    />
                  </td>
                  <th></th>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_stats f-15">인건비</div>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
              </colgroup>
              <tbody>
                <tr className="borderline-top">
                  <th>인건비1</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="labor1" />
                  </td>
                  <th>인건비2</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="labor2" />
                  </td>
                  <th>인건비3</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="labor3" />
                  </td>
                  <th>인건비4</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="labor4" />
                  </td>
                  <th>인건비5</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="labor5" />
                  </td>
                </tr>
                <tr>
                  <th>인센티브1</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="incentive1" />
                  </td>
                  <th>인센티브2</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="incentive2" />
                  </td>
                  <th>인센티브3</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="incentive3" />
                  </td>
                  <th>인센티브4</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="incentive4" />
                  </td>
                  <th>인센티브5</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="incentive5" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_stats f-15">기타비용</div>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
              </colgroup>
              <tbody>
                <tr className="borderline-top">
                  <th>임차료</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="rentExpense" />
                  </td>
                  <th>운영비</th>
                  <td className="px-5px">
                    <InputNumberUc
                      control={form.control}
                      name="operatingExpense"
                    />
                  </td>
                  <th>차량비</th>
                  <td className="px-5px">
                    <InputNumberUc
                      control={form.control}
                      name="vehicleExpense"
                    />
                  </td>
                  <th>복리후생</th>
                  <td className="px-5px">
                    <InputNumberUc
                      control={form.control}
                      name="employeeBenefitsExpense"
                    />
                  </td>
                  <th>감가상각</th>
                  <td className="px-5px">
                    <InputNumberUc
                      control={form.control}
                      name="depreciationExpense"
                    />
                  </td>
                </tr>
                <tr>
                  <th>로열티</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control text-end"
                      value={
                        getNewstatisticsNewstatisticsId?.royaltyTotal
                          ? formatThousandsKo(
                              getNewstatisticsNewstatisticsId?.royaltyTotal,
                            )
                          : '자동 지정'
                      }
                      readOnly
                    />
                  </td>
                  <th>기타</th>
                  <td className="px-5px">
                    <InputNumberUc control={form.control} name="etc" />
                  </td>
                  <th></th>
                  <td className="px-5px"></td>
                  <th></th>
                  <td className="px-5px"></td>
                  <th></th>
                  <td className="px-5px"></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_stats f-15">CMS</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12.5%' }} />
              </colgroup>
              <tbody>
                <tr className="borderline-top">
                  <th>가맹관리 인력</th>
                  <td className="px-5px">
                    <InputNumberUc
                      control={form.control}
                      name="franchiseManagementStaffCms"
                    />
                  </td>
                  <th>슈퍼바이저</th>
                  <td className="px-5px">
                    <InputNumberUc
                      control={form.control}
                      name="supervisorCms"
                    />
                  </td>
                  <th className="f-13_5">ANOS 운영비용</th>
                  <td className="px-5px">
                    <InputNumberUc
                      control={form.control}
                      name="anosOperatingCostCms"
                    />
                  </td>
                  <th></th>
                  <td className="px-5px"></td>
                  <th></th>
                  <td className="px-5px"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <hr className="mb-0" />
        <ModifyChannelManagement />

        <hr className="mb-0 mt-0" />
        <div className="myaccordion_toolbar flex-center-end pd-20px">
          <button
            className="btn btn-primary color-3 w-90px btn_md"
            type="button"
            onClick={form.handleSubmit(onSubmit)}
          >
            저장
          </button>
          <button
            className="btn btn-light color-2 w-90px btn_md"
            style={{ marginLeft: '10px' }}
            type="button"
            onClick={() => setMode('')}
          >
            취소
          </button>
        </div>
      </div>
    </FormProvider>
  );
};

export default ModifyInputInfo;
