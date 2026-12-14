import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import FileDropZone from '../../../../common/components/dnd/FileDropZone';
import CustomSelectUc from '../../../../common/components/selectbox/CustomSelectUc';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { usePostContract } from '../../../../hooks/계약/usePostContract';
import { useGetVendorCommon } from '../../../../hooks/기타거래처관련/useGetVendorCommon';
import {
  defaultPostContractApiForm,
  PostContractApiForm,
} from '../../../../interfaces/계약';
import { GetVendorCommonForm } from '../../../../interfaces/기타거래처관련';
import { isVendor } from '../../../../common/utils/role';

const List = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [files, setFiles] = useState<File[]>([]);

  const { register, handleSubmit, control, setValue, watch } =
    useForm<PostContractApiForm>({ defaultValues: defaultPostContractApiForm });

  const { data: getVendorCommon } = useGetVendorCommon(
    isVendor(jwt?.role) || !jwt ? false : true,
  );
  const { mutate: postContract } = usePostContract();

  const list =
    getVendorCommon?.map((item: GetVendorCommonForm) => ({
      value: item.code,
      label: item.name,
    })) ?? [];

  useEffect(() => {
    if (!list) return;
    if (list.length === 1) {
      setValue('code', list[0].value);
    }
  }, [list]);

  const handleClose = () => goToNavigation('contract/management', {}, false);

  const onSubmit = (data: PostContractApiForm) => {
    if (!data.date || !data.code || !data.package || !data.amount) {
      handleModal({
        isOpen: true,
        contents: '모든 필수 항목을 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    const INT_MAX = 2 ** 31 - 1;
    if (Number(data.amount) > INT_MAX) {
      handleModal({
        isOpen: true,
        contents: '계약 금액이 너무 큽니다.\n다시 확인해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '계약을 등록하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        postContract({ ...data, image: files[0] });
      },
    });
  };

  const handleDownloadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
  };

  return (
    <>
      <section className='main_contents'>
        <h5 className='sub_title'>기본정보</h5>
        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '180px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                계약일자<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <SingleDatepicker
                  value={watch('date')}
                  onChange={(date) => setValue('date', date)}
                />
              </td>
            </tr>
            <tr>
              <th>
                거래처<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <CustomSelectUc
                  control={control}
                  name='code'
                  options={list}
                  // onSelect={handleSelect}
                  className='w-193px h-34px'
                />
              </td>
            </tr>
            <tr>
              <th>
                패키지 종류<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <CustomSelectUc
                  control={control}
                  name='package'
                  options={[
                    { value: '1', label: '뉴 패키지' },
                    { value: '2', label: '총액 패키지' },
                  ]}
                  // onSelect={handleSelect}
                  className='w-193px h-34px'
                />
              </td>
            </tr>
            <tr>
              <th className='ptb-0px'>
                계약 금액<span className='required'>*</span>
                <br />
                {/* <span className='mini_t2'>(세금계산서 발행액)</span> */}
              </th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input f-15px w-250px'
                  placeholder='계약 금액을 입력해 주세요.'
                  {...register('amount')}
                />
              </td>
            </tr>
            <tr>
              <th>계약서 이미지</th>
              <td>
                {files.length > 0 ? (
                  <>
                    <div className='contract_img_wrap in-table'>
                      <button
                        className='file_del_btn'
                        onClick={() => handleRemoveFile(0)}
                      />
                      <img
                        className='pointer'
                        alt='contract'
                        src={URL.createObjectURL(files[0])}
                        onClick={() => handleDownloadFile(files[0])}
                      />
                    </div>
                  </>
                ) : (
                  <FileDropZone
                    files={files}
                    onChange={setFiles}
                    multiple={false}
                    format={['image']}
                  />
                )}
              </td>
            </tr>
          </tbody>
        </table>
        <div className='flex_end g-8px'>
          <TotalBtn btnText='취소' className='grey1' onClick={handleClose} />
          <TotalBtn
            btnText='확인 '
            className='color1'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </>
  );
};

export default List;
