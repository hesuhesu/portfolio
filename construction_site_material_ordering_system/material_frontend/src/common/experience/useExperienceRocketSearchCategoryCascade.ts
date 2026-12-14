/**
 * @file 체험 모드 — 운영 useRocketSearchCategoryCascade 와 동일 플로우, LS 자재 DATA 소스
 */
import { useRocketSearchCategoryCascade } from '../hooks/useRocketSearchCategoryCascade';
import {
  useExperienceGetMaterialSearchCategory,
  useExperienceGetMaterialSearchMaterial,
} from './materialSearchExperienceHooks';

type CascadeParams = Parameters<typeof useRocketSearchCategoryCascade>[0];

/** 체험용 로켓검색 cascade — API 대신 materialRegisterExperienceStore */
export const useExperienceRocketSearchCategoryCascade = (
  params: Omit<
    CascadeParams,
    'categoryQueryHook' | 'materialQueryHook'
  >,
) =>
  useRocketSearchCategoryCascade({
    ...params,
    categoryQueryHook: useExperienceGetMaterialSearchCategory,
    materialQueryHook: useExperienceGetMaterialSearchMaterial,
  });
