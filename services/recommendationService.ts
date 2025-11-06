
import { DateSlot, ParticipantResponse, EventData, Recommendation, ScoreResult, ResponseStatusEnum } from '../types';
import { VIP_MULTIPLIER } from '../constants';

const calculateScoreForSlot = (
  slot: DateSlot,
  responses: ParticipantResponse[],
  vips: string[]
): ScoreResult => {
  let totalScore = 0;
  const totalParticipants = responses.length;
  const totalVips = vips.length;
  let vipAttendingCount = 0;
  let deltaCount = 0;
  let crossCount = 0;

  if (totalParticipants === 0) {
    return {
      score: 0,
      vipAttending: 0,
      totalVips,
      deltaCount: 0,
      crossCount: 0,
      participationRate: 0,
    };
  }

  for (const response of responses) {
    const status = response.statuses[slot.id];
    let baseScore = 0;

    if (status === ResponseStatusEnum.OK) {
      baseScore = 2;
    } else if (status === ResponseStatusEnum.MAYBE) {
      baseScore = 1;
      deltaCount += 1;
    } else if (status === ResponseStatusEnum.NG) {
      crossCount += 1;
    }
    
    const isVip = vips.includes(response.participantName);

    if (isVip) {
      totalScore += baseScore * VIP_MULTIPLIER;
      if (status === ResponseStatusEnum.OK || status === ResponseStatusEnum.MAYBE) {
        vipAttendingCount += 1;
      }
    } else {
      totalScore += baseScore;
    }
  }

  const participationRate = (totalParticipants - crossCount) / totalParticipants;

  return {
    score: totalScore,
    vipAttending: vipAttendingCount,
    totalVips,
    deltaCount,
    crossCount,
    participationRate,
  };
};

export const getRecommendations = (eventData: EventData): Recommendation[] => {
  const recommendations: Recommendation[] = eventData.dateSlots.map(slot => {
    const scoreResult = calculateScoreForSlot(slot, eventData.responses, eventData.vips);
    return {
      slot,
      ...scoreResult,
    };
  });

  recommendations.sort((a, b) => {
    // 1. Sort by score descending
    if (a.score !== b.score) {
      return b.score - a.score;
    }
    // 2. Sort by delta count (burden) ascending
    if (a.deltaCount !== b.deltaCount) {
      return a.deltaCount - b.deltaCount;
    }
    // 3. Sort by cross count (non-participation) ascending
    return a.crossCount - b.crossCount;
  });

  return recommendations;
};
