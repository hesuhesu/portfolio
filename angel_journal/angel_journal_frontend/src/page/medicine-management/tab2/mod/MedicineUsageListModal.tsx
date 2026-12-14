import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useGetMedicineOidHistory } from '../../../../hooks/medicine/useGetMedicineOidHistory';
import {
  defaultGetMedicineOidHistoryApiForm,
  GetMedicineOidHistoryApiForm,
  GetMedicineOidHistoryForm,
} from '../../../../interface/medicine';

const MedicineUsageListModal = ({
  oid,
  isOpen,
  onClose,
}: {
  oid: number;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { printRef, handlePrint } = usePrint();

  const [searchParams, setSearchParams] =
    useState<GetMedicineOidHistoryApiForm>({
      ...defaultGetMedicineOidHistoryApiForm,
      oid: oid,
    });
  const form = useForm<GetMedicineOidHistoryApiForm>({
    defaultValues: searchParams,
  });
  const { data: getMedicineOidHistory } =
    useGetMedicineOidHistory(searchParams);

  const startDate = form.watch('startDate');
  const endDate = form.watch('endDate');

  useEffect(() => {
    if (!startDate || !endDate) return;

    // startDate가 endDate보다 큰 경우 자동으로 교환
    if (
      dayjs(startDate).isAfter(dayjs(endDate)) ||
      dayjs(endDate).isBefore(dayjs(startDate))
    ) {
      form.setValue('startDate', endDate);
      form.setValue('endDate', startDate);
    }
  }, [startDate, endDate, form]);

  const handleExcelDownload = () => {};

  const onSubmit = (data: GetMedicineOidHistoryApiForm) => {
    if (
      dayjs(startDate).isAfter(dayjs(endDate)) ||
      dayjs(endDate).isBefore(dayjs(startDate))
    ) {
      setSearchParams({
        ...data,
        startDate: data?.endDate,
        endDate: data?.startDate,
      });
      form.setValue('startDate', endDate);
      form.setValue('endDate', startDate);
      return;
    }
    setSearchParams({
      ...data,
    });
  };

  const totalCount =
    getMedicineOidHistory?.reduce(
      (sum: number, item: GetMedicineOidHistoryForm) => sum + (item.count ?? 0),
      0,
    ) ?? 0;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='800px'>
        <ModalHeader title='의약품 사용내역' onClose={onClose} />
        <div className='modal_body'>
          <div className='input_group'>
            <div className='input_btn_group g-10px'>
              <FormProvider {...form}>
                <DynamicDatepicker />
              </FormProvider>
              <button
                className='input_btn color2 me-5px'
                type='submit'
                onClick={form.handleSubmit(onSubmit)}
              >
                검색
              </button>
            </div>
          </div>
          <h3 className='title mb-20px f-18px'>
            의약품 사용내역
            <div className='result_count'>
              <span className='point'>
                {getMedicineOidHistory?.length ?? 0}
              </span>
              건
            </div>
          </h3>
          <div
            className='my_table_wrap popup_table2 mb-20px print-area'
            ref={printRef}
          >
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>사용일</th>
                  <th>약칭</th>
                  <th>약품명</th>
                  <th>1회 사용량</th>
                  <th>단위</th>
                  <th>사용횟수</th>
                </tr>
              </thead>
              <tbody>
                {/** className = "focus" */}
                {getMedicineOidHistory?.map(
                  (item: GetMedicineOidHistoryForm, index: number) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>
                        {item.date
                          ? dayjs(item.date).format('YYYY.MM.DD')
                          : '-'}
                      </td>
                      <td>{item.abbrName}</td>
                      <td>{item.drugName}</td>
                      <td>{item.qttyDose}</td>
                      <td>{item.unitDose}</td>
                      <td>{item.count}</td>
                    </tr>
                  ),
                )}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={6}>총합계</th>
                  <th>{totalCount}</th>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className='flex_end g-8px'>
            <TotalBtn
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
              onClick={handleExcelDownload}
            />
            <TotalBtn
              btnText='인쇄'
              className='line w-95px h-46px'
              onClick={handlePrint}
            />
          </div>
        </div>
      </ReusableModal>
    </form>
  );
};

export default MedicineUsageListModal;
