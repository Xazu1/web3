import React, { useState } from 'react';
import { EventData, DateSlot } from '../../types';
import Modal from './Modal';
import Input from './Input';
import Button from './Button';
import { CalendarIcon } from '../icons/ActionIcons';

interface EditEventModalProps {
  eventData: EventData;
  onClose: () => void;
  onSave: (updatedEvent: EventData) => void;
}

const EditEventModal: React.FC<EditEventModalProps> = ({ eventData, onClose, onSave }) => {
  const [title, setTitle] = useState(eventData.title);
  const [description, setDescription] = useState(eventData.description || '');
  const [dateSlots, setDateSlots] = useState<DateSlot[]>([...eventData.dateSlots]);
  const [vips, setVips] = useState<string[]>([...eventData.vips, '']); // Add an empty one for easy adding

  const handleAddDate = () => {
    setDateSlots([...dateSlots, { id: Date.now().toString(), dateTime: '' }]);
  };

  const handleRemoveDate = (id: string) => {
    setDateSlots(dateSlots.filter(d => d.id !== id));
  };

  const handleDateChange = (id: string, value: string) => {
    setDateSlots(dateSlots.map(d => d.id === id ? { ...d, dateTime: value } : d));
  };

  const handleVipChange = (index: number, value: string) => {
    const newVips = [...vips];
    newVips[index] = value;
    if (index === vips.length - 1 && value.trim() !== '') {
        newVips.push('');
    }
    setVips(newVips);
  };
  
  const handleRemoveVip = (index: number) => {
    setVips(vips.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const updatedEvent: EventData = {
      ...eventData,
      title: title.trim(),
      description: description.trim(),
      dateSlots: dateSlots.filter(d => d.dateTime.trim() !== ''),
      vips: vips.map(v => v.trim()).filter(v => v !== ''),
    };
    onSave(updatedEvent);
  };

  return (
    <Modal title="イベントを編集" onClose={onClose}>
      <div className="space-y-4">
        <Input label="イベント名" value={title} onChange={e => setTitle(e.target.value)} required />
        <div>
          <label className="block text-sm font-medium text-slate-700">イベントの説明</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            className="mt-1 block w-full rounded-md border-slate-300 bg-white text-slate-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <h3 className="text-md font-medium text-slate-800 mb-2">候補日時</h3>
          <div className="space-y-2">
            {dateSlots.map(date => (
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
                    onChange={e => handleDateChange(date.id, e.target.value)}
                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </label>
                <Button type="button" onClick={() => handleRemoveDate(date.id)} variant="danger" size="sm">削除</Button>
              </div>
            ))}
          </div>
          <Button type="button" onClick={handleAddDate} className="mt-2" variant="secondary" size="sm">日時を追加</Button>
        </div>
        <div>
          <h3 className="text-md font-medium text-slate-800 mb-2">重要人物</h3>
          <div className="space-y-2">
            {vips.map((vip, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Input
                  placeholder="重要人物の名前を入力"
                  value={vip}
                  onChange={e => handleVipChange(index, e.target.value)}
                />
                {vip.trim() !== '' && <Button type="button" onClick={() => handleRemoveVip(index)} variant="danger" size="sm">削除</Button>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-end space-x-3">
        <Button variant="secondary" onClick={onClose}>キャンセル</Button>
        <Button onClick={handleSave}>変更を保存</Button>
      </div>
    </Modal>
  );
};

export default EditEventModal;