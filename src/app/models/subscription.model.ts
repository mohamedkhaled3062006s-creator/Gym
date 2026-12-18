import { Member } from './member.model';
import { Plan } from './plan.model';

export interface Subscription {
  id: number;
  status: string;
  startDate: string;
  endDate: string;
  member: Member;
  plan: Plan | null;
}
