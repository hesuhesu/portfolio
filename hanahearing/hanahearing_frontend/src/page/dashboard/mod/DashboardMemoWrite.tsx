import { Modal } from 'react-bootstrap';
import type { Dispatch, SetStateAction } from 'react';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import SingleDatepicker from '../../../common/component/datepicker/SingleDatepicker';
import { useModal } from '../../../common/hooks/useModal';
import ScheduleCustomerSearch from '../../schedule/mod/ScheduleCustomerSearch';
import { PostMainpageCalendarApiForm } from '../interface';
import usePostDashboardCustomerMemo from '../hooks/usePostDashboardCustomerMemo';

type Props = {
  searchParams: PostMainpageCalendarApiForm;
  setSearchParams: Dispatch<SetStateAction<PostMainpageCalendarApiForm>>;
  franchiseId: number | null;
  selectfranchiseName: string;
  /** 클릭한 슬롯 날짜 YYYY-MM-DD */
  initialDateStr: string;
};

/** 대시보드 08시 이전(메모) 슬롯 클릭 시 — 일정 예약 모달과 동일 레이아웃, 메모 입력만 */
const DashboardMemoWrite = ({
  searchParams,
  setSearchParams,
  franchiseId,
  selectfranchiseName,
  initialDateStr,
}: Props) => {
  const { handleModal, resetModal } = useModal();
  const [customerName, setCustomerName] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    null,
  );
  const [date, setDate] = useState('');
  const [memoText, setMemoText] = useState('');

  const onModalClosed = () => {
    setSearchParams({ ...searchParams, renderKey: !searchParams.renderKey });
  };

  const { mutate: postMemo, isPending } = usePostDashboardCustomerMemo({
    onAfterSuccess: onModalClosed,
  });

  useEffect(() => {
    const d = dayjs(initialDateStr);
    setDate(
      d.isValid() ? d.format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
    );
  }, [initialDateStr]);

  const handleAddCustomer = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <ScheduleCustomerSearch
          franchiseId={franchiseId}
          selectCustomerId={selectedCustomerId ?? 0}
          setSelectCustomer={(customer) => {
            setCustomerName(customer?.name ?? '');
            setSelectedCustomerId(customer?.customerId ?? null);
          }}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const handleSave = () => {
    const cid = selectedCustomerId ?? 0;
    if (!cid) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '고객을 선택해주세요.',
        depth: 2,
      });
      return;
    }
    if (!date?.trim()) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '일자를 입력해주세요.',
        depth: 2,
      });
      return;
    }
    if (!memoText.trim()) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '메모를 입력해주세요.',
        depth: 2,
      });
      return;
    }
    const fid = franchiseId ?? 0;
    if (!fid) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '가맹점을 선택해주세요.',
        depth: 2,
      });
      return;
    }
    postMemo({
      customerId: cid,
      franchiseId: fid,
      date: date.trim(),
      memo: memoText.trim(),
    });
  };

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>메모</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_stats">기본정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '110px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>고객 이름</th>
                <td className="p-4px">
                  <div className="d-flex">
                    <input
                      type="text"
                      className="form-control pointer"
                      readOnly
                      value={customerName}
                      onClick={handleAddCustomer}
                    />
                    <button
                      type="button"
                      className="btn btn-success color-2 w-80px btn_sm ms-5px"
                      onClick={handleAddCustomer}
                    >
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon_search.svg'
                        }
                        alt=""
                      />
                      검색
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>대상 센터</th>
                <td className="p-4px">
                  <input
                    type="text"
                    className="form-control"
                    disabled
                    value={selectfranchiseName}
                  />
                </td>
              </tr>
              <tr>
                <th>일자</th>
                <td className="p-5px">
                  <SingleDatepicker
                    format="date"
                    value={date}
                    onChange={(v) => setDate(v ?? '')}
                    wrapperClassName="w-100"
                    className="form-control w-100"
                    showIcon
                  />
                </td>
              </tr>
              <tr>
                <th>메모</th>
                <td className="p-4px">
                  <textarea
                    className="form-control h-76px"
                    rows={3}
                    value={memoText}
                    onChange={(e) => setMemoText(e.target.value)}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer className="d-flex justify-content-end">
        <div className="d-flex align-items-center m-0">
          <button
            type="button"
            className="btn btn-primary color-3 btn_sm w-60px"
            disabled={isPending}
            onClick={handleSave}
          >
            저장
          </button>
          <button
            type="button"
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={() => resetModal(1)}
          >
            취소
          </button>
        </div>
      </Modal.Footer>
    </>
  );
};

export default DashboardMemoWrite;
