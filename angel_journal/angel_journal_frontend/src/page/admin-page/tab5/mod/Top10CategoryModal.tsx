import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import DisplayNumber from '../../../../common/components/fields/number/DisplayNumber';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useGetOwnerSymptomTop10ByCategory } from '../../../../hooks/owner-symptom/useGetOwnerSymptomTop10ByCategory';
import {
  GetOwnerSymptomSearchApiForm,
  GetOwnerSymptomTop10ByCategoryForm,
} from '../../../../interface/owner-symptom';

const Top10CategoryModal = ({
  isOpen,
  onClose,
  searchParams,
  data,
}: {
  isOpen: boolean;
  onClose: () => void;
  searchParams: GetOwnerSymptomSearchApiForm;
  data: any;
}) => {
  const { printRef, handlePrint } = usePrint();
  const { data: getOwnerSymptomTop10ByCategory } =
    useGetOwnerSymptomTop10ByCategory({
      ...searchParams,
      sympCatcode: data?.sympCatcode,
      targets: data?.targets,
    });

  return (
    <>
      {/* 1개 계통 Top10 */}
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title={`계통 Top 10`} onClose={onClose} />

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
                      {getOwnerSymptomTop10ByCategory
                        ?.map(
                          (item: GetOwnerSymptomTop10ByCategoryForm) =>
                            item.count,
                        )
                        .reduce((a: number, b: number) => a + b, 0)}
                      )
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {getOwnerSymptomTop10ByCategory?.length > 0 ? (
                    getOwnerSymptomTop10ByCategory?.getOwnerSymptomTop10ByCategory?.map(
                      (item: GetOwnerSymptomTop10ByCategoryForm) => (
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
                1개 계통의 Top10
                <br />
                예) 호흡기계 Top10
              </p>
            </div>

            <div className='flex_row g-8px'>
              <TotalBtn
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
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

export default Top10CategoryModal;
