import { useAtomValue } from 'jotai';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { franchiseIdAtom, franchiseNameAtom } from '../../../../state';
import { useDeleteCallHistoryCallHistoryId } from '../hooks/useDeleteCallHistoryCallHistoryId';
import { usePatchCallHistory } from '../hooks/usePatchCallHistory';
import { usePatchCallHistoryCallHistoryIdPhoneNumber } from '../hooks/usePatchCallHistoryCallHistoryIdPhoneNumber';
import SelectCustomer from '../mod/SelectCustomer';
import {
  formatCidCustomerLabel,
  isCustomerLookupPending,
} from '../utils/callEventProcessing';
import { useEffect } from 'react';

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

// const dummyCallData = [
//   {
//     callStatus: 'SEND_END', // 발신 종료
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-1234-5678',
//     phoneNumberInfo: [
//       {
//         customerInfo: {
//           name: '김지훈',
//           customerId: 101,
//         },
//         customerPhoneNumberId: 1,
//         phoneType: '모바일',
//       },
//     ],
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터센터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '센터센터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '더미데이터센터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
//   {
//     callStatus: 'incoming-missed', // 부재중 전화
//     franchiseTxt: '강남 센터',
//     franchiseName: '더미데이터',
//     phoneNumber: '010-9876-5432',
//     phoneNumberInfo: [], // 미등록번호
//   },
// ];

