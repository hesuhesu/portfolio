// 미리보기에서 고른 fileKey가 현재 탭 데이터에 속하면 그걸 쓰고, 아니면 첫 파일로 폴백한다.
export const pickPrintFileKeyForTabValue = (
  tabValue: unknown,
  viewerFileKey: string | undefined,
  getFirstFileKey: (value: unknown) => string | undefined,
): string | undefined => {
  if (!viewerFileKey) return getFirstFileKey(tabValue);
  if (Array.isArray(tabValue)) {
    const hit = tabValue.some(
      (item) =>
        item &&
        typeof item === 'object' &&
        (item as { fileKey?: string }).fileKey === viewerFileKey,
    );
    if (hit) return viewerFileKey;
  } else if (
    tabValue &&
    typeof tabValue === 'object' &&
    (tabValue as { fileKey?: string }).fileKey === viewerFileKey
  ) {
    return viewerFileKey;
  }
  return getFirstFileKey(tabValue);
};
