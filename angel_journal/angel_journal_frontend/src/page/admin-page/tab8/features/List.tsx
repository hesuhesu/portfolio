import { useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { PatchOwnerBannerApiForm } from '../../../../interface/banner';
import { useModal } from '../../../../common/hooks/useModal';

const List = ({
  onSubmit,
}: {
  onSubmit: (data: PatchOwnerBannerApiForm) => void;
}) => {
  const { handleModal } = useModal();
  const { handleSubmit, watch, setValue, getValues } =
    useFormContext<PatchOwnerBannerApiForm>();

  const count = watch('count');

  // 어떤 링크를 수정 중인지 저장: "banner1" | "banner2" | "banner3" 등
  const [editing, setEditing] = useState<string | null>(null);

  // 링크 값들 watch
  const link1 = watch('bigBannerUrl');
  const link2 = watch('smallBanner1Url');
  const link3 = watch('smallBanner2Url');

  const imgName = watch('bigBannerFileName');
  const imgName2 = watch('smallBanner1FileName');
  const imgName3 = watch('smallBanner2FileName');

  const imgFile = watch('bigBannerFile');
  const imgFile2 = watch('smallBanner1File');
  const imgFile3 = watch('smallBanner2File');

  // 파일 input ref
  const fileRef1 = useRef<HTMLInputElement>(null);
  const fileRef2 = useRef<HTMLInputElement>(null);
  const fileRef3 = useRef<HTMLInputElement>(null);

  const handleBlur = async () => setEditing(null);

  const handleDownload = (fileName: keyof PatchOwnerBannerApiForm) => {
    const file = getValues(fileName);

    if (!file) return;

    const link = document.createElement('a');

    if (file instanceof Blob) {
      const url = URL.createObjectURL(file);
      link.href = url;
      link.download = String(fileName);
      link.click();
      URL.revokeObjectURL(url);
    } else if (typeof file === 'string') {
      link.href = file;
      link.download = String(fileName);
      link.click();
    }
  };

  const handleDeleteFile = (fileName: keyof PatchOwnerBannerApiForm) => {
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        setValue(fileName, null);
        setValue(
          fileName.replace('File', 'FileName') as keyof PatchOwnerBannerApiForm,
          '',
        );

        // 해당 input 비워야 함
        if (fileName === 'bigBannerFile') fileRef1.current!.value = '';
        if (fileName === 'smallBanner1File') fileRef2.current!.value = '';
        if (fileName === 'smallBanner2File') fileRef3.current!.value = '';
        // handleModal({
        //   isOpen: true,
        //   title: '확인',
        //   contents: '삭제되었습니다.',
        //   type: 'alert',
        //   depth: 2,
        // });
      },
    });
  };

  const handleUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    fileField: keyof PatchOwnerBannerApiForm,
    nameField: keyof PatchOwnerBannerApiForm,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValue(fileField, file);
    setValue(nameField, file.name);

    // 핵심: 다음에 같은 파일 선택 가능하도록 초기화
    e.target.value = '';
  };

  return (
    <section className='page_contents_wrap'>
      <h3 className='title mb-25px'>배너 목록</h3>
      <div className='my_table_wrap mb-25px'>
        <table className='my_table basic_table pd-0'>
          <colgroup>
            {/* <col style={{ width: '80px' }} /> */}
            <col style={{ width: '8.29%' }} />
            <col style={{ width: '400px' }} />
            <col style={{ width: '24.86%' }} />
            <col />
            <col style={{ width: '6.63%' }} />
          </colgroup>
          <thead>
            <tr>
              {/* <th>
                <input type='checkbox' className='my_checkbox' />
              </th> */}
              <th>배너</th>
              <th>이미지</th>
              <th>첨부</th>
              <th>링크주소</th>
              <th>사용상태</th>
            </tr>
          </thead>
          <tbody>
            {/* ----------- 1단 배너 row ----------- */}
            <tr>
              {/* <td>
                <input type='checkbox' className='my_checkbox' />
              </td> */}
              <td>1단 배너</td>
              <td className='pd-20px'>
                {imgFile ? (
                  <img
                    alt='banner'
                    src={URL.createObjectURL(imgFile)}
                    className='banner_img'
                    width={240}
                    height={225}
                  />
                ) : (
                  '-'
                )}
              </td>
              <td className='pd-14px'>
                <div className='flex_row_between_center'>
                  <div className='flex_row_center'>
                    <span
                      className='pointer'
                      onClick={() => handleDownload('bigBannerFile')}
                    >
                      {imgName ? imgName : '파일없음'}
                    </span>
                    {imgFile && (
                      <button
                        className='delete_icon2 me-10px'
                        onClick={() => handleDeleteFile('bigBannerFile')}
                      />
                    )}
                  </div>
                  <TotalBtn
                    btnText='파일첨부'
                    className='color2 w-92px h-44px'
                    onClick={() => fileRef1.current?.click()}
                  />
                </div>

                {/* 실제 파일 input */}
                <input
                  type='file'
                  accept='image/*'
                  ref={fileRef1}
                  hidden
                  onChange={(e) =>
                    handleUpload(e, 'bigBannerFile', 'bigBannerFileName')
                  }
                />
              </td>

              <td
                className='t-left pe-12px'
                onClick={() => setEditing('banner1')}
              >
                {editing === 'banner1' ? (
                  <input
                    className='my_input'
                    autoFocus
                    defaultValue={link1}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && e.currentTarget.blur()
                    }
                    onChange={(e) => setValue('bigBannerUrl', e.target.value)}
                    onBlur={handleBlur}
                  />
                ) : (
                  <>
                    <span className='pointer'>
                      {link1 || '링크를 입력하세요'}
                    </span>
                    <button
                      className='link_icon'
                      onClick={() => window.open(link1, '_blank')}
                    ></button>
                  </>
                )}
              </td>

              {count === '1' ? (
                <td className='t-green'>사용중</td>
              ) : (
                <td className='t-red'>미사용</td>
              )}
            </tr>

            {/* ----------- 2단 배너 row 1 ----------- */}
            <tr>
              {/* <td rowSpan={2}>
                <input type='checkbox' className='my_checkbox' />
              </td> */}
              <td rowSpan={2}>2단 배너</td>
              <td className='pd-20px'>
                {imgFile2 ? (
                  <img
                    alt='banner'
                    src={
                      imgFile2
                        ? URL.createObjectURL(imgFile2)
                        : `${import.meta.env.VITE_URL_PATH}/assets/images/main_banner1.png`
                    }
                    className='banner_img'
                    width={240}
                    height={105}
                  />
                ) : (
                  '-'
                )}
              </td>
              <td className='pd-14px'>
                <div className='flex_row_between_center'>
                  <div className='flex_row_center'>
                    <span
                      className='pointer'
                      onClick={() => handleDownload('smallBanner1File')}
                    >
                      {imgName2 ? imgName2 : '파일없음'}
                    </span>
                    {imgFile2 && (
                      <button
                        className='delete_icon2 me-10px'
                        onClick={() => handleDeleteFile('smallBanner1File')}
                      />
                    )}
                  </div>
                  <TotalBtn
                    btnText='파일첨부'
                    className='color2 w-92px h-44px'
                    onClick={() => fileRef2.current?.click()}
                  />
                </div>
                <input
                  type='file'
                  accept='image/*'
                  ref={fileRef2}
                  hidden
                  onChange={(e) =>
                    handleUpload(e, 'smallBanner1File', 'smallBanner1FileName')
                  }
                />
              </td>

              <td
                className='t-left pe-12px'
                onClick={() => setEditing('banner2')}
              >
                {editing === 'banner2' ? (
                  <input
                    className='my_input'
                    autoFocus
                    defaultValue={link2}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && e.currentTarget.blur()
                    }
                    onChange={(e) =>
                      setValue('smallBanner1Url', e.target.value)
                    }
                    onBlur={handleBlur}
                  />
                ) : (
                  <>
                    <span className='pointer'>
                      {link2 || '링크를 입력하세요'}
                    </span>
                    <button
                      className='link_icon'
                      onClick={() => window.open(link2, '_blank')}
                    ></button>
                  </>
                )}
              </td>

              {count === '2' ? (
                <td className='t-green' rowSpan={2}>
                  사용중
                </td>
              ) : (
                <td className='t-red' rowSpan={2}>
                  미사용
                </td>
              )}
            </tr>

            {/* ----------- 2단 배너 row 2 ----------- */}
            <tr>
              <td className='pd-20px'>
                {imgFile3 ? (
                  <img
                    alt='banner'
                    src={
                      imgFile3
                        ? URL.createObjectURL(imgFile3)
                        : `${import.meta.env.VITE_URL_PATH}/assets/images/main_banner2.png`
                    }
                    className='banner_img'
                    width={240}
                    height={105}
                  />
                ) : (
                  '-'
                )}
              </td>
              <td className='pd-14px'>
                <div className='flex_row_between_center'>
                  <div className='flex_row_center'>
                    <span
                      className='pointer'
                      onClick={() => handleDownload('smallBanner2File')}
                    >
                      {imgName3 ? imgName3 : '파일없음'}
                    </span>
                    {imgFile3 && (
                      <button
                        className='delete_icon2 me-10px'
                        onClick={() => handleDeleteFile('smallBanner2File')}
                      />
                    )}
                  </div>
                  <TotalBtn
                    btnText='파일첨부'
                    className='color2 w-92px h-44px'
                    onClick={() => fileRef3.current?.click()}
                  />
                </div>
                <input
                  type='file'
                  accept='image/*'
                  ref={fileRef3}
                  hidden
                  onChange={(e) =>
                    handleUpload(e, 'smallBanner2File', 'smallBanner2FileName')
                  }
                />
              </td>

              <td
                className='t-left pe-12px br'
                onClick={() => setEditing('banner3')}
              >
                {editing === 'banner3' ? (
                  <input
                    className='my_input'
                    autoFocus
                    defaultValue={link3}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && e.currentTarget.blur()
                    }
                    onChange={(e) =>
                      setValue('smallBanner2Url', e.target.value)
                    }
                    onBlur={handleBlur}
                  />
                ) : (
                  <>
                    <span className='pointer'>
                      {link3 || '링크를 입력하세요'}
                    </span>
                    <button
                      className='link_icon'
                      onClick={() => window.open(link3, '_blank')}
                    ></button>
                  </>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className='flex_end'>
        <TotalBtn
          btnText='저장'
          className='color1 w-95px h-46px'
          onClick={handleSubmit(onSubmit)}
        />
      </div>
    </section>
  );
};

export default List;
