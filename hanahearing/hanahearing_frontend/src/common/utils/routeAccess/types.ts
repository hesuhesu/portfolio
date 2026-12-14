/** menuList 항목과 동일한 shape로 prefix 수집에만 사용 */
export type MenuLike = {
  path: string;
  activeUrls?: string[];
  excludeRoles?: string[];
  children?: { path: string; containUrl?: string[] }[];
};
