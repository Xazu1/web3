import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveEvent } from '../../services/storageService';
import { DateSlot, EventData } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';
import { CalendarIcon } from '../icons/ActionIcons';

const HomePage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dateSlots, setDateSlots] = useState<DateSlot[]>([{ id: Date.now().toString(), dateTime: '' }]);
  const [vips, setVips] = useState<string[]>(['']);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAddDate = () => {
    setDateSlots([...dateSlots, { id: Date.now().toString(), dateTime: '' }]);
  };

  const handleRemoveDate = (index: number) => {
    setDateSlots(dateSlots.filter((_, i) => i !== index));
  };

  const handleDateChange = (index: number, value: string) => {
    const newDates = [...dateSlots];
    newDates[index].dateTime = value;
    setDateSlots(newDates);
  };

  const handleAddVip = () => {
    setVips([...vips, '']);
  };

  const handleRemoveVip = (index: number) => {
    setVips(vips.filter((_, i) => i !== index));
  };

  const handleVipChange = (index: number, value: string) => {
    const newVips = [...vips];
    newVips[index] = value;
    setVips(newVips);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('イベント名は必須です。');
      return;
    }
    const validDates = dateSlots.filter(d => d.dateTime.trim() !== '');
    if (validDates.length === 0) {
      setError('有効な日時を少なくとも一つ入力してください。');
      return;
    }
    setError(null);

    const eventId = Date.now().toString(36) + Math.random().toString(36).substring(2);
    const cleanedVips = vips.map(v => v.trim()).filter(v => v !== '');

    const newEvent: EventData = {
      id: eventId,
      title,
      description,
      dateSlots: validDates,
      vips: cleanedVips,
      responses: [],
    };

    saveEvent(newEvent);
    navigate(`/event/${eventId}`);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <Card>
        <h2 className="text-2xl font-bold mb-6 text-slate-800">新しいイベントを作成</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input label="イベント名" value={title} onChange={e => setTitle(e.target.value)} required />
          <div>
            <label className="block text-sm font-medium text-slate-700">イベントの説明 (任意)</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
              className="mt-1 block w-full rounded-md border-slate-300 bg-white text-slate-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">候補日時</h3>
            <div className="space-y-2">
              {dateSlots.map((date, index) => (
                <div key={date.id} className="flex items-center space-x-2">
                  <label className="relative flex-grow block w-full rounded-md border border-slate-300 bg-white shadow-sm focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 cursor-pointer hover:border-indigo-400 transition-colors">
                    <div className="flex items-center justify-between p-3">
                      <span className={`sm:text-base ${date.dateTime ? 'text-slate-900' : 'text-slate-400'}`}>
                        {date.dateTime 
                          ? new Date(date.dateTime).toLocaleString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }) 
                          : '日時を選択'}
                      </span>
                      <CalendarIcon className="w-5 h-5 text-slate-500" />
                    </div>
                    <input
                      type="datetime-local"
                      value={date.dateTime}
                      onChange={e => handleDateChange(index, e.target.value)}
                      className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                      required
                    />
                  </label>
                  {dateSlots.length > 1 && (
                    <Button type="button" onClick={() => handleRemoveDate(index)} variant="danger" size="sm">削除</Button>
                  )}
                </div>
              ))}
            </div>
            <Button type="button" onClick={handleAddDate} className="mt-2" variant="secondary" size="sm">日時を追加</Button>
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">重要人物 (任意)</h3>
            <div className="space-y-2">
              {vips.map((vip, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    placeholder="重要人物の名前を入力"
                    value={vip}
                    onChange={e => handleVipChange(index, e.target.value)}
                    className="flex-grow"
                  />
                  <Button type="button" onClick={() => handleRemoveVip(index)} variant="danger" size="sm">削除</Button>
                </div>
              ))}
            </div>
            <Button type="button" onClick={handleAddVip} className="mt-2" variant="secondary" size="sm">重要人物を追加</Button>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="pt-4">
            <Button type="submit" className="w-full sm:w-auto">イベントを作成してリンクを取得</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default HomePage;