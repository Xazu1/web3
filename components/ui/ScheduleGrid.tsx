import React from 'react';
import { EventData, ParticipantResponse } from '../../types';
import Card from './Card';
import { STATUS_MAP } from '../../constants';
import { CrownIcon } from '../icons/StatusIcons';

const ScheduleGrid: React.FC<{ eventData: EventData }> = ({ eventData }) => {
  const { dateSlots, responses, vips } = eventData;

  const formatDate = (dateString: string) => {
    try {
        const date = new Date(dateString);
        return {
          date: date.toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' }),
          time: date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', hour12: false })
        };
    } catch {
        return { date: dateString, time: '' };
    }
  };

  const sortedResponses = React.useMemo(() => {
    return [...responses].sort((a, b) => {
      const aIsVip = vips.includes(a.participantName);
      const bIsVip = vips.includes(b.participantName);
      if (aIsVip && !bIsVip) return -1;
      if (!aIsVip && bIsVip) return 1;
      return a.participantName.localeCompare(b.participantName);
    });
  }, [responses, vips]);

  return (
    <Card>
      <h3 className="text-2xl font-bold text-slate-800 mb-4">日程一覧表</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">参加者</th>
              {dateSlots.map(slot => {
                 const f = formatDate(slot.dateTime);
                 return (
                    <th key={slot.id} scope="col" className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">
                        <div>{f.date}</div>
                        <div>{f.time}</div>
                    </th>
                 )
              })}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {sortedResponses.length > 0 ? sortedResponses.map((response: ParticipantResponse, idx: number) => (
              <tr key={response.participantName + idx}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                  <div className="flex items-center">
                    {response.participantName}
                    {vips.includes(response.participantName) && (
                      <CrownIcon className="ml-2 w-4 h-4 text-yellow-500" title="重要人物"/>
                    )}
                  </div>
                </td>
                {dateSlots.map(slot => {
                  const status = response.statuses[slot.id];
                  const statusInfo = status ? STATUS_MAP[status] : null;
                  return (
                    <td key={slot.id} className="px-6 py-4 whitespace-nowrap text-center text-sm text-slate-500">
                      {statusInfo ? (
                        <div className="flex justify-center items-center">
                           <statusInfo.icon className={`w-6 h-6 ${statusInfo.color}`} />
                        </div>
                      ) : '-'}
                    </td>
                  )
                })}
              </tr>
            )) : (
                <tr>
                    <td colSpan={dateSlots.length + 1} className="text-center py-10 text-slate-500">
                        まだ回答がありません。
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default ScheduleGrid;