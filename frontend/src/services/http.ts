// 최소 의존성 fetch 래퍼

import { buildUrl } from "../config/api";
import { getAuthToken } from "./auth";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface HttpRequestOptions<
  TQuery = Record<string, string | number | boolean | undefined>
> {
  method?: HttpMethod;
  headers?: Record<string, string>;
  query?: TQuery;
  body?: unknown;
  signal?: AbortSignal;
}

export class HttpError extends Error {
  status: number;
  data: unknown;
  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
  }
}

function toQueryString(
  query?: Record<string, string | number | boolean | undefined>
) {
  if (!query) return "";
  const params = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null) params.append(k, String(v));
  });
  const s = params.toString();
  return s ? `?${s}` : "";
}

export async function http<
  TResponse,
  TQuery extends Record<string, string | number | boolean | undefined> = Record<
    string,
    string | number | boolean | undefined
  >
>(path: string, options: HttpRequestOptions<TQuery> = {}): Promise<TResponse> {
  const { method = "GET", headers, query, body, signal } = options;
  const url =
    buildUrl(path) +
    toQueryString(
      query as Record<string, string | number | boolean | undefined>
    );

  // FormData인지 확인
  const isFormData = body instanceof FormData;

  const res = await fetch(url, {
    method,
    headers: {
      // FormData가 아닐 때만 Content-Type 설정
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(getAuthToken() ? { Authorization: `Bearer ${getAuthToken()}` } : {}),
      ...headers,
    },
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
    signal,
  });

  const contentType = res.headers.get("content-type");
  const isJson = contentType?.includes("application/json");
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    throw new HttpError(`HTTP ${res.status} on ${path}`, res.status, data);
  }
  return data as TResponse;
}
