import { useAtomValue } from 'jotai';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomInputSelectUc from '../../../../common/components/selectbox/CustomInputSelectUc';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { downloadPublicFile } from '../../../../common/utils/downloadPublicFile';
import { buildVendorSelectOptions } from '../../../../common/types';
import { GetVendorBalanceApiForm } from '../../../../interfaces/거래잔액확인';
import { GetVendorCommonForm } from '../../../../interfaces/기타거래처관련';
import ExcelUploadModal from '../mod/ExcelUploadModal';
import { canAdminMutate, isVendor } from '../../../../common/utils/role';

const BALANCE_SAMPLE_FILE_NAME = '잔액 업로드 샘플.xlsx';

const Filter = ({
  onSubmit,
  getVendorCommon,
}: {
  onSubmit: (data: GetVendorBalanceApiForm) => void;
  getVendorCommon: GetVendorCommonForm[];
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { control, handleSubmit } = useFormContext<GetVendorBalanceApiForm>();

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

  const handleDownloadBalanceSample = async () => {
    await downloadPublicFile(BALANCE_SAMPLE_FILE_NAME);
  };

  return (
    <section className='main_filter'>
      <div className='flex_row_between_center'>
        {!isVendor(jwt?.role) && (
          <div className='flex_row_center g-8px'>
            <CustomInputSelectUc
              control={control}
              name='code'
              options={
                !isVendor(jwt?.role) ? buildVendorSelectOptions(list) : list
              }
              placeholder='선택'
              // onSelect={handleSelect}
              // defaultValue='option1'
              className='w-260px'
              selectLabel='거래처'
            />
            <TotalBtn
              btnText='검색'
              className='color1 search_btn'
              type='submit'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        )}
        {canAdminMutate(jwt?.role) && (
          <div className='flex_row_center g-8px'>
            <TotalBtn
              btnText='샘플 다운로드'
              className='grey2 excel'
              onClick={handleDownloadBalanceSample}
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
  );
};

export default Filter;
