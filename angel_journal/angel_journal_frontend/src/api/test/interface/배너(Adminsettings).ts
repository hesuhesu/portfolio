export interface PatchOwnerBannerApiForm {
  count?: string;
  bigBannerUrl?: string;
  smallBanner1Url?: string;
  smallBanner2Url?: string;

  bigBannerFile?: File | null;
  smallBanner1File?: File | null;
  smallBanner2File?: File | null;
}

export const defaultPatchOwnerBannerApiForm: PatchOwnerBannerApiForm = {
  count: '',
  bigBannerUrl: '',
  smallBanner1Url: '',
  smallBanner2Url: '',
  bigBannerFile: null,
  smallBanner1File: null,
  smallBanner2File: null,
};

export interface GetBannerApiForm {}

export interface GetBannerForm {
  count?: number | null;
  bigBannerFile?: string;
  bigBannerFileName?: string;
  bigBannerUrl?: string;
  smallBanner1File?: string;
  smallBanner1FileName?: string;
  smallBanner1Url?: string;
  smallBanner2File?: string;
  smallBanner2FileName?: string;
  smallBanner2Url?: string;
}
