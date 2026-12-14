import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PatchOwnerBannerApiForm } from '../interface/banner';

const url = '/api/banner';

// 메인 베너 정보 조회
export async function getBannerApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url);
  } catch (err: any) {
    return err?.response;
  }
}

// 메인 베너 정보 수정
export async function patchOwnerBannerApi({
  data,
}: {
  data: PatchOwnerBannerApiForm;
}): Promise<DefaultResType> {
  try {
    // query string 생성
    const queryParams = new URLSearchParams({
      count: data.count.toString(),
      bigBannerUrl: data.bigBannerUrl || '',
      smallBanner1Url: data.smallBanner1Url || '',
      smallBanner2Url: data.smallBanner2Url || '',
    }).toString();

    // FormData 생성
    const formData = new FormData();
    if (data?.bigBannerFile)
      formData.append('bigBannerFile', data?.bigBannerFile);
    if (data?.smallBanner1File)
      formData.append('smallBanner1File', data?.smallBanner1File);
    if (data?.smallBanner2File)
      formData.append('smallBanner2File', data?.smallBanner2File);

    return await baseApi.patch(`/api/owner/banner?${queryParams}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}
