import { apiFetch } from './client';

export function fetchMyLoyalty() {
  return apiFetch('/loyalty/me');
}

export function fetchRewards() {
  return apiFetch('/loyalty/rewards', { auth: false });
}

export function redeemReward(rewardId) {
  return apiFetch(`/loyalty/rewards/${rewardId}/redeem`, { method: 'POST' });
}
