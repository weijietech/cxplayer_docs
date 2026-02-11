import { httpGet } from './http.js';

// 获取 App 版本
export function apiGetAppVersions(data, success, error) {
  httpGet(`/api/noauth/appsettings/keys`, data, success, error);
}