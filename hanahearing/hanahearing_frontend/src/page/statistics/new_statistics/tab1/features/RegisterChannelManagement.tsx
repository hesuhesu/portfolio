import { useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import { useGetNewStatisticsChannelAll } from '../../../../../auto_hooks/신규통계채널관리/useGetNewStatisticsChannelAll';
import {
  GetNewStatisticsChannelAllForm,
  GetNewStatisticsChannelAllFormPlatforms,
} from '../../../../../auto_interfaces/신규통계채널관리';
import {
  PostNewStatisticsApiForm,
  PostNewStatisticsNewStatisticsIdApiForm,
} from '../../../../../auto_interfaces/신규통계컨트롤러';
import { useModal } from '../../../../../common/hooks/useModal';
import ChannelManagementModal from '../mod/ChannelManagementModal';
import InputNumberUc from '../../../../../common/component/fields/number/InputNumberUc';
import { formatThousandsKo } from '../../../../../common/utils/formater';

const RegisterChannelManagement = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  const { control, register, watch, setValue } =
    useFormContext<PostNewStatisticsApiForm>();

  const watchedAdList =
    useWatch({
      control,
      name: 'adList',
    }) || [];

  // 전체 채널 및 플랫폼 통합 조회
  const { data: getNewStatisticsChannelAll } = useGetNewStatisticsChannelAll();

  const {
    fields: adFields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: 'adList',
  });

  const [checkedChannelIndexes, setCheckedChannelIndexes] = useState<number[]>(
    [],
  );

  const handleToggleChannel = (index: number) => {
    setCheckedChannelIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const handleChannelManagementModal = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      className: 'my_modal modal_560',
      contents: <ChannelManagementModal depth={1} />,
      depth: 1,
      type: '',
    });
  };

  const handleAddChannel = () => {
    const firstChannel = getNewStatisticsChannelAll?.[0];
    const firstPlatform = firstChannel?.platforms?.[0];

    append({
      newStatisticsChannelId: firstChannel?.channelId ?? 0,
      subList: [
        {
          newStatisticsPlatformId: firstPlatform?.platformId ?? 0,
          price: 0,
        },
      ],
    });
  };

  // 선택 채널 삭제
  const handleDeleteCheckedChannels = () => {
    if (!checkedChannelIndexes.length) return;

    const sortedIndexes = [...checkedChannelIndexes].sort((a, b) => b - a);

    sortedIndexes.forEach((index) => remove(index));

    setCheckedChannelIndexes([]);
  };

  // 플랫폼 추가
  const handleAddPlatform = (channelIndex: number) => {
    const selectedChannelId =
      watchedAdList?.[channelIndex]?.newStatisticsChannelId;

    const selectedChannel = getNewStatisticsChannelAll?.find(
      (channel: GetNewStatisticsChannelAllForm) =>
        channel.channelId === Number(selectedChannelId),
    );

    const firstPlatformId = selectedChannel?.platforms?.[0]?.platformId ?? 0;

    const currentSubList = watchedAdList?.[channelIndex]?.subList || [];

    setValue(
      `adList.${channelIndex}.subList`,
      [
        ...currentSubList,
        {
          newStatisticsPlatformId: firstPlatformId,
          price: 0,
        },
      ],
      {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      },
    );
  };

  // 플랫폼 삭제
  const handleDeletePlatform = (
    channelIndex: number,
    platformIndex: number,
  ) => {
    const currentSubList = watchedAdList?.[channelIndex]?.subList || [];

    const nextSubList = currentSubList.filter(
      (_, index) => index !== platformIndex,
    );

    setValue(`adList.${channelIndex}.subList`, nextSubList, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const totalPrice = useMemo(() => {
    return watchedAdList.reduce((sum, channel) => {
      return (
        sum +
        (channel?.subList || []).reduce(
          (subSum, item) => subSum + (Number(item?.price) || 0),
          0,
        )
      );
    }, 0);
  }, [watchedAdList]);

  return (
    <>
      <div className="myaccordion_header">
        <h3 className="card_heading">광고비</h3>

        <div className="myaccordion_toolbar">
          <div className="frm_row">
            <button
              className="btn btn-light color-3 btn_xs h-30px ms-5px"
              type="button"
              onClick={handleAddChannel}
            >
              + 채널 추가
            </button>

            <button
              className="btn btn-danger btn_sm h-30px ms-5px"
              type="button"
              onClick={handleDeleteCheckedChannels}
            >
              - 채널 삭제
            </button>
          </div>
        </div>
      </div>

      <div className="myaccordion_content light">
        <div className="grid_2 maxw-1380px gap-20px mb-20px">
          {adFields.map((field, channelIndex) => {
            const subList = watchedAdList?.[channelIndex]?.subList || [];

            const channelTotal = subList.reduce(
              (sum, item) => sum + (Number(item.price) || 0),
              0,
            );

            const selectedChannelId =
              watchedAdList?.[channelIndex]?.newStatisticsChannelId;

            const selectedChannel = getNewStatisticsChannelAll?.find(
              (channel: GetNewStatisticsChannelAllForm) =>
                channel.channelId === Number(selectedChannelId),
            );

            const channelRegister = register(
              `adList.${channelIndex}.newStatisticsChannelId`,
              {
                valueAsNumber: true,
              },
            );

            return (
              <article className="ad_line_sec" key={field.id}>
                <div className="d-flex align-items-center justify-content-between mb-20px">
                  <div className="frm_row">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={checkedChannelIndexes.includes(channelIndex)}
                      onChange={() => handleToggleChannel(channelIndex)}
                    />
                    <label className="form-label frm_label w-fit ms-8px me-20px">
                      채널명
                    </label>

                    <select
                      className="form-select w-190px"
                      {...channelRegister}
                      onChange={(e) => {
                        channelRegister.onChange(e);

                        const selectedId = Number(e.target.value);

                        const selectedChannel =
                          getNewStatisticsChannelAll?.find(
                            (channel: GetNewStatisticsChannelAllForm) =>
                              channel.channelId === selectedId,
                          );

                        const firstPlatformId =
                          selectedChannel?.platforms?.[0]?.platformId ?? 0;

                        const currentSubList =
                          watchedAdList?.[channelIndex]?.subList || [];

                        currentSubList.forEach((_, platformIndex) => {
                          setValue(
                            `adList.${channelIndex}.subList.${platformIndex}.newStatisticsPlatformId`,
                            firstPlatformId,
                            {
                              shouldDirty: true,
                              shouldTouch: true,
                              shouldValidate: true,
                            },
                          );
                        });
                      }}
                    >
                      <option value={0}>선택</option>

                      {getNewStatisticsChannelAll?.map(
                        (item: GetNewStatisticsChannelAllForm) => (
                          <option key={item.channelId} value={item.channelId}>
                            {item.channelName}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  <button
                    className="btn btn-light color-3 btn_xs h-30px"
                    onClick={() => handleAddPlatform(channelIndex)}
                    type="button"
                  >
                    + 플랫폼 추가
                  </button>
                </div>

                <div className="table_scroll">
                  <table className="table table-bordered my_table mw-unset">
                    <tbody>
                      {subList.map((_, platformIndex) => {
                        const selectedPlatformId =
                          watchedAdList?.[channelIndex]?.subList?.[
                            platformIndex
                          ]?.newStatisticsPlatformId ?? 0;
                        return (
                          <tr
                            key={platformIndex}
                            className={
                              platformIndex === 0 ? 'borderline-top' : ''
                            }
                          >
                            <th>플랫폼</th>

                            <td className="px-5px">
                              <select
                                className="form-select"
                                value={selectedPlatformId}
                                onChange={(e) =>
                                  setValue(
                                    `adList.${channelIndex}.subList.${platformIndex}.newStatisticsPlatformId`,
                                    Number(e.target.value),
                                    {
                                      shouldDirty: true,
                                      shouldTouch: true,
                                      shouldValidate: true,
                                    },
                                  )
                                }
                              >
                                <option value={0}>선택</option>

                                {selectedChannel?.platforms?.map(
                                  (
                                    platform: GetNewStatisticsChannelAllFormPlatforms,
                                  ) => (
                                    <option
                                      key={platform.platformId}
                                      value={platform.platformId}
                                    >
                                      {platform.platformName}
                                    </option>
                                  ),
                                )}
                              </select>
                            </td>

                            <th>금액</th>

                            <td className="px-5px">
                              <div className="d-flex align-items-center gap-10px">
                                {/* <input
                                  type="number"
                                  className="form-control text-end"
                                  {...register(
                                    `adList.${channelIndex}.subList.${platformIndex}.price`,
                                    {
                                      valueAsNumber: true,
                                    },
                                  )}
                                /> */}
                                <InputNumberUc
                                  control={control}
                                  name={`adList.${channelIndex}.subList.${platformIndex}.price`}
                                />
                                <button
                                  className="btn btn-default p-0"
                                  onClick={() =>
                                    handleDeletePlatform(
                                      channelIndex,
                                      platformIndex,
                                    )
                                  }
                                  type="button"
                                >
                                  <img
                                    className="m-0"
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/btn_del_send2.png'
                                    }
                                    alt=""
                                  />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                      <tr>
                        <th
                          className="text-center sum"
                          colSpan={3}
                          style={{
                            backgroundColor: '#E5EAF9',
                          }}
                        >
                          합계
                        </th>

                        <td className="px-5px">
                          <input
                            type="text"
                            className="form-control text-end"
                            value={formatThousandsKo(channelTotal)}
                            readOnly
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </article>
            );
          })}
        </div>

        <div className="d-flex align-items-center gap-20px">
          <div className="total_result">
            <span>총 합계</span>
            <p className="point">
              <b>{totalPrice.toLocaleString()}</b> 원
            </p>
          </div>

          <button
            className="btn btn-primary color-3 w-90px btn_md"
            onClick={handleChannelManagementModal}
            type="button"
          >
            채널관리
          </button>
        </div>
      </div>
    </>
  );
};

export default RegisterChannelManagement;
