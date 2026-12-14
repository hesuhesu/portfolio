import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import { useModal } from '../../../../../common/hooks/useModal';
import usePatchCustomerMemo from '../hooks/usePatchCustomerMemo';
import usePostCustomerMemo from '../hooks/usePostCustomerMemo';

type Props = {
  remarks: string | null | undefined;
  editMemo?: {
    memoId?: number;
    date?: string | null;
    memo?: string | null;
  } | null;
  onCancelEdit?: () => void;
};

export default function Memo({
  remarks,
  editMemo = null,
  onCancelEdit,
}: Props) {
  const todayDate = dayjs().format('YYYY-MM-DD');
  const { id } = useParams();
  const { handleModal } = useModal();
  const { mutate: saveMemo, isPending } = usePostCustomerMemo();
  const { mutate: patchMemo, isPending: isPatchPending } =
    usePatchCustomerMemo();
  const isEditMode = !!editMemo?.memoId;

  const [date, setDate] = useState('');
  const [memo, setMemo] = useState(remarks ?? '');
  const closeMemoForm = () => {
    onCancelEdit?.();
  };

  useEffect(() => {
    if (isEditMode) {
      setDate(editMemo?.date ?? '');
      setMemo(editMemo?.memo ?? '');
      return;
    }
    setDate(todayDate);
    setMemo(remarks ?? '');
  }, [remarks, isEditMode, editMemo?.date, editMemo?.memo, todayDate]);

  const handleSave = () => {
    const customerId = Number(id ?? 0);
    if (!id || !Number.isFinite(customerId) || customerId <= 0) {
      handleModal({
        isOpen: true,
        title: '메모 저장',
        contents: '고객 정보를 확인할 수 없습니다.',
        type: 'error',
      });
      return;
    }
    if (!date) {
      handleModal({
        isOpen: true,
        title: '메모 저장',
        contents: '일자를 입력해주세요.',
        type: 'error',
      });
      return;
    }
    if (!memo.trim()) {
      handleModal({
        isOpen: true,
        title: '메모 저장',
        contents: '메모를 입력해주세요.',
        type: 'error',
      });
      return;
    }
    if (isEditMode && editMemo?.memoId) {
      patchMemo(
        {
          memoId: editMemo.memoId,
          date,
          memo: memo.trim(),
        },
        {
          onSuccess: (res) => {
            // 저장 성공 시 메모 폼 닫기
            if (String(res?.data?.code) === '0000') {
              closeMemoForm();
            }
          },
        },
      );
      return;
    }
    saveMemo(
      { date, memo: memo.trim() },
      {
        onSuccess: (res) => {
          // 저장 성공 시 메모 폼 닫기
          if (String(res?.data?.code) === '0000') {
            closeMemoForm();
          }
        },
      },
    );
  };

  const handleCancel = () => {
    if (isEditMode) {
      onCancelEdit?.();
      return;
    }
    setMemo(remarks ?? '');
    setDate(todayDate);
  };

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px">기본정보</h3>

        <table className="table table-bordered my_table mw-unset mb-0 memo-basic-info-table">
          <colgroup>
            <col style={{ width: '140px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">
                일자<span className="text-danger">*</span>
              </th>
              <td>
                <SingleDatepicker
                  format="date"
                  value={date}
                  onChange={(value) => setDate(value ?? '')}
                  wrapperClassName="w-100"
                  className={`w-100 memo-basic-info-date${!date ? ' memo-basic-info-date--empty' : ''}`}
                />
              </td>
            </tr>
            <tr className="memo-basic-info__memo-row">
              <th scope="row" className="align-top">
                메모<span className="text-danger">*</span>
              </th>
              <td>
                <textarea
                  className="form-control"
                  rows={6}
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className="d-flex justify-content-end mt-20px">
          <button
            type="button"
            className="btn btn-primary color-3 me-10px"
            onClick={handleSave}
            disabled={isPending || isPatchPending}
          >
            저장
          </button>
          <button
            type="button"
            className="btn btn-light color-4"
            onClick={handleCancel}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
