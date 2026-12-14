import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import { usePatchBanner } from '../../../../hooks/배너관리/usePatchBanner';
import {
  GetBannerForm,
  PatchBannerApiForm,
} from '../../../../interfaces/배너관리';

const url = getFileServerBaseUrl();

const ModifyComponent = ({
  modify,
  setModify,
}: {
  modify: GetBannerForm;
  setModify: React.Dispatch<React.SetStateAction<GetBannerForm | null>>;
}) => {
  const { handleModal } = useModal();

  // 배너 수정 form
  const { register, handleSubmit, setValue, reset } =
    useForm<PatchBannerApiForm>({});

  const { mutate: patchBanner } = usePatchBanner();

  const fileRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (!modify) return;
    const fetchFile = async () => {
      if (modify.url) {
        const fileUrl = `${url}/Banner/${modify.bannerId}/${modify.url}`;

        const res = await fetch(fileUrl);
        const blob = await res.blob();

        const file = new File([blob], modify.originalFileName, {
          type: blob.type || 'image/jpeg',
        });

        setFile(file);
      }
    };
    reset({
      id: modify.bannerId,
      isUse: String(modify.isUse),
      connectAddress: modify.connectAddress,
      image: null,
    });
    fetchFile();
  }, [modify]);

  const handleCancel = () => {
    setModify(null);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFile(file);
    setValue('image', file);
  };

  const onSubmit = (data: PatchBannerApiForm) => {
    console.log(data);

    handleModal({
      isOpen: true,
      contents: `배너를 수정하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        patchBanner(
          { ...data, image: file },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setModify(null);
              }
            },
          },
        );
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='main_contents'>
        <h5 className='sub_title'>배너 수정</h5>

        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '180px' }} />
            <col />
            <col style={{ width: '180px' }} />
          </colgroup>

          <tbody>
            <tr>
              <th>이미지 첨부</th>

              <td>
                <div className='flex_row_center g-6px'>
                  <input
                    type='text'
                    className='my_input file pointer'
                    value={file?.name ?? ''}
                    placeholder='배너 이미지 파일을 첨부해 주세요.'
                    onClick={() => fileRef.current?.click()}
                    readOnly
                  />

                  <TotalBtn
                    btnText='첨부파일'
                    className='color2 file w-70px h-34px'
                    onClick={() => fileRef.current?.click()}
                  />

                  <input
                    type='file'
                    accept='image/*'
                    ref={fileRef}
                    style={{ display: 'none' }}
                    onChange={handleFileSelect}
                  />
                </div>
              </td>

              <th>사용 여부</th>

              <td>
                <div className='flex_row_center g-20px'>
                  <div className='radio_wrap'>
                    <input
                      type='radio'
                      id='radio1'
                      value='true'
                      {...register('isUse')}
                    />
                    <label htmlFor='radio1' className='radio_label'>
                      사용
                    </label>
                  </div>

                  <div className='radio_wrap'>
                    <input
                      type='radio'
                      id='radio2'
                      value='false'
                      {...register('isUse')}
                    />
                    <label htmlFor='radio2' className='radio_label'>
                      미사용
                    </label>
                  </div>
                </div>
              </td>
            </tr>

            <tr>
              <th>배너 연결 주소</th>

              <td colSpan={3}>
                <input
                  type='text'
                  className='my_input'
                  placeholder='배너 클릭 시 연결될 주소 URL을 작성해 주세요.'
                  {...register('connectAddress')}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className='flex_end g-8px'>
          <TotalBtn btnText='취소' className='grey1' onClick={handleCancel} />

          <TotalBtn
            btnText='저장'
            className='color1'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </form>
  );
};

export default ModifyComponent;
