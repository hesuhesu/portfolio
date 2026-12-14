import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import DisplayNumber from '../../../../common/components/fields/number/DisplayNumber';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useGetOwnerSymptomTop10ByTargetCategory } from '../../../../hooks/owner-symptom/useGetOwnerSymptomTop10ByTargetCategory';
import {
  GetOwnerSymptomSearchApiForm,
  GetOwnerSymptomTop10ByTargetCategoryForm,
} from '../../../../interface/owner-symptom';
import dayjs from 'dayjs';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { Top10TargetCategory } from '../features/List';

const Top10TargetCategoryModal = ({
  isOpen,
  onClose,
  searchParams,
  data,
  top10TargetCategory,
}: {
  isOpen: boolean;
  onClose: () => void;
  searchParams: GetOwnerSymptomSearchApiForm;
  top10TargetCategory: Top10TargetCategory;
  data: any;
}) => {
  const { printRef, handlePrint } = usePrint();
  const { data: getOwnerSymptomTop10ByTargetCategory } =
    useGetOwnerSymptomTop10ByTargetCategory({
      ...searchParams,
      targetType: data?.targetType,
      sympCatcode: data?.sympCatcode,
    });

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerSymptomTop10ByTargetCategoryExcelDownloadApi',
    depth: 2,
    name: '기간별_병명_누적_학교급_Top10',
    format: 'xlsx',
  });

  const handleExcelDownload = () => {
    excelDownload({
      ...searchParams,
      ...top10TargetCategory,
      startDate: dayjs(searchParams.startDate).format('YYYYMMDD'),
      endDate: dayjs(searchParams.endDate).format('YYYYMMDD'),
    });
  };

  return (
    <>
      {/* 1개 계통 Top10 */}
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title={`학교급 Top 10`} onClose={onClose} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <div className='print-area' ref={printRef}>
              <table className='my_table basic_table'>
                <colgroup>
                  <col style={{ width: '169px' }} />
                  <col style={{ width: '155px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>구분</th>
                    <th colSpan={2}>
                      {data?.name}(
                      {getOwnerSymptomTop10ByTargetCategory
                        ?.map(
                          (item: GetOwnerSymptomTop10ByTargetCategoryForm) =>
                            item.count,
                        )
                        .reduce((a: number, b: number) => a + b, 0)}
                      )
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {getOwnerSymptomTop10ByTargetCategory?.length > 0 ? (
                    getOwnerSymptomTop10ByTargetCategory?.map(
                      (item: GetOwnerSymptomTop10ByTargetCategoryForm) => (
                        <tr>
                          <td>{item.symptomName}</td>
                          <td className='t-right pd-14px'>
                            <DisplayNumber value={item.count} />
                          </td>
                          <td className='t-right pd-14px'>
                            {item.ratio ? item.ratio : '-'}%
                          </td>
                        </tr>
                      ),
                    )
                  ) : (
                    <EmptyTr colSpan={3} />
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>
                1개 계통의 1개 학교급 Top10
                <br />
                예) 유치원&호흡기계 73.8% Top10
              </p>
            </div>

            <div className='flex_row g-8px'>
              <TotalBtn
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
                onClick={handleExcelDownload}
              />
              <TotalBtn
                btnText='인쇄'
                className='line w-92px h-46px'
                onClick={handlePrint}
              />
            </div>
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default Top10TargetCategoryModal;