const List = ({
  list,
  setList,
}: {
  list: any[];
  setList: React.Dispatch<React.SetStateAction<any[]>>;
}) => {
  const franchiseName = useAtomValue(franchiseNameAtom);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: deleteCallHistoryCallHistoryId } =
    useDeleteCallHistoryCallHistoryId(); // 통화 기록 삭제
  const { mutate: patchCallHistory } = usePatchCallHistory(); // 통화 기록 상태 수정
  const { mutate: patchCallHistoryCallHistoryIdPhoneNumber } =
    usePatchCallHistoryCallHistoryIdPhoneNumber(); // 통화기록 - 고객전화 연결

  // const [dummyData, setDummyData] = useState<any[]>(dummyCallData);

  useEffect(() => {
    if (list && list.length > 0) {
      console.log('List list 변경 : ', list);
    }
  }, [list]);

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
        contents: `이름 : "${item?.phoneNumberInfo?.[0]?.customerInfo?.customerAlias || item?.phoneNumberInfo?.[0]?.customerInfo?.name}"\n 전화번호 타입 : "${item?.phoneNumberInfo?.[0]?.phoneType ? item?.phoneNumberInfo?.[0]?.phoneType : '-'}" / 고객 상세 정보로 이동하시겠습니까?`,
        type: 'warning',
        depth: 2,
        callback: () => {
          patchCallHistoryCallHistoryIdPhoneNumber(
            {
              ...item,
              customerPhoneNumberId:
                item?.phoneNumberInfo?.[0]?.customerPhoneNumberId,
            },
            {
              onSuccess: (res: any) => {
                if (String(res?.data?.code) === '0000') {
                  goToNavigation(
                    `customer/management/${item?.phoneNumberInfo?.[0]?.customerInfo?.customerId}`,
                    {},
                    true,
                  );
                  return;
                }
              },
            },
          );
          // goToNavigation(
          //   `customer/management/${item?.phoneNumberInfo?.[0]?.customerInfo?.customerId}`,
          //   {},
          //   true,
          // );
        },
      });
    }
  };

  const handleRegisterCustomer = (item: any) => {
    // 목록 필터와 동일: franchiseTxt 없거나 비어 있으면 조회 실패로 보고 등록 허용
    const itemFranchise = item?.franchiseTxt;
    const hasOtherFranchise =
      !!itemFranchise && itemFranchise !== franchiseName;
    if (hasOtherFranchise) {
      handleModal({
        isOpen: true,
        title: '고객 등록 불가',
        contents: `"${franchiseName}" 프랜차이즈에서는\n"${itemFranchise}" 프랜차이즈의 고객을 등록할 수 없습니다.`,
        type: 'error',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '고객 등록',
      contents: `${item?.phoneNumber} 번호로 고객 등록 하시겠습니까?`,
      type: 'warning',
      callback: () => {
        // patchCallHistoryCallHistoryIdPhoneNumber(item, {
        //   onSuccess: (res: any) => {
        //     if (String(res?.data?.code) === '0000') {
        //       goToNavigation(
        //         'customer/register',
        //         { phoneNumber: item?.phoneNumber },
        //         true,
        //       );
        //       return;
        //     }
        //   },
        // });
        goToNavigation(
          'customer/register',
          { phoneNumber: item?.phoneNumber },
          true,
        );
      },
    });
  };

  /*
  div.card.foncard.blue {
  background-color: #e5f1f9;
  border: 1px solid #609aff;
  border-radius: 8px;
}

div.card.foncard.red {
  background-color: #fdeaea;
  border: 1px solid #ee5454;
  border-radius: 8px;
}

div.card.foncard.lightblue {
  background-color: #f4feff;
  border: 1px solid #00b5cb;
  border-radius: 8px;
}
  * */
  // atom 미준비 시 Header와 동일하게 localStorage franchiseId로 필터 (빈 atom이면 전부 숨김 방지)
  const storedFranchiseIdRaw = localStorage.getItem('franchiseId');
  const storedFranchiseId =
    storedFranchiseIdRaw != null && storedFranchiseIdRaw !== ''
      ? Number(storedFranchiseIdRaw)
      : null;
  const effectiveFranchiseId =
    franchiseId != null
      ? Number(franchiseId)
      : Number.isFinite(storedFranchiseId as number)
        ? (storedFranchiseId as number)
        : null;

  const ACTIVE_CALL_STATUSES = new Set([
    'RECEIVE_WAITING',
    'RECEIVE_ING',
    'SEND_WAITING',
    'SEND_ING',
    'ON_CALL',
  ]);
  // 부재중도 잠정 표시 — BE franchise 미확정/불일치 시 조회중 카드가 사라지지 않게
  const PROVISIONAL_CALL_STATUSES = new Set([
    ...ACTIVE_CALL_STATUSES,
    'RECEIVE_MISS',
    'SEND_MISS',
  ]);

  const visibleItems =
    list?.filter((item: any) => {
      const nameMatch =
        !!item?.franchiseTxt &&
        !!franchiseName &&
        item.franchiseTxt === franchiseName;
      const idMatch =
        item?.franchiseId != null &&
        effectiveFranchiseId != null &&
        Number(item.franchiseId) === Number(effectiveFranchiseId);
      // 벨/통화중/부재중인데 센터 미확정이면 현재 선택 센터 기준으로 잠정 표시
      const provisionalActive =
        !item?.franchiseTxt &&
        PROVISIONAL_CALL_STATUSES.has(item?.callStatus) &&
        (effectiveFranchiseId != null || !!franchiseName);
      return nameMatch || idMatch || provisionalActive;
    }) ?? [];

  return (
    <ul className="list_phonebars call_bottom">
      {visibleItems.map((item: any) => {
        return (
          <li
            className={
              // 종료: 초록 | 부재중: 빨강 | 상대 통화중(busy): 주황 | 그 외: 파랑
              item.callStatus === 'SEND_END' ||
              item.callStatus === 'RECEIVE_END'
                ? 'li-green'
                : item.callStatus === 'RECEIVE_MISS' ||
                    item.callStatus === 'SEND_MISS'
                  ? 'li-red'
                  : item.callStatus === 'ON_CALL'
                    ? 'li-orange'
                    : 'li-blue'
            }
            style={{ cursor: 'pointer' }}
            onClick={() => handleDetail(item)}
          >
            {' '}
            {/** default 는 red 아니면 dark 추가 */}
            <button
              className="btn btn-default p-0 float-end"
              onClick={(e) => {
                e.stopPropagation(); // li 클릭 이벤트 전파 방지
                handleDelete(item);
              }}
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
                {/* <img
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
                /> */}
                <img
                  src={
                    process.env.PUBLIC_URL +
                    `/assets/icons/icon_call${
                      item.callStatus === 'SEND_END' ||
                      item.callStatus === 'RECEIVE_END'
                        ? 3
                        : item?.callStatus === 'RECEIVE_MISS' ||
                            item?.callStatus === 'SEND_MISS'
                          ? 2
                          : 1
                    }.svg`
                  }
                  alt=""
                />
                <div className="phonebar_content">
                  <div></div>
                  {/* <div>{item?.eventId}</div> */}
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: '800',
                      fontFamily: 'pretendard',
                    }}
                  >
                    [
                    {item?.franchiseTxt
                      ? item.franchiseTxt.replace(/센터$/, '')
                      : '-'}
                    ]{formatCidCustomerLabel(item?.phoneNumberInfo)}
                  </div>
                  <div>
                    {/* {item?.phoneNumber
                    ? item?.phoneNumber + ' (' + item?.callStatus + ')'
                    : '-'} */}
                    {item?.phoneNumber ? item?.phoneNumber : '-'}
                  </div>
                </div>
              </div>
              {!isCustomerLookupPending(item?.phoneNumberInfo) &&
                Array.isArray(item?.phoneNumberInfo) &&
                item.phoneNumberInfo.length === 0 && (
                  <button
                    className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px"
                    onClick={() => handleRegisterCustomer(item)}
                  >
                    등록
                  </button>
                )}
            </div>
          </li>
        );
      })}
      {/* 
      {dummyData?.map((item: any) => (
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
          <button
            className="btn btn-default p-0 float-end"
            onClick={(e) => {
              e.stopPropagation(); // li 클릭 이벤트 전파 방지
              setDummyData(dummyData.filter((i) => i !== item));
            }}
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
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: '800',
                    fontFamily: 'pretendard',
                  }}
                >
                  [
                  {item?.franchiseTxt
                    ? item.franchiseTxt.replace(/센터$/, '')
                    : '-'}
                  ]
                  {item?.phoneNumberInfo?.length === 0 || !item?.phoneNumberInfo
                    ? '미등록'
                    : item?.phoneNumberInfo?.length === 1
                      ? item?.phoneNumberInfo[0]?.customerInfo?.name
                      : '다중등록'}
                </div>
                <div>{item?.phoneNumber ? item?.phoneNumber : '-'}</div>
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
      ))} */}
    </ul>
  );
};

export default List;
