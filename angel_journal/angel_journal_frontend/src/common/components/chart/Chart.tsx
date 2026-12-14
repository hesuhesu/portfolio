import { useEffect, useMemo, useRef, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import SingleDatepicker from '../datepicker/SingleDatepicker';

import TotalBtn from '../basic/TotalBtn';

import { useAtomValue } from 'jotai';
import { useSearchParams } from 'react-router-dom';
import {
  GetStatisticsAllSearchForm,
  GetStatisticsGradeSearchForm,
} from '../../../interface/statistics';
import { scInfo } from '../../state';
import DraggableWrapper from '../../wrapper/DraggableWrapper';
import SelectBoxC from '../basic/SelectBoxC';
import ModalBarChart from './ModalBarChart';
import ModalLineChart from './ModalLineChart';
import ModalPieChart from './ModalPieChart';
import { GetCommcodeForm } from '../../../interface/commcode';

const Chart = ({
  isOpen,
  onClose,
  tabValue = 'tab1',
  setTabValue,
  scSelectedValue,
  data,
  scCodeList,
}: {
  isOpen: boolean;
  onClose: () => void;
  tabValue: string;
  setTabValue: (value: string) => void;
  scSelectedValue: string;
  data?: GetStatisticsAllSearchForm | GetStatisticsGradeSearchForm;
  scCodeList?: GetCommcodeForm[];
}) => {
  const popupRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: window.innerWidth / 4,
    y: window.innerHeight / 4,
  });
  const [searchParams] = useSearchParams();
  const sc = useAtomValue(scInfo);
  const [scValue, setScValue] = useState<string>(scSelectedValue);

  // const scList = useMemo(() => {
  //   if (!data?.symptomCharts) return [];

  //   return Object.keys(data.symptomCharts).map((key) => ({
  //     label: sc?.find((item) => item.code === key)?.codeValue || key,
  //     value: key,
  //   }));
  // }, [data?.symptomCharts]);
  const scList = useMemo(() => {
    if (!data?.symptomCharts) return [];

    return [
      { label: '전체', value: '' },
      ...Object.keys(data.symptomCharts).map((key) => ({
        label: sc?.find((item) => item.code === key)?.codeValue || key,
        value: key,
      })),
    ];
  }, [data?.symptomCharts, sc]);

  // const pieChartData = useMemo(() => {
  //   if (!data?.symptomCharts || !scValue) return [];

  //   const selected = data.symptomCharts[scValue];
  //   if (!selected) return [];

  //   return Object.entries(selected).map(([symptom, count]) => ({
  //     scName: symptom,
  //     totalCount: count,
  //   }));
  // }, [data?.symptomCharts, scValue]);

  const pieChartData1 = useMemo(() => {
    if (!data?.symptomCharts) return [];

    // ✅ 전체 계통
    if (!scValue) {
      const merged: Record<string, number> = {};

      Object.values(data.symptomCharts).forEach((chart) => {
        Object.entries(chart).forEach(([symptom, count]) => {
          merged[symptom] = (merged[symptom] ?? 0) + Number(count);
        });
      });

      return Object.entries(merged).map(([symptom, count]) => ({
        scName: symptom,
        totalCount: count,
      }));
    }

    // ✅ 특정 계통
    const selected = data.symptomCharts[scValue];
    if (!selected) return [];

    return Object.entries(selected).map(([symptom, count]) => ({
      scName: symptom,
      totalCount: count,
    }));
  }, [data?.symptomCharts, scValue]);

  const pieChartData2 = useMemo(() => {
    if (!data?.symptomCharts) return [];

    // ✅ 전체 계통
    if (!scValue) {
      const merged: Record<string, number> = {};

      Object.values(data.symptomCharts).forEach((chart) => {
        Object.entries(chart).forEach(([symptom, count]) => {
          merged[symptom] = (merged[symptom] ?? 0) + Number(count);
        });
      });

      return Object.entries(merged).map(([symptom, count]) => ({
        scName: symptom,
        totalCount: count,
      }));
    }

    // ✅ 특정 계통
    const selected = data.symptomCharts[scValue];
    if (!selected) return [];

    return Object.entries(selected).map(([symptom, count]) => ({
      scName: symptom,
      totalCount: count,
    }));
  }, [data?.symptomCharts, scValue]);

  // const lineChartData = useMemo(() => {
  //   if (!data?.monthlySymptomCharts || !scValue) return [];

  //   const selected = data.monthlySymptomCharts[scValue]; // 예: D 배열

  //   if (!Array.isArray(selected)) return [];

  //   // 월 정렬
  //   const sortedByMonth = [...selected].sort(
  //     (a, b) => Number(a.month) - Number(b.month),
  //   );

  //   // 증상 key 목록 추출
  //   const symptomKeys = Object.keys(sortedByMonth[0]).filter(
  //     (key) => key !== 'year' && key !== 'month',
  //   );

  //   // ModalLineChart 형태로 변환
  //   const result = symptomKeys.map((symptom) => {
  //     const monthlyData = sortedByMonth.map((item) => ({
  //       year: Number(item.year),
  //       month: Number(item.month),
  //       value: Number(
  //         (item as unknown as Record<string, number>)[symptom] ?? 0,
  //       ),
  //     }));

  //     return {
  //       scName: symptom,
  //       monthlyData,
  //     };
  //   });

  //   return result;
  // }, [data?.monthlySymptomCharts, scValue]);

  const lineChartData = useMemo(() => {
    if (!data?.monthlySymptomCharts) return [];

    const charts = data.monthlySymptomCharts;
    let rawData: Array<{
      scName: string;
      monthlyData: Array<{ year: number; month: number; value: number }>;
    }> = [];

    // ✅ 전체 계통
    if (!scValue) {
      const mergedBySymptom: Record<
        string,
        Record<string, { year: number; month: number; value: number }>
      > = {};

      Object.values(charts).forEach((items) => {
        if (!Array.isArray(items)) return;

        items.forEach((item) => {
          Object.entries(item).forEach(([key, value]) => {
            if (key === 'year' || key === 'month') return;

            const mapKey = `${item.year}-${item.month}`;

            if (!mergedBySymptom[key]) mergedBySymptom[key] = {};
            if (!mergedBySymptom[key][mapKey]) {
              mergedBySymptom[key][mapKey] = {
                year: Number(item.year),
                month: Number(item.month),
                value: 0,
              };
            }

            mergedBySymptom[key][mapKey].value += Number(value ?? 0);
          });
        });
      });

      rawData = Object.entries(mergedBySymptom).map(
        ([symptom, monthlyMap]) => ({
          scName: symptom,
          monthlyData: Object.values(monthlyMap).sort(
            (a, b) => a.year - b.year || a.month - b.month,
          ),
        }),
      );
    } else {
      // ✅ 특정 계통
      const selected = charts[scValue];
      if (!Array.isArray(selected)) return [];

      const sortedByMonth = [...selected].sort(
        (a, b) => Number(a.month) - Number(b.month),
      );

      const symptomKeys = Object.keys(sortedByMonth[0]).filter(
        (key) => key !== 'year' && key !== 'month',
      );

      rawData = symptomKeys.map((symptom) => ({
        scName: symptom,
        monthlyData: sortedByMonth.map((item) => ({
          year: Number(item.year),
          month: Number(item.month),
          value: Number(
            (item as unknown as Record<string, number>)[symptom] ?? 0,
          ),
        })),
      }));
    }

    // ✅ 상위 5개 + 기타 분리 로직 (ModalLineChart에서 처리하도록 원본 데이터 그대로 전달)
    // ModalLineChart 내부에서 processedData로 처리됨
    return rawData;
  }, [data?.monthlySymptomCharts, scValue]);

  useEffect(() => {
    const el = popupRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const viewportWidth = window.innerWidth;

    let nextX = pos.x;

    // 👉 오른쪽으로 나간 경우
    if (rect.right > viewportWidth) {
      const overflow = rect.right - viewportWidth;
      nextX = pos.x - overflow;
    }

    // 👉 왼쪽으로 나간 경우
    if (rect.left < 0) {
      const overflow = Math.abs(rect.left);
      nextX = pos.x + overflow;
    }

    if (nextX !== pos.x) {
      setPos((prev) => ({ ...prev, x: nextX }));
    }
  }, [tabValue]);

  return (
    <>
      {/* <ReusableModal
        isOpen={isOpen}
        onClose={onClose}
        width='fit-content'
        // width='1500px'
      >
        <ModalHeader
          title={
            activeTab === 'tab1'
              ? '원형 그래프'
              : activeTab === 'tab2'
                ? '막대 그래프'
                : '꺾은선 그래프'
          }
          onClose={onClose}
        /> */}

      <DraggableWrapper
        position={pos}
        onPositionChange={setPos}
        className='z-index-800'
        cancelClassName='my_custom_select filter_select'
      >
        {/* <div className='modal_body'></div> */}
        <div className='popup_wrap ver3 w-1400px' ref={popupRef}>
          <div
            className={` ${tabValue !== 'tab1' ? 'flex_row_between_center_wrap' : ''}`}
          >
            <Tabs
              defaultActiveKey='tab1'
              className='my_mini_tabs mb-20px max-338'
              activeKey={tabValue}
              onSelect={(tabKey) => {
                setTabValue(tabKey || 'tab1');
              }}
            >
              <Tab eventKey='tab1' title='원형 그래프'></Tab>
              <Tab eventKey='tab2' title='막대 그래프'></Tab>
              <Tab eventKey='tab3' title='꺾은선 그래프'></Tab>
            </Tabs>

            <div className='flex_row_center g-15px mb-15px'>
              <div className='filter_contents line'>
                <span className='filter_text mr-20px'>기간</span>
                <div className='input_btn_group g-8px'>
                  <div className='flex_row'>
                    <div className='input_date_group'>
                      <span className='date_icon' />
                      <SingleDatepicker
                        className='my_input w-150px h-44px custom-input-form'
                        placeholder='날짜 선택'
                        value={
                          (searchParams.get('startYearMonth') ||
                            searchParams.get('startDate')) ??
                          ''
                        }
                        disabled={true}
                        format='month'
                        // onChange={(date) => form.setValue('startDate', date)}
                      />
                    </div>
                  </div>
                  <span className=''>-</span>
                  <div className='flex_row'>
                    <div className='input_date_group'>
                      <span className='date_icon' />
                      <SingleDatepicker
                        className='my_input w-150px h-44px custom-input-form'
                        placeholder='날짜 선택'
                        value={
                          (searchParams.get('endYearMonth') ||
                            searchParams.get('endDate')) ??
                          ''
                        }
                        disabled={true}
                        format='month'
                        // onChange={(date) => form.setValue('endDate', date)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className='filter_contents'>
                <span className='filter_text  mr-20px'>계통</span>
                <SelectBoxC
                  className='filter_select'
                  list={[
                    { label: '전체', value: '' },
                    ...(scCodeList?.map((e: GetCommcodeForm) => ({
                      label: e.codeValue,
                      value: e.code,
                    })) || []),
                  ]}
                  value={scValue}
                  setValue={setScValue}
                />
              </div>
            </div>
          </div>

          {/* 탭별 컨텐츠 */}
          {tabValue === 'tab1' && (
            <div className='modal_chart_wrap mb-20px type1'>
              <ModalPieChart
                data={pieChartData1}
                symptomDetailRank={data?.symptomDetailRank}
              />
            </div>
          )}

          {tabValue === 'tab2' && (
            <div className='modal_chart_wrap mb-20px type2'>
              <ModalBarChart
                data={pieChartData2}
                symptomDetailRank={data?.symptomDetailRank}
              />
            </div>
          )}

          {tabValue === 'tab3' && (
            <div className='modal_chart_wrap mb-20px type3'>
              <ModalLineChart data={lineChartData} />
            </div>
          )}

          <div className='flex_end'>
            <TotalBtn
              btnText='종료'
              className='line w-92px h-46px'
              onClick={onClose}
            />
          </div>
        </div>
      </DraggableWrapper>
      {/* </ReusableModal> */}
    </>
  );
};

export default Chart;
