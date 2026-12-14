import { useAtomValue } from 'jotai';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomInputSelectUc from '../../../../common/components/selectbox/CustomInputSelectUc';
import CustomSelectUc from '../../../../common/components/selectbox/CustomSelectUc';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import {
  buildVendorSelectOptions,
  yearOptions,
} from '../../../../common/types';
import { GetVendorCommonForm } from '../../../../interfaces/기타거래처관련';
import { GetTaxApiForm } from '../../../../interfaces/세금계산서';
import ExcelUploadModal from '../mod/ExcelUploadModal';
import { downloadPublicFile } from '../../../../common/utils/downloadPublicFile';
import { canAdminMutate, isVendor } from '../../../../common/utils/role';

const Filter = ({
  onSubmit,
  getVendorCommon,
}: {
  onSubmit: (data: GetTaxApiForm) => void;
  getVendorCommon: GetVendorCommonForm[];
}) => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();

  const list =
    getVendorCommon?.map((item: GetVendorCommonForm) => ({
      value: item.code,
      label: item.name,
    })) ?? [];

  const { control, handleSubmit } = useFormContext<GetTaxApiForm>();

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
    await downloadPublicFile('세금계산서 업로드 샘플.xlsx');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='main_filter'>
        <div className='flex_row_between_center g-8px'>
          <div className='flex_row_center_wrap g-8px'>
            <CustomSelectUc
              control={control}
              name='year'
              options={yearOptions}
              // onSelect={handleSelect}
              // defaultValue='option1'
              className='w-181px'
              selectLabel='조회기간'
            />
            <div className='flex_row_center g-8px'>
              {!isVendor(jwt?.role) && (
                <CustomInputSelectUc
                  control={control}
                  name='code'
                  options={
                    !isVendor(jwt?.role)
                      ? buildVendorSelectOptions(list)
                      : list
                  }
                  placeholder='선택'
                  // onSelect={handleSelect}
                  // defaultValue='option1'
                  className='w-260px'
                  selectLabel='거래처'
                  // disabled={list?.length <= 1}
                />
              )}
              <TotalBtn
                btnText='검색'
                className='color1 search_btn'
                onClick={handleSubmit(onSubmit)}
              />
            </div>
          </div>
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
    </form>
  );
};

export default Filter;
