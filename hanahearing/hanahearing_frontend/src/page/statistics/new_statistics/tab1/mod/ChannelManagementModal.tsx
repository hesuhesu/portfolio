import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useGetNewStatisticsChannel } from '../../../../../auto_hooks/신규통계채널관리/useGetNewStatisticsChannel';
import { useGetNewStatisticsPlatform } from '../../../../../auto_hooks/신규통계플랫폼관리/useGetNewStatisticsPlatform';
import {
  GetNewStatisticsChannelFormList,
  DeleteNewStatisticsChannelChannelIdApiForm,
} from '../../../../../auto_interfaces/신규통계채널관리';
import { GetNewStatisticsPlatformFormList } from '../../../../../auto_interfaces/신규통계플랫폼관리';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePostNewStatisticsChannel } from '../../../../../auto_hooks/신규통계채널관리/usePostNewStatisticsChannel';
import { usePostNewStatisticsPlatform } from '../../../../../auto_hooks/신규통계플랫폼관리/usePostNewStatisticsPlatform';
import { usePostNewStatisticsPlatformPlatformId } from '../../../../../auto_hooks/신규통계플랫폼관리/usePostNewStatisticsPlatformPlatformId';
import { usePostNewStatisticsChannelChannelId } from '../../../../../auto_hooks/신규통계채널관리/usePostNewStatisticsChannelChannelId';
import { useDeleteNewStatisticsPlatformPlatformId } from '../../../../../auto_hooks/신규통계플랫폼관리/useDeleteNewStatisticsPlatformPlatformId';
import { useDeleteNewStatisticsChannelChannelId } from '../../../../../auto_hooks/신규통계채널관리/useDeleteNewStatisticsChannelChannelId';

