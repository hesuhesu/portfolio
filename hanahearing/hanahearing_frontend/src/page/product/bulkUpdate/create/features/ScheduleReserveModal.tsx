import dayjs from 'dayjs';
import Modal from 'react-bootstrap/Modal';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import { useModal } from '../../../../../common/hooks/useModal';
import {
  BulkUpdateScheduleFields,
  getScheduleFormValidationError,
} from '../../interface/schedule';

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '10', '20', '30', '40', '50'];

export type ScheduleReserveForm = BulkUpdateScheduleFields;

interface Props {
  show: boolean;
  form: ScheduleReserveForm;
  onChange: (patch: Partial<ScheduleReserveForm>) => void;
  onClose: () => void;
  onSave: () => void;
  isPending?: boolean;
}

/** 일괄적용 예약 모달 (1회 예약 일시 → SCHEDULED, 설명은 본문에서 입력) */
export default function ScheduleReserveModal({
  show,
  form,
  onChange,
  onClose,
  onSave,
  isPending,
}: Props) {
  const { handleModal } = useModal();

  // 저장 전 미래시점 검증 — depth 2로 예약 모달 위에 에러 표시
  const handleSave = () => {
    const scheduleError = getScheduleFormValidationError(form);
    if (scheduleError) {
      handleModal({
        isOpen: true,
        type: 'error',
        depth: 2,
        contents: scheduleError,
      });
      return;
    }
    onSave();
  };

  return (
    <Modal
      className="my_modal modal_490"
      size="md"
      show={show}
      onHide={onClose}
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>일괄적용 예약</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_heading mb-15px color-000 f-15">예약 정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '120px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>예약 일시</th>
                <td className="py-10px">
                  <div className="d-flex flex-row align-items-center">
                    <SingleDatepicker
                      wrapperClassName="w-135px"
                      value={form.scheduleDate}
                      onChange={(date) =>
                        onChange({
                          scheduleDate: date
                            ? dayjs(date).format('YYYY-MM-DD')
                            : '',
                        })
                      }
                    />
                    <select
                      className="form-select w-80px ms-10px"
                      value={form.scheduleHour}
                      onChange={(e) =>
                        onChange({ scheduleHour: e.target.value })
                      }
                    >
                      {HOURS.map((h) => (
                        <option key={h} value={h}>
                          {h}시
                        </option>
                      ))}
                    </select>
                    <select
                      className="form-select w-80px ms-10px"
                      value={form.scheduleMinute}
                      onChange={(e) =>
                        onChange({ scheduleMinute: e.target.value })
                      }
                    >
                      {MINUTES.map((m) => (
                        <option key={m} value={m}>
                          {m}분
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          type="button"
          className="btn btn-light color-4 btn_sm w-54px h-30px ms-5px"
          onClick={onClose}
          disabled={isPending}
        >
          취소
        </button>
        <button
          type="button"
          className="btn btn-primary color-3 btn_sm w-54px h-30px ms-5px"
          onClick={handleSave}
          disabled={isPending}
        >
          저장
        </button>
      </Modal.Footer>
    </Modal>
  );
}
