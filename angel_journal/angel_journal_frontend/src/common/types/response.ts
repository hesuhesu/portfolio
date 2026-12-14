import { AxiosHeaders } from 'axios';

export interface ErrorType {
  code: string;
  message?: string;
  result?: any | null;
}

export interface SuccessType<T> {
  code: string;
  result: T | undefined;
  message?: string;
}

export interface DefaultResType<T = any> {
  config: any;
  data: SuccessType<T> | ErrorType;
  headers: AxiosHeaders;
  request: XMLHttpRequest;
  status: number;
  statusText: string;
}
