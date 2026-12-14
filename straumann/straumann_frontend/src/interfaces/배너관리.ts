/**
 * 배너 등록 - 요청
 * POST /api/banner
 */
export interface PostBannerApiForm {
  isUse: string;
  connectAddress: string;
  image: File | null;
}

export const defaultPostBannerApiForm: PostBannerApiForm = {
  isUse: 'true',
  connectAddress: '',
  image: null,
};

/**
 * 배너 목록 조회 - 요청
 * GET /api/banner
 */
export interface GetBannerApiForm {}

/**
 * 배너 목록 조회 - 응답
 * GET /api/banner
 */
export interface GetBannerForm {
  bannerId: number;
  isUse: string;
  connectAddress: string;
  originalFileName: string;
  url: string;
}

/**
 * 배너 수정 - 요청
 * PATCH /api/banner
 */
export interface PatchBannerApiForm {
  id: number | null;
  isUse: string;
  connectAddress: string;

  image: File | null;
}

export const defaultPatchBannerApiForm: PatchBannerApiForm = {
  id: null,
  isUse: 'true',
  connectAddress: '',
  image: null,
};

/**
 * 배너 삭제 - 요청
 * DELETE /api/banner
 */
export interface DeleteBannerApiForm {
  id: number | null;
}

export const defaultDeleteBannerApiForm: DeleteBannerApiForm = {
  id: null,
};
