export interface PatchOwnerMedicineRequestOidApiForm {
  oid: string | number;

  memberOid: number | null;
  company: string;
  name: string;
  packageUnit: string;
  state: number | null;
  note?: string;
  link?: string;
}

export const defaultPatchOwnerMedicineRequestOidApiForm: PatchOwnerMedicineRequestOidApiForm =
  {
    oid: '',
    memberOid: null,
    company: '',
    name: '',
    packageUnit: '',
    state: null,
    note: '',
    link: '',
  };

export interface GetOwnerMedicineRequestApiForm {
  state?: string;
  startDate?: string;
  endDate?: string;
  keyword?: string;
}

export const defaultGetOwnerMedicineRequestApiForm: GetOwnerMedicineRequestApiForm =
  {
    state: '',
    startDate: '',
    endDate: '',
    keyword: '',
  };
