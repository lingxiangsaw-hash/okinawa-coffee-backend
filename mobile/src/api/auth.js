import { apiFetch } from './client';

export function signup({ name, email, phone, password }) {
  return apiFetch('/auth/signup', { method: 'POST', body: { name, email, phone, password }, auth: false });
}

export function login({ email, password }) {
  return apiFetch('/auth/login', { method: 'POST', body: { email, password }, auth: false });
}
