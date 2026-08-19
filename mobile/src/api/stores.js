import { apiFetch } from './client';

export function fetchStores() {
  return apiFetch('/stores', { auth: false });
}
