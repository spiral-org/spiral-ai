export type APIResponse<T> = any;

export type APIError = {
  code: string;
  message: string;
  data: Record<string, any>;
};
