import { apiFetch } from './client';

export function fetchMenu() {
  return apiFetch('/menu', { auth: false });
}

export function fetchSignatureItems() {
  return apiFetch('/menu/signature', { auth: false });
}
