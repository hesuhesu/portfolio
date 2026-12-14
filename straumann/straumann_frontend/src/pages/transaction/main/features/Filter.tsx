import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import RangeDatepicker from '../../../../common/components/datepicker/RangeDatepicker';
import CustomInputSelectUc from '../../../../common/components/selectbox/CustomInputSelectUc';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { VENDOR_SELECT_PLACEHOLDER_OPTION } from '../../../../common/types';
import { GetVendorTransactionApiForm } from '../../../../interfaces/거래관련';
import { GetVendorCommonForm } from '../../../../interfaces/기타거래처관련';
import ExcelUploadModal from '../mod/ExcelUploadModal';
import { downloadPublicFile } from '../../../../common/utils/downloadPublicFile';
import { canAdminMutate, isVendor } from '../../../../common/utils/role';

const Filter = ({
  onSubmit,
  getVendorCommon,
}: {
  onSubmit: (data: GetVendorTransactionApiForm) => void;
  getVendorCommon: GetVendorCommonForm[];
}) => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();
  const { handleSubmit, control, setValue, watch } =
    useFormContext<GetVendorTransactionApiForm>();

  const list =
    getVendorCommon?.map((item: GetVendorCommonForm) => ({
      value: item.code,
      label: item.name,
    })) ?? [];

  const handleExcelUpload = () => {
    handleModal({
      isOpen: true,
      title: '엑셀 파일 업로드',
      className: 'm_md',
      contents: <ExcelUploadModal depth={1} />,
      type: '',
      depth: 1,
    });
  };

  const handleDownloadBalance = async () => {
    await downloadPublicFile('잔액 업로드 샘플.xlsx');
  };
  const handleDownloadSales = async () => {
    await downloadPublicFile('판매 업로드 샘플.xlsx');
  };
  const handleDownloadCollection = async () => {
    await downloadPublicFile('수금 업로드 샘플.xlsx');
  };

  return (
    <>
      <section className='main_filter'>
        <div className='flex_row_between_center'>
          <div className='flex_row_center g-8px'>
            {!isVendor(jwt?.role) && (
              <CustomInputSelectUc
                control={control}
                name='code'
                options={
                  !isVendor(jwt?.role)
                    ? [VENDOR_SELECT_PLACEHOLDER_OPTION, ...list]
                    : list
                }
                placeholder='선택'
                // onSelect={handleSelect}
                // defaultValue='option1'
                className='w-260px'
                selectLabel='거래처'
              />
            )}
            <RangeDatepicker
              format='month'
              className='month'
              classNameEnd='month'
              value={
                watch('startYear') && watch('startMonth')
                  ? dayjs(
                      `${watch('startYear')}-${watch('startMonth')}-01`,
                    ).format('YYYY-MM-DD')
                  : undefined
              }
              valueEnd={
                watch('endYear') && watch('endMonth')
                  ? dayjs(`${watch('endYear')}-${watch('endMonth')}-01`).format(
                      'YYYY-MM-DD',
                    )
                  : undefined
              }
              onChange={(date) => {
                setValue('startYear', dayjs(date).format('YYYY'));
                setValue('startMonth', dayjs(date).format('MM'));
              }}
              onChangeEnd={(date) => {
                setValue('endYear', dayjs(date).format('YYYY'));
                setValue('endMonth', dayjs(date).format('MM'));
              }}
            />
            <TotalBtn
              btnText='검색'
              className='color1 search_btn'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
          {canAdminMutate(jwt?.role) && (
            <div className='flex_row_center g-8px'>
              <TotalBtn
                btnText='잔액 샘플 다운로드'
                className='grey2 excel'
                onClick={handleDownloadBalance}
              />
              <TotalBtn
                btnText='판매 샘플 다운로드'
                className='grey2 excel'
                onClick={handleDownloadSales}
              />
              <TotalBtn
                btnText='입금 샘플 다운로드'
                className='grey2 excel'
                onClick={handleDownloadCollection}
              />
              <TotalBtn
                btnText='엑셀파일 업로드'
                className='grey2 upload'
                onClick={handleExcelUpload}
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Filter;
