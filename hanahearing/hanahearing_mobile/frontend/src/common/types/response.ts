export interface CommonResponse<T = unknown> {
  code: string;
  message: string;
  result?: T;
}
