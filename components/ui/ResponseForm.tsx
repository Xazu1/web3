import React, { useState, useEffect } from 'react';
import { EventData, ParticipantResponse, ResponseStatusEnum, ResponseStatusValue } from '../../types';
import Card from './Card';
import Input from './Input';
import Button from './Button';
import { STATUS_MAP } from '../../constants';

interface ResponseFormProps {
  eventData: EventData;
  onSubmit: (response: ParticipantResponse) => void;
}

const ResponseForm: React.FC<ResponseFormProps> = ({ eventData, onSubmit }) => {
  const [participantName, setParticipantName] = useState('');
  const [comment, setComment] = useState('');
  const [statuses, setStatuses] = useState<Record<string, ResponseStatusValue>>({});

  useEffect(() => {
    const existingResponse = eventData.responses.find(r => r.participantName === participantName.trim());
    if (existingResponse) {
      setStatuses(existingResponse.statuses);
      setComment(existingResponse.comment || '');
    } else {
      const initialStatuses: Record<string, ResponseStatusValue> = {};
      eventData.dateSlots.forEach(slot => {
        initialStatuses[slot.id] = ResponseStatusEnum.NG;
      });
      setStatuses(initialStatuses);
      setComment('');
    }
  }, [participantName, eventData]);

  const handleStatusChange = (slotId: string, status: ResponseStatusValue) => {
    setStatuses(prev => ({ ...prev, [slotId]: status }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!participantName.trim()) {
      alert('名前を入力してください。');
      return;
    }
    onSubmit({
      participantName: participantName.trim(),
      comment: comment.trim(),
      statuses,
    });
    alert('回答を送信しました！');
  };

  const formatDate = (dateString: string) => {
    try {
        return new Date(dateString).toLocaleString('ja-JP', { dateStyle: 'full', timeStyle: 'short', hour12: false });
    } catch {
        return dateString;
    }
  };

  return (
    <Card>
      <h3 className="text-2xl font-bold text-slate-800 mb-4">あなたの予定を回答・更新</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="あなたの名前"
          value={participantName}
          onChange={e => setParticipantName(e.target.value)}
          placeholder="名前を入力して予定を回答または更新"
          required
        />
        <div>
          <h4 className="text-lg font-medium text-slate-800 mb-3">あなたの予定</h4>
          <div className="space-y-4">
            {eventData.dateSlots.map(slot => (
              <div key={slot.id} className="p-4 bg-slate-50 rounded-lg">
                <p className="font-semibold text-slate-700">{formatDate(slot.dateTime)}</p>
                <div className="flex items-center space-x-2 sm:space-x-4 mt-2">
                  {(Object.keys(STATUS_MAP) as ResponseStatusValue[]).map(statusKey => {
                    const statusInfo = STATUS_MAP[statusKey];
                    const isSelected = statuses[slot.id] === statusKey;
                    return (
                        <button
                          key={statusKey}
                          type="button"
                          onClick={() => handleStatusChange(slot.id, statusKey)}
                          className={`flex-1 flex items-center justify-center p-2 rounded-md text-sm font-medium transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                          ${isSelected ? 'text-white shadow-md' : 'text-slate-700 bg-white hover:bg-slate-100' }
                          ${statusKey === ResponseStatusEnum.OK && isSelected ? 'bg-green-500' : ''}
                          ${statusKey === ResponseStatusEnum.MAYBE && isSelected ? 'bg-yellow-500' : ''}
                          ${statusKey === ResponseStatusEnum.NG && isSelected ? 'bg-red-500' : ''}`}
                        >
                          <statusInfo.icon className={`w-5 h-5 mr-2 ${!isSelected ? statusInfo.color : ''}`} />
                          {statusInfo.label}
                        </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">コメント (任意)</label>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            rows={2}
            className="mt-1 block w-full rounded-md border-slate-300 bg-white text-slate-900 placeholder-slate-400 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="その他、補足など..."
          />
        </div>
        <Button type="submit">回答を送信</Button>
      </form>
    </Card>
  );
};

export default ResponseForm;