const ChannelManagementModal = ({ depth }: { depth: number }) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const [mode, setMode] = useState<
    'register-channel' | 'register-platform' | ''
  >('');

  const [selectChannel, setSelectChannel] =
    useState<GetNewStatisticsChannelFormList | null>(null);
  const [selectPlatform, setSelectPlatform] =
    useState<GetNewStatisticsPlatformFormList | null>(null);

  const [registerText, setRegisterText] = useState<string>('');
  const [modifyText, setModifyText] = useState<string>('');

  // 전체 채널 조회
  const { data: getNewStatisticsChannel } = useGetNewStatisticsChannel();
  // 선택한 채널 플랫폼 조회
  const { data: getNewStatisticsPlatform } = useGetNewStatisticsPlatform({
    channelId: selectChannel?.newStatisticsChannelId ?? null,
  });
  // 채널 등록
  const { mutate: postNewStatisticsChannel } = usePostNewStatisticsChannel();
  // 채널 수정
  const { mutate: postNewStatisticsChannelChannelId } =
    usePostNewStatisticsChannelChannelId();
  // 채널 삭제
  const { mutate: deleteNewStatisticsChannelChannelId } =
    useDeleteNewStatisticsChannelChannelId();

  // 플랫폼 등록
  const { mutate: postNewStatisticsPlatform } = usePostNewStatisticsPlatform();
  // 플랫폼 수정
  const { mutate: postNewStatisticsPlatformPlatformId } =
    usePostNewStatisticsPlatformPlatformId();
  // 플랫폼 삭제
  const { mutate: deleteNewStatisticsPlatformPlatformId } =
    useDeleteNewStatisticsPlatformPlatformId();

  // 삭제하기 채널 / 플랫폼 통합
  const handleDelete = () => {
    if (!selectChannel && !selectPlatform) {
      handleModal({
        isOpen: true,
        contents: '채널 또는 플랫폼을 선택해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    if (selectPlatform) {
      handleModal({
        isOpen: true,
        contents: '플랫폼을 삭제하시겠습니까?',
        type: 'warning',
        depth: depth + 1,
        callback: () => {
          deleteNewStatisticsPlatformPlatformId(
            {
              platformId: Number(selectPlatform.newStatisticsPlatformId),
            },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000') {
                  setSelectPlatform(null);
                  setModifyText(selectChannel?.name ?? '');
                  setMode('');
                }
              },
            },
          );
        },
      });
    } else if (selectChannel) {
      handleModal({
        isOpen: true,
        contents:
          '채널을 삭제하시겠습니까? 채널 삭제 시 해당 채널에 등록된 플랫폼도 함께 삭제됩니다.',
        type: 'warning',
        depth: depth + 1,
        callback: () => {
          deleteNewStatisticsChannelChannelId(
            {
              channelId: Number(selectChannel.newStatisticsChannelId),
            },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000') {
                  setSelectChannel(null);
                  setSelectPlatform(null);
                  setModifyText('');
                  setMode('');
                }
              },
            },
          );
        },
      });
    }
  };

  // 수정하기 채널 / 플랫폼 통합
  const handleModify = () => {
    if (selectPlatform) {
      postNewStatisticsPlatformPlatformId({
        platformId: selectPlatform.newStatisticsPlatformId,
        name: modifyText,
        newStatisticsChannelId: selectPlatform.newStatisticsChannelId,
      });
      return;
    }

    if (selectChannel) {
      postNewStatisticsChannelChannelId({
        channelId: selectChannel.newStatisticsChannelId,
        name: modifyText,
      });
    }
  };

  // 등록하기 채널 / 플랫폼 통합
  const handleRegister = () => {
    if (mode === 'register-channel') {
      postNewStatisticsChannel(
        { name: registerText },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000') {
              setRegisterText('');
              setMode('');
            }
          },
        },
      );
    } else if (mode === 'register-platform' && selectChannel) {
      postNewStatisticsPlatform(
        {
          name: registerText,
          newStatisticsChannelId: selectChannel.newStatisticsChannelId,
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000') {
              setRegisterText('');
              setMode('');
            }
          },
        },
      );
    }
  };

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>채널/플랫폼 관리</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_heading mb-15px color-000 f-15">채널 목록</div>
        <div className="channel_list_wrap">
          <ul className="channel_list_ul">
            {getNewStatisticsChannel?.list?.map(
              (i: GetNewStatisticsChannelFormList, index: number) => (
                <li
                  className={`channel_item ${selectChannel?.newStatisticsChannelId === i.newStatisticsChannelId ? 'active' : ''}`}
                  key={`source-channel-${index}`}
                  onClick={() => {
                    if (selectChannel === i) {
                      setSelectChannel(null);
                      setSelectPlatform(null);
                      setModifyText('');
                      return;
                    }
                    setMode('');
                    setSelectChannel(i);
                    setModifyText(i.name);
                  }}
                >
                  {i.name}
                </li>
              ),
            )}
          </ul>
          <button className="btn btn-light color-3 btn_md channel_list_btn">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/channel_mov.svg'}
              className=""
              alt=""
            />
          </button>
          <ul className="channel_list_ul">
            {getNewStatisticsPlatform?.list?.map(
              (i: GetNewStatisticsPlatformFormList, index: number) => (
                <li
                  className={`channel_item ${selectPlatform?.newStatisticsPlatformId === i.newStatisticsPlatformId ? 'active' : ''}`}
                  key={`target-platform-${index}`}
                  onClick={() => {
                    if (selectPlatform === i) {
                      setSelectPlatform(null);
                      setModifyText(selectChannel?.name ?? '');
                      return;
                    }
                    setMode('');
                    setSelectPlatform(i);
                    setModifyText(i.name);
                  }}
                >
                  {i.name}
                </li>
              ),
            )}
          </ul>
        </div>

        {(selectChannel || selectPlatform) &&
          mode !== 'register-platform' &&
          mode !== 'register-channel' && (
            <>
              <div className="table_heading mt-20px mb-15px color-000 f-15">
                이름변경/삭제
              </div>
              <div className="table_scroll">
                <table className="table table-bordered my_table mw-unset">
                  <colgroup>
                    <col style={{ width: '100px' }} />
                    <col style={{ width: '31.25%' }} />
                    <col style={{ width: '100px' }} />
                    <col style={{ width: '31.25%' }} />
                  </colgroup>
                  <tbody>
                    <tr className="borderline-top">
                      <th>구분</th>
                      <td className="px-5px">
                        <input
                          type="text"
                          className="form-control"
                          value={selectPlatform ? '플랫폼' : '채널'}
                          readOnly
                        />
                      </td>
                      <th>{selectPlatform ? '플랫폼' : '채널'} 명</th>
                      <td className="px-5px">
                        <input
                          type="text"
                          className="form-control"
                          value={modifyText}
                          onChange={(e) => setModifyText(e.target.value)}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        {mode === 'register-channel' || mode === 'register-platform' ? (
          <>
            <div className="table_heading mt-20px mb-15px color-000 f-15">
              채널/플랫폼 추가
            </div>
            <div className="table_scroll">
              <table className="table table-bordered my_table mw-unset">
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '31.25%' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '31.25%' }} />
                </colgroup>
                <tbody>
                  <tr className="borderline-top">
                    <th>구분</th>
                    <td className="px-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={mode === 'register-channel' ? '채널' : '플랫폼'}
                        readOnly
                      />
                    </td>
                    <th>
                      {mode === 'register-channel' ? '채널' : '플랫폼'} 명
                    </th>
                    <td className="px-5px">
                      <input
                        type="text"
                        className="form-control"
                        value={registerText}
                        onChange={(e) => setRegisterText(e.target.value)}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </Modal.Body>
      <Modal.Footer className="mod_footer_c justify-content-between">
        <div className="d-flex align-items-center ">
          <button
            className="btn btn-light color-3 btn_xs h-30px"
            onClick={() => setMode('register-channel')}
          >
            + 채널 추가
          </button>
          <button
            className="btn btn-light color-3 btn_xs h-30px ms-8px"
            onClick={() => {
              if (!selectChannel) {
                handleModal({
                  isOpen: true,
                  contents: '채널을 선택해주세요.',
                  type: 'alert',
                  depth: depth + 1,
                });
                return;
              }
              setMode('register-platform');
            }}
          >
            + 플랫폼 추가
          </button>
        </div>
        {(selectChannel || selectPlatform) &&
        mode !== 'register-channel' &&
        mode !== 'register-platform' ? (
          <div className="d-flex align-items-center ">
            <button
              className="btn btn-danger color-4 w-54px btn_xs"
              onClick={handleDelete}
            >
              삭제
            </button>
            <button
              className="btn btn-primary color-3 btn_xs w-54px h-30px ms-8px"
              onClick={handleModify}
            >
              저장
            </button>
          </div>
        ) : null}
        {mode === 'register-channel' || mode === 'register-platform' ? (
          <div className="d-flex align-items-center ">
            <button
              className="btn btn-primary color-3 btn_xs w-54px h-30px ms-8px"
              onClick={handleRegister}
            >
              저장
            </button>
          </div>
        ) : null}
      </Modal.Footer>
    </>
  );
};

export default ChannelManagementModal;
