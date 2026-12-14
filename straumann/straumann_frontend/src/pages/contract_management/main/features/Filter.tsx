import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomInputSelectUc from '../../../../common/components/selectbox/CustomInputSelectUc';
import { GetContractApiForm } from '../../../../interfaces/계약';
import { GetVendorCommonForm } from '../../../../interfaces/기타거래처관련';
import { jwtInfo } from '../../../../common/state';
import { buildVendorSelectOptions } from '../../../../common/types';
import { useAtomValue } from 'jotai';
import { isVendor } from '../../../../common/utils/role';

const Filter = ({
  onSubmit,
  getVendorCommon,
}: {
  onSubmit: (data: GetContractApiForm) => void;
  getVendorCommon: GetVendorCommonForm[];
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleSubmit, control } = useFormContext<GetContractApiForm>();

  const list =
    getVendorCommon?.map((item: GetVendorCommonForm) => ({
      value: item.code,
      label: item.name,
    })) ?? [];

  return (
    <>
      <section className='main_filter'>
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
            // disabled={list?.length <= 1}
          />
          <TotalBtn
            btnText='검색'
            className='color1 search_btn'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </>
  );
};

export default Filter;
