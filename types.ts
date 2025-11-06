
export enum ResponseStatusEnum {
  OK = 'OK',
  MAYBE = 'MAYBE',
  NG = 'NG'
}

export type ResponseStatusValue = ResponseStatusEnum.OK | ResponseStatusEnum.MAYBE | ResponseStatusEnum.NG;

export interface DateSlot {
  id: string;
  dateTime: string;
}

export interface ParticipantResponse {
  participantName: string;
  comment?: string;
  statuses: Record<string, ResponseStatusValue>;
}

export interface EventData {
  id: string;
  title: string;
  description?: string;
  dateSlots: DateSlot[];
  vips: string[];
  responses: ParticipantResponse[];
}

export interface ScoreResult {
  score: number;
  vipAttending: number;
  totalVips: number;
  deltaCount: number;
  crossCount: number;
  participationRate: number;
}

export interface Recommendation extends ScoreResult {
  slot: DateSlot;
}
