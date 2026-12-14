import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import DisplayNumber from '../../../../common/components/fields/number/DisplayNumber';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useGetOwnerSymptomTop10ByRegion } from '../../../../hooks/owner-symptom/useGetOwnerSymptomTop10ByRegion';
import {
  GetOwnerSymptomSearchApiForm,
  GetOwnerSymptomTop10ByRegionForm,
} from '../../../../interface/owner-symptom';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { Top10Region, Top10TargetCategory } from '../features/List';
import dayjs from 'dayjs';

const Top10RegionModal = ({
  isOpen,
  onClose,
  searchParams,
  data,
  top10Region,
}: {
  isOpen: boolean;
  onClose: () => void;
  searchParams: GetOwnerSymptomSearchApiForm;
  data: any;
  top10Region: Top10Region;
}) => {
  const { printRef, handlePrint } = usePrint();
  const { data: getOwnerSymptomTop10ByRegion } =
    useGetOwnerSymptomTop10ByRegion({
      ...searchParams,
      targets: data?.targets,
      sympCatcode: data?.sympCatcode,
      region: data?.regionName,
    });

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerSymptomTop10ByRegionExcelDownloadApi',
    depth: 2,
    name: '기간별_병명_누적_지역_Top10',
    format: 'xlsx',
  });

  const handleExcelDownload = () => {
    excelDownload({
      ...searchParams,
      ...top10Region,
      region: top10Region?.regionName,
      startDate: dayjs(searchParams.startDate).format('YYYYMMDD'),
      endDate: dayjs(searchParams.endDate).format('YYYYMMDD'),
    });
  };

  return (
    <>
      {/* 1개 계통 Top10 */}
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title={`지역 Top 10`} onClose={onClose} />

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
                      {getOwnerSymptomTop10ByRegion
                        ?.map(
                          (item: GetOwnerSymptomTop10ByRegionForm) =>
                            item.count,
                        )
                        .reduce((a: number, b: number) => a + b, 0)}
                      )
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {getOwnerSymptomTop10ByRegion?.length > 0 ? (
                    getOwnerSymptomTop10ByRegion?.map(
                      (item: GetOwnerSymptomTop10ByRegionForm) => (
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
                1개 계통의 1개 지역 Top10
                <br />
                예) 서울&호흡기계 20.0% Top10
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

export default Top10RegionModal;
