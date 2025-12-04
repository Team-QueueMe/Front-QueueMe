export type Priority = 'High' | 'Medium' | 'Low';
export type Category = 'Work' | 'Study' | 'Event' | 'ETC';
export type Status = 'pending' | 'complete';

export enum PriorityMap {
  urgent = 'High',
  high = 'High',
  medium = 'Medium',
  low = 'Low',
}

export enum CategoryMap {
  work = 'Work',
  study = 'Study',
  event = 'Event',
  etc = 'ETC',
}
