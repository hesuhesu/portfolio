/**
 * @file 내정보 수정 폼 — JWT(한글명) + 직책·부서 옵션 → PUT /api/my body
 */

import {
  defaultPutMyApiForm,
  GetMyForm,
  PutMyApiForm,
} from '../../interfaces/내정보';
import {
  resolveSelectIdByLabel,
  SelectOption,
} from '../utils/selectOptionUtils';
import { stripPhoneDigits } from '../utils/format';

/**
 * JWT의 position/department(한글명)를 options에서 id로 매칭해 useForm 초기값 구성
 */
export const buildPutMyFormFromJwt = (
  jwt: GetMyForm | null | undefined,
  positionOptions?: SelectOption[],
  departmentOptions?: SelectOption[],
): PutMyApiForm => ({
  ...defaultPutMyApiForm,
  name: jwt?.name ?? '',
  email: jwt?.email ?? '',
  // PhoneNumberInput은 숫자만 보관
  phone: stripPhoneDigits(jwt?.phone ?? ''),
  positionId: resolveSelectIdByLabel(positionOptions, jwt?.position),
  departmentId: resolveSelectIdByLabel(departmentOptions, jwt?.department),
});
