
import { EventData } from '../types';

const STORAGE_KEY_PREFIX = 'optimal_event_';

export const saveEvent = (eventData: EventData): void => {
  try {
    const serializedState = JSON.stringify(eventData);
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${eventData.id}`, serializedState);
  } catch (error) {
    console.error("Could not save event to local storage", error);
  }
};

export const getEvent = (eventId: string): EventData | null => {
  try {
    const serializedState = localStorage.getItem(`${STORAGE_KEY_PREFIX}${eventId}`);
    if (serializedState === null) {
      return null;
    }
    return JSON.parse(serializedState) as EventData;
  } catch (error) {
    console.error("Could not retrieve event from local storage", error);
    return null;
  }
};
