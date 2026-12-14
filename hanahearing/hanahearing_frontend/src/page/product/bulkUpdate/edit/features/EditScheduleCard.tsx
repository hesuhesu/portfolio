import dayjs from 'dayjs';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '10', '20', '30', '40', '50'];

export type EditScheduleForm = {
  description: string;
  scheduleDate: string;
  scheduleHour: string;
  scheduleMinute: string;
};

interface Props {
  form: EditScheduleForm;
  onChange: (patch: Partial<EditScheduleForm>) => void;
  /** true면 예약일시 비활성 (완료 건 설명만 수정) */
  scheduleReadOnly?: boolean;
}

/** 수정 페이지 — 설명·예약일시 (PUT scheduledAt 필수) */
export default function EditScheduleCard({
  form,
  onChange,
  scheduleReadOnly = false,
}: Props) {
  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <h3 className="card_heading mb-15px">예약 정보</h3>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>설명</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="설명 입력"
                    value={form.description}
                    onChange={(e) => onChange({ description: e.target.value })}
                    maxLength={500}
                  />
                </td>
              </tr>
              <tr>
                <th>예약일시</th>
                <td className="py-10px">
                  <div className="d-flex flex-row align-items-center">
                    <SingleDatepicker
                      wrapperClassName="w-135px"
                      value={form.scheduleDate}
                      disabled={scheduleReadOnly}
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
                      disabled={scheduleReadOnly}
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
                      disabled={scheduleReadOnly}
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
      </div>
    </div>
  );
}
