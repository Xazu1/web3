import React from 'react';
import { Recommendation } from '../../types';
import Card from './Card';
import { CrownIcon, UsersIcon, CheckCircleIcon, TriangleIcon, XCircleIcon } from '../icons/StatusIcons';

const RecommendationItem: React.FC<{ recommendation: Recommendation, rank: number }> = ({ recommendation, rank }) => {
  const { slot, score, participationRate, vipAttending, totalVips, deltaCount, crossCount } = recommendation;

  const formatDate = (dateString: string) => {
    try {
        return new Date(dateString).toLocaleString('ja-JP', { dateStyle: 'medium', timeStyle: 'short', hour12: false });
    } catch {
        return dateString;
    }
  };

  const getRankClasses = (rank: number) => {
    switch(rank) {
      case 1: return 'border-yellow-400 bg-yellow-50';
      case 2: return 'border-slate-300 bg-slate-50';
      case 3: return 'border-orange-300 bg-orange-50';
      default: return 'border-slate-200 bg-white';
    }
  }

  return (
    <li className={`p-4 rounded-lg border-2 shadow-sm ${getRankClasses(rank)}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <span className={`text-2xl font-bold ${rank === 1 ? 'text-yellow-500' : (rank === 2 ? 'text-slate-500' : 'text-orange-500')}`}>#{rank}</span>
          <div className="ml-4">
            <p className="text-lg font-bold text-slate-800">{formatDate(slot.dateTime)}</p>
            <p className="text-sm font-medium text-slate-600">スコア: <span className="font-bold">{score}</span></p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center justify-end text-lg font-semibold text-green-600">
            <UsersIcon className="w-5 h-5 mr-1.5"/>
            <span>{(participationRate * 100).toFixed(0)}%</span>
          </div>
          <p className="text-sm text-slate-500">参加率</p>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
        <div className="flex items-center font-medium">
          <CrownIcon className="w-4 h-4 mr-1.5 text-yellow-500" />
          重要人物: {vipAttending}/{totalVips}
        </div>
        <div className="flex items-center">
          <TriangleIcon className="w-4 h-4 mr-1.5 text-yellow-500" />
          未定: {deltaCount}
        </div>
        <div className="flex items-center">
          <XCircleIcon className="w-4 h-4 mr-1.5 text-red-500" />
          不参加: {crossCount}
        </div>
      </div>
    </li>
  );
};

const RecommendationList: React.FC<{ recommendations: Recommendation[] }> = ({ recommendations }) => {
  return (
    <Card>
      <h3 className="text-2xl font-bold text-slate-800 mb-4">おすすめ日時 Top 3</h3>
      {recommendations.length > 0 ? (
        <ul className="space-y-3">
          {recommendations.map((rec, index) => (
            <RecommendationItem key={rec.slot.id} recommendation={rec} rank={index + 1} />
          ))}
        </ul>
      ) : (
        <p className="text-slate-500">まだ回答がありません。回答が送信されると、おすすめ日時がここに表示されます。</p>
      )}
    </Card>
  );
};

export default RecommendationList;