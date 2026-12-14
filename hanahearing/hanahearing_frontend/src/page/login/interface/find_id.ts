export interface FindIdApiForm {
  email: string;
}
export interface FindIdForm extends FindIdApiForm {
  name: string;
  authNumber: string | null;
  authState: boolean;
}

export const defaultFindIdForm: FindIdForm = {
  name: '',
  email: '',
  authNumber: null,
  authState: false,
};
