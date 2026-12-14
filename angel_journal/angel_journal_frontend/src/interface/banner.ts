// 메인 배너 정보 조회 [응답]
export interface GetBannerForm {
  count: number;
  bigBannerFile: File | null;
  bigBannerUrl: string | null;
  smallBanner1File: File | null;
  smallBanner1Url: string | null;
  smallBanner2File: File | null;
  smallBanner2Url: string | null;
}

// 메인 베너 정보 수정 [요청]
export interface PatchOwnerBannerApiForm {
  count: string;
  bigBannerUrl: string;
  smallBanner1Url: string;
  smallBanner2Url: string;
  bigBannerFile?: File | null;
  smallBanner1File?: File | null;
  smallBanner2File?: File | null;
  bigBannerFileName: string;
  smallBanner1FileName: string;
  smallBanner2FileName: string;
}
export const defaultPatchOwnerBannerApiForm: PatchOwnerBannerApiForm = {
  count: '',
  bigBannerUrl: '',
  smallBanner1Url: '',
  smallBanner2Url: '',
  bigBannerFile: null,
  smallBanner1File: null,
  smallBanner2File: null,
  bigBannerFileName: '',
  smallBanner1FileName: '',
  smallBanner2FileName: '',
};
