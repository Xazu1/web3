import React from 'react';
import { ResponseStatusEnum, ResponseStatusValue } from './types';
import { CheckCircleIcon, TriangleIcon, XCircleIcon } from './components/icons/StatusIcons';

export const VIP_MULTIPLIER = 10;

export const STATUS_MAP: Record<ResponseStatusValue, { label: string; symbol: string; icon: React.FC<{className?: string}>; color: string; score: number; }> = {
  [ResponseStatusEnum.OK]: { label: '参加', symbol: '◯', icon: CheckCircleIcon, color: 'text-green-500', score: 2 },
  [ResponseStatusEnum.MAYBE]: { label: '未定', symbol: '△', icon: TriangleIcon, color: 'text-yellow-500', score: 1 },
  [ResponseStatusEnum.NG]: { label: '不参加', symbol: '✕', icon: XCircleIcon, color: 'text-red-500', score: 0 },
};