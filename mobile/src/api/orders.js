import { apiFetch } from './client';

export function placeOrder(payload) {
  return apiFetch('/orders', { method: 'POST', body: payload });
}

export function fetchOrders() {
  return apiFetch('/orders');
}

export function fetchOrder(id) {
  return apiFetch(`/orders/${id}`);
}
