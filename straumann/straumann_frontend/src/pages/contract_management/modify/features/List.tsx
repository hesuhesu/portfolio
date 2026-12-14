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
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import { usePatchContract } from '../../../../hooks/계약/usePatchContract';
import { useGetVendorCommon } from '../../../../hooks/기타거래처관련/useGetVendorCommon';
import {
  GetContractDetailIdForm,
  PatchContractApiForm,
} from '../../../../interfaces/계약';
import { GetVendorCommonForm } from '../../../../interfaces/기타거래처관련';
import { isVendor } from '../../../../common/utils/role';

const url = getFileServerBaseUrl();

const List = ({
  getContractDetailId,
}: {
  getContractDetailId: GetContractDetailIdForm;
}) => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [files, setFiles] = useState<File[]>([]);

  const { register, control, handleSubmit, watch, setValue, reset } =
    useForm<PatchContractApiForm>();

  const { mutate: patchContract } = usePatchContract();
  const { data: getVendorCommon } = useGetVendorCommon(
    isVendor(jwt?.role) || !jwt ? false : true,
  );

  const list =
    getVendorCommon?.map((item: GetVendorCommonForm) => ({
      value: item.code,
      label: item.name,
    })) ?? [];

  useEffect(() => {
    if (!getContractDetailId) return;

    reset({
      ...getContractDetailId,
      id: Number(getContractDetailId.contractId),
      date: getContractDetailId.contractDate,
      package: getContractDetailId.kindOfPackage === 1 ? '1' : '2',
      amount: getContractDetailId.contractAmount,
    });

    // ✅ 파일이 있는 경우
    if (getContractDetailId.url) {
      convertUrlToFile({
        contractId: Number(getContractDetailId.contractId),
        url: getContractDetailId.url,
      }).then((file) => {
        setFiles([file]); // ⭐ 여기 핵심
      });
    }
  }, [getContractDetailId, reset]);

  const convertUrlToFile = async (fileInfo: {
    contractId: number;
    url: string;
  }) => {
    const fileUrl = `${url}/Contract/${fileInfo.contractId}/${fileInfo.url}`;

    const response = await fetch(fileUrl);
    const blob = await response.blob();

    const file = new File([blob], fileInfo.url, {
      type: blob.type,
    });

    return file;
  };

  const handleClose = () =>
    goToNavigation(
      `contract/management/detail/${getContractDetailId.contractId}`,
      {},
      false,
    );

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

  const onSubmit = (data: PatchContractApiForm) => {
    if (!data?.amount || !data?.code || !data?.date || !data?.package) {
      handleModal({
        isOpen: true,
        contents: '필수 항목을 모두 입력해 주세요.',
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
      contents: '해당 계약을 수정하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        patchContract({ ...data, image: files[0] });
      },
    });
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
              <td className='t-left'>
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
            btnText='저장 '
            className='color1'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </>
  );
};

export default List;
