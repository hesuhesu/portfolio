import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useDeleteCallHistoryCallHistoryId } from '../hooks/useDeleteCallHistoryCallHistoryId';
import { usePatchCallHistory } from '../hooks/usePatchCallHistory';
import { usePatchCallHistoryCallHistoryIdPhoneNumber } from '../hooks/usePatchCallHistoryCallHistoryIdPhoneNumber';
import SelectCustomer from '../mod/SelectCustomer';

/*
incoming-ringing: 수신 벨 울림
incoming-connected: 수신 통화 중
incoming-missed: 부재중 전화
outgoing-dialing: 발신 중 (상대 벨 울림)
outgoing-connected: 발신 통화 중
ended: 종료됨
failed: 실패
busy: 통화 중 (상대방)
unknown: 알 수 없음
* */

const List = ({
  list,
  setList,
}: {
  list: any[];
  setList: React.Dispatch<React.SetStateAction<any[]>>;
}) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: deleteCallHistoryCallHistoryId } =
    useDeleteCallHistoryCallHistoryId(); // 통화 기록 삭제
  const { mutate: patchCallHistory } = usePatchCallHistory(); // 통화 기록 상태 수정
  const { mutate: patchCallHistoryCallHistoryIdPhoneNumber } =
    usePatchCallHistoryCallHistoryIdPhoneNumber(); // 통화기록 - 고객전화 연결

  const handleDelete = (item: any) => {
    // deleteCallHistoryCallHistoryId(callHistoryId);
    handleModal({
      isOpen: true,
      title: '통화 기록 삭제',
      contents: '정말로 이 통화 기록을 삭제하시겠습니까?',
      type: 'warning',
      callback: () => {
        const newList = list?.filter((i) => i !== item);
        setList(newList);
        // sessionStorage.setItem('recentEvents', JSON.stringify(newList));
      },
    });
  };

  const handleDetail = (item: any) => {
    console.log('item : ', item?.phoneNumberInfo?.length);
    if (item?.phoneNumberInfo?.length >= 2) {
      handleModal({
        isOpen: true,
        noHeader: true,
        className: 'my_modal',
        modalSize: 'md',
        contents: <SelectCustomer data={item} />,
        type: '',
      });
      return;
    } else if (item?.phoneNumberInfo?.length === 1) {
      handleModal({
        isOpen: true,
        title: '고객 정보 이동',
        contents: `이름 : "${item?.phoneNumberInfo?.[0]?.customerInfo?.name}"\n 전화번호 타입 : "${item?.phoneNumberInfo?.[0]?.phoneType ? item?.phoneNumberInfo?.[0]?.phoneType : '-'}" / 고객 상세 정보로 이동하시겠습니까?`,
        type: 'warning',
        depth: 2,
        callback: () => {
          // patchCallHistoryCallHistoryIdPhoneNumber(
          //   {
          //     ...item,
          //     customerPhoneNumberId:
          //       item?.phoneNumberInfo?.[0]?.customerPhoneNumberId,
          //   },
          //   {
          //     onSuccess: (res: any) => {
          //       if (String(res?.data?.code) === '0000') {
          //         goToNavigation(
          //           `customer/management/${item?.phoneNumberInfo?.[0]?.customerInfo?.customerId}`,
          //           {},
          //           true,
          //         );
          //         return;
          //       }
          //     },
          //   },
          // );
          goToNavigation(
            `customer/management/${item?.phoneNumberInfo?.[0]?.customerInfo?.customerId}`,
            {},
            true,
          );
        },
      });
    }
  };

  const handleRegisterCustomer = (item: any) => {
    handleModal({
      isOpen: true,
      title: '고객 등록',
      contents: `${item?.phoneNumber} 번호로 고객 등록 하시겠습니까?`,
      type: 'warning',
      callback: () => {
        patchCallHistoryCallHistoryIdPhoneNumber(item, {
          onSuccess: (res: any) => {
            if (String(res?.data?.code) === '0000') {
              goToNavigation(
                'customer/register',
                { phoneNumber: item?.phoneNumber },
                true,
              );
              return;
            }
          },
        });
      },
    });
  };

  return (
    <ul className="list_phonebars">
      {list?.map((item: any) => (
        <li
          className={
            item.callStatus === 'SEND_END' || item.callStatus === 'RECEIVE_END'
              ? 'dark'
              : ''
          }
          style={{ cursor: 'pointer' }}
          onClick={() => handleDetail(item)}
        >
          {' '}
          {/** default 는 red 아니면 dark 추가 */}
          <button
            className="btn btn-default p-0 float-end"
            onClick={() => handleDelete(item)}
          >
            <img
              className="m-0"
              src={
                process.env.PUBLIC_URL + '/assets/icons/icon-del-phonebar.png'
              }
              alt=""
            />
          </button>
          <div className="phonebar_body">
            <div className="d-flex align-items-center">
              {/** default 는 red 아니면 dark 로 변경 */}
              <img
                src={
                  process.env.PUBLIC_URL +
                  `/assets/icons/icon-phone-${
                    item.callStatus === 'SEND_END' ||
                    item.callStatus === 'RECEIVE_END'
                      ? 'black'
                      : 'red'
                  }.png`
                }
                alt=""
              />
              <div className="phonebar_content">
                <div></div>
                {/* <div>{item?.eventId}</div> */}
                <div>
                  {item?.phoneNumberInfo?.length === 0 || !item?.phoneNumberInfo
                    ? '미등록번호'
                    : item?.phoneNumberInfo?.length === 1
                      ? item?.phoneNumberInfo[0]?.customerInfo?.name
                      : '다중등록번호'}
                </div>
                <div>
                  {/* {item?.phoneNumber
                    ? item?.phoneNumber + ' (' + item?.callStatus + ')'
                    : '-'} */}
                  {item?.phoneNumber ? item?.phoneNumber : '-'}
                </div>
              </div>
            </div>
            {(!item?.phoneNumberInfo ||
              item?.phoneNumberInfo?.length === 0) && (
              <button
                className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px"
                onClick={() => handleRegisterCustomer(item)}
              >
                등록
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default List;
