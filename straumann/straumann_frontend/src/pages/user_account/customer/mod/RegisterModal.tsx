import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostManageAuthVendor } from '../../../../hooks/계정관리/usePostManageAuthVendor';
import {
  defaultGetManageAuthSalesApiForm,
  defaultPostManageAuthVendorApiForm,
  GetManageAuthSalesFormList,
  PostManageAuthVendorApiForm,
} from '../../../../interfaces/계정관리';
import CustomInputSelectUc from '../../../../common/components/selectbox/CustomInputSelectUc';
import { useGetManageAuthSales } from '../../../../hooks/계정관리/useGetManageAuthSales';
import { useDaumPostcode } from '../../../../common/hooks/useDaumPostCode';

const RegisterModal = ({ depth }: { depth: number }) => {
  const { handleModal, resetModal } = useModal();
  const { handleSubmit, register, control, setValue } =
    useForm<PostManageAuthVendorApiForm>({
      defaultValues: defaultPostManageAuthVendorApiForm,
    });

  const handleDaumPost = useDaumPostcode({
    setValue: setValue,
    postalCodeField: 'city',
    addressField: 'street1',
  });

  const { data: getManageAuthSales } = useGetManageAuthSales({
    ...defaultGetManageAuthSalesApiForm,
    size: 100000,
  });
  const { mutate: postManageAuthVendor } = usePostManageAuthVendor();

  const list =
    getManageAuthSales?.list?.map((item: GetManageAuthSalesFormList) => ({
      value: item?.sgrpCode ?? '',
      label: item?.name ?? '',
    })) ?? [];

  const handleClose = () => resetModal(depth);

  const onSubmit = (data: PostManageAuthVendorApiForm) => {
    if (
      data?.code?.trim() === '' ||
      data?.name?.trim() === '' ||
      data?.representative?.trim() === '' ||
      data?.managerId?.trim() === '' ||
      data?.contact?.trim() === '' ||
      data?.uemail?.trim() === ''
    ) {
      handleModal({
        isOpen: true,
        contents: '필수 입력 항목을 모두 입력해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }

    // 기획에 따라 삭제 가능
    // const selectedName = list?.find(
    //   (item: GetManageAuthSalesFormList) => item.sgrpCode === data.managerId,
    // );
    handleModal({
      isOpen: true,
      contents: '계정을 등록하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        postManageAuthVendor(
          // 기획 변경 시 유지, 아닐 시 selectedName?.name 삭제
          // { ...data, personInChargeName: selectedName?.name ?? '' },
          data,
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                resetModal(depth);
              }
            },
          },
        );
      },
    });
  };

  return (
    <>
      <section className='modal_body'>
        <table className='my_table col_table'>
          <colgroup>
            <col style={{ width: '140px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>분류</th>
              <td className='t-left'>고객</td>
            </tr>
            <tr>
              <th>
                거래처 코드<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input type='text' className='my_input' {...register('code')} />
              </td>
            </tr>
            <tr>
              <th>
                거래처명<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input type='text' className='my_input' {...register('name')} />
              </td>
            </tr>
            <tr>
              <th>
                대표자<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  {...register('representative')}
                />
              </td>
            </tr>
            {/* <tr>
              <th>
                고객사 담당자<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  {...register('personInChargeName')}
                />
              </td>
            </tr> */}
            <tr>
              <th>
                담당자<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <CustomInputSelectUc
                  control={control}
                  name='managerId'
                  className='h-34px'
                  options={list}
                  // onSelect={handleSelect}
                  // defaultValue='option1'
                  // className='w-260px'
                  // selectLabel='담당자'
                  disabled={list?.length === 0}
                />
              </td>
            </tr>
            <tr>
              <th>
                연락처<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  maxLength={11}
                  {...register('contact')}
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(
                      /[^0-9]/g,
                      '',
                    );
                  }}
                />
              </td>
            </tr>
            <tr>
              <th>
                메일 주소<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input
                  type='email'
                  className='my_input'
                  {...register('uemail')}
                />
              </td>
            </tr>
            {/* <tr>
              <th>업태</th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  {...register('typeOfIndustry')}
                />
              </td>
            </tr>
            <tr>
              <th>종목</th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  {...register('typeOfBusiness')}
                />
              </td>
            </tr>
            <tr>
              <th>사업자 등록번호</th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  maxLength={10}
                  {...register('bizNumber')}
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(
                      /[^0-9]/g,
                      '',
                    );
                  }}
                />
              </td>
            </tr>
            <tr>
              <th>우편번호</th>
              <td className='t-left'>
                <div className='flex_row_between'>
                  <input
                    type='text'
                    className='my_input'
                    {...register('city')}
                    disabled
                  />
                  <TotalBtn
                    btnText='검색'
                    className='grey2 postal_btn h-34px ml-5px'
                    onClick={handleDaumPost}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <th>주소</th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  {...register('street1')}
                  disabled
                />
              </td>
            </tr>
            <tr>
              <th>상세주소</th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input'
                  {...register('street2')}
                />
              </td>
            </tr> */}
          </tbody>
        </table>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <div className='flex_row_center g-8px'>
            <TotalBtn btnText='취소' className='grey1' onClick={handleClose} />
            <TotalBtn
              btnText='저장'
              className='color1'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </footer>
    </>
  );
};

export default RegisterModal;
