export type Priority = 'High' | 'Medium' | 'Low';
export type Category = 'Meeting' | 'Study' | 'Event' | 'ETC';
export type Status = 'pending' | 'complete';

export enum PriorityMap {
  urgent = 'High',
  high = 'High',
  normal = 'Medium',
  low = 'Low',
}

export enum CategoryMap {
  meeting = 'Meeting',
  study = 'Study',
  event = 'Event',
  etc = 'ETC',
}
