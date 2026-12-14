import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useGetBanner } from '../../../hooks/banner/useGetBanner';
import {
  defaultPatchOwnerBannerApiForm,
  PatchOwnerBannerApiForm,
} from '../../../interface/banner';
import Filter from './features/Filter';
import List from './features/List';
import { usePatchOwnerBanner } from '../../../hooks/banner/usePatchOwnerBanner';
import { useEffect } from 'react';
import { useFilterParams } from '../../../common/hooks/useFilterParams';
import { useModal } from '../../../common/hooks/useModal';

const AdminPageTab8 = () => {
  const { handleModal } = useModal();
  const { data: getBanner } = useGetBanner();
  const form = useForm<PatchOwnerBannerApiForm>({
    defaultValues: defaultPatchOwnerBannerApiForm,
  });
  const { filterParams: patchFilterParams } = useFilterParams(
    defaultPatchOwnerBannerApiForm,
  );
  const { mutate: patchOwnerBanner } = usePatchOwnerBanner();

  // ▼ 수정된: 파일 URL → File로 변환하는 함수
  async function urlToFile(
    url: string,
    fileName: string,
  ): Promise<File | null> {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        console.error('파일 요청 실패:', response.status);
        return null;
      }
      const blob = await response.blob();
      return new File([blob], fileName, { type: blob.type });
    } catch (err) {
      console.error('urlToFile error:', err);
      return null;
    }
  }

  useEffect(() => {
    if (getBanner) {
      (async () => {
        const bigBannerFile = await urlToFile(
          `${import.meta.env.VITE_API_URL}/api/file/download/2?fileDomain=BANNER`,
          getBanner.bigBannerFileName,
        );

        const smallBanner1File = await urlToFile(
          `${import.meta.env.VITE_API_URL}/api/file/download/3?fileDomain=BANNER`,
          getBanner.smallBanner1FileName,
        );

        const smallBanner2File = await urlToFile(
          `${import.meta.env.VITE_API_URL}/api/file/download/4?fileDomain=BANNER`,
          getBanner.smallBanner2FileName,
        );

        form.reset({
          count: String(getBanner.count),
          bigBannerUrl: getBanner.bigBannerUrl,
          smallBanner1Url: getBanner.smallBanner1Url,
          smallBanner2Url: getBanner.smallBanner2Url,
          bigBannerFile,
          smallBanner1File,
          smallBanner2File,
          bigBannerFileName: getBanner.bigBannerFileName,
          smallBanner1FileName: getBanner.smallBanner1FileName,
          smallBanner2FileName: getBanner.smallBanner2FileName,
        });
      })();
    }
  }, [getBanner]);

  const onSubmit = (data: PatchOwnerBannerApiForm) => {
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '저장하시겠습니까?',
      type: 'select',
      callback: () => {
        patchOwnerBanner(patchFilterParams(data));
      },
    });
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='배너 관리' />
        <Filter />
        <List onSubmit={onSubmit} />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab8;
