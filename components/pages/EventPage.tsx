import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEvent, saveEvent } from '../../services/storageService';
import { getRecommendations } from '../../services/recommendationService';
import { EventData, Recommendation, ParticipantResponse } from '../../types';
import RecommendationList from '../ui/RecommendationList';
import ScheduleGrid from '../ui/ScheduleGrid';
import ResponseForm from '../ui/ResponseForm';
import Button from '../ui/Button';
import EditEventModal from '../ui/EditEventModal';
import { EditIcon } from '../icons/ActionIcons';

const EventPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const [eventData, setEventData] = useState<EventData | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!eventId) {
      navigate('/');
      return;
    }
    const data = getEvent(eventId);
    if (data) {
      setEventData(data);
    }
    setIsLoading(false);
  }, [eventId, navigate]);

  useEffect(() => {
    if (eventData) {
      const newRecommendations = getRecommendations(eventData);
      setRecommendations(newRecommendations);
    }
  }, [eventData]);

  const handleResponseSubmit = useCallback((response: ParticipantResponse) => {
    setEventData(prevData => {
      if (!prevData) return null;
      
      const newResponses = [...prevData.responses];
      const existingResponseIndex = newResponses.findIndex(
        r => r.participantName === response.participantName
      );

      if (existingResponseIndex > -1) {
        newResponses[existingResponseIndex] = response;
      } else {
        newResponses.push(response);
      }

      const updatedEventData = { ...prevData, responses: newResponses };
      saveEvent(updatedEventData);
      return updatedEventData;
    });
  }, []);

  const handleEventUpdate = useCallback((updatedEvent: EventData) => {
    saveEvent(updatedEvent);
    setEventData(updatedEvent);
    setIsEditModalOpen(false);
  }, []);

  if (isLoading) {
    return <div className="text-center py-10">読み込み中...</div>;
  }

  if (!eventData) {
    return (
      <div className="text-center py-10 max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-red-600">イベントが見つかりません</h2>
          <p className="mt-2 text-slate-600">お探しのイベントは存在しないか、リンクが間違っています。</p>
          <Button onClick={() => navigate('/')} className="mt-6">新しいイベントを作成</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">{eventData.title}</h2>
            {eventData.description && <p className="mt-2 text-slate-600 max-w-2xl">{eventData.description}</p>}
          </div>
          <Button variant="secondary" onClick={() => setIsEditModalOpen(true)}>
            <EditIcon className="w-5 h-5 mr-2" />
            イベントを編集
          </Button>
        </div>
      </div>
      
      <RecommendationList recommendations={recommendations.slice(0, 3)} />
      <ScheduleGrid eventData={eventData} />
      <ResponseForm eventData={eventData} onSubmit={handleResponseSubmit} />

      {isEditModalOpen && (
        <EditEventModal
          eventData={eventData}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleEventUpdate}
        />
      )}
    </div>
  );
};

export default EventPage;