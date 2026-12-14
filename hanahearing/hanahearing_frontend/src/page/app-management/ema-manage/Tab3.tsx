import React, { useEffect } from 'react';
import TabContent from 'react-bootstrap/TabContent';
import { useGetEmaPointSettings } from './hooks/useGetEmaPointSettings';
import { useFieldArray, useForm } from 'react-hook-form';
import { useUpdateEmaPointSettings } from './hooks/useUpdateEmaPointSettings';

type EmaPointSettingsDataType = {
  policyName: string;
  value: number;
  remark: string;
  updatedAt: string;
};

// 원하는 노출 순서
const POLICY_ORDER = [
  'EMA_COMPLETE', // 1회 (청취기록 1회 완료)
  'EMA_COMMENT', // 자유기술
  'MILESTONE_BONUS_100', // 누적 100회
  'MILESTONE_BONUS_200', // 누적 200회
] as const;

const sortByPolicyOrder = (data: EmaPointSettingsDataType[]) => {
  return [...data].sort(
    (a, b) =>
      POLICY_ORDER.indexOf(a.policyName as any) -
      POLICY_ORDER.indexOf(b.policyName as any),
  );
};

const Tab3: React.FC = () => {
  const { data: pointSettingsData, isFetched } = useGetEmaPointSettings();
  const form = useForm<{ items: EmaPointSettingsDataType[] }>({
    defaultValues: { items: [] },
  });

  const updatePointSettings = useUpdateEmaPointSettings();

  const { fields } = useFieldArray({
    control: form.control,
    name: 'items',
    keyName: 'fieldId',
  });

  useEffect(() => {
    if (!isFetched || !pointSettingsData) return;
    form.reset({ items: sortByPolicyOrder(pointSettingsData) });
  }, [form.reset, isFetched, pointSettingsData]);

  // 2개씩 묶어서 행 구성 (원본 index 유지)
  const rows: { field: (typeof fields)[number]; index: number }[][] = [];
  fields.forEach((field, index) => {
    const rowIndex = Math.floor(index / 2);
    if (!rows[rowIndex]) rows[rowIndex] = [];
    rows[rowIndex].push({ field, index });
  });

  const onSubmit = (data: { items: EmaPointSettingsDataType[] }) => {
    const payload = data.items.map(({ policyName, value }) => ({
      policyName,
      value,
    }));

    // PUT 호출
    updatePointSettings.mutate(payload);
  };

  return (
    <TabContent>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">적립금 관리 목록</h3>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>항목</th>
                  <th>내용</th>
                  <th>항목</th>
                  <th>내용</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {row.map(({ field, index }) => (
                      <React.Fragment key={field.fieldId}>
                        <td>{field.remark}</td>
                        <td>
                          <div className="d-flex flex-row align-items-center gap-8px">
                            <input
                              type="text"
                              inputMode="numeric"
                              className="form-control text-end"
                              {...form.register(`items.${index}.value`, {
                                valueAsNumber: true,
                                min: 0,
                              })}
                            />
                            P
                          </div>
                        </td>
                      </React.Fragment>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="row mt-20px">
            <div className="col-4"></div>
            <div className="col-4"></div>
            <div className="col-4 d-flex align-items-center justify-content-end">
              <button
                className="btn btn-primary color-3 h-40px w-90px btn_md ms-5px"
                onClick={form.handleSubmit(onSubmit)}
              >
                저장
              </button>
            </div>
          </div>
        </div>
      </div>
    </TabContent>
  );
};

export default Tab3;
