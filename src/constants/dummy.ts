import { IcCalendar, IcProposal, IcUser } from '../asset/icon';
import type { Category, Status } from '../screen/Main/types';

export type Priority = 'High' | 'Medium' | 'Low';

export interface TodoItemData {
  id: string;
  name: string;
  description: string;
  due_date: string;
  priority: Priority;
  category: Category;
  status: Status;
  created_at: string;
  updated_at: string;
}

export const DUMMY_TODOS: TodoItemData[] = [
  {
    id: '1',
    name: '클라우드 시스템 과제하기',
    description: '클라우드 시스템 과제를 하기',
    due_date: '2025-12-04',
    priority: 'High',
    category: 'Study',
    status: 'pending',
    created_at: '2025-12-04T00:00:00',
    updated_at: '2025-12-04T00:00:00',
  },
  {
    id: '2',
    name: '팀 미팅 준비하기',
    description: '팀 미팅 준비를 하기',
    due_date: '2025-12-05',
    priority: 'Medium',
    category: 'Work',
    status: 'pending',
    created_at: '2025-12-05T00:00:00',
    updated_at: '2025-12-05T00:00:00',
  },
  {
    id: '3',
    name: '클라우드 시스템 과제하기',
    description: '클라우드 시스템 과제를 하기',
    due_date: '2025-12-06',
    priority: 'Low',
    category: 'ETC',
    status: 'pending',
    created_at: '2025-12-06T00:00:00',
    updated_at: '2025-12-06T00:00:00',
  },
];

export type TodoInfo = {
  id: string;
  title: string;
  start: string; // HH:mm
  end: string; // HH:mm
  outlined?: boolean;
  note?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  category: Category;
};

export const TODO_INFOS: TodoInfo[] = [
  {
    id: '1',
    title: '알고리즘 공부하기',
    start: '07:00',
    end: '08:00',
    icon: IcCalendar,
    category: 'Study',
  },
  {
    id: '2',
    title: '회의하기',
    start: '10:00',
    end: '11:00',
    icon: IcUser,
    category: 'Work',
  },
  {
    id: '3',
    title: '프로젝트 제안서 초안 작성하기',
    start: '11:00',
    end: '11:45',
    icon: IcProposal,
    outlined: true,
    note: 'Est. 45 minutes',
    category: 'Event',
  },
  {
    id: '4',
    title: '회의하기',
    start: '1:00',
    end: '2:00',
    icon: IcUser,
    category: 'Work',
  },
  {
    id: '5',
    title: '회의하기',
    start: '14:00',
    end: '15:00',
    icon: IcUser,
    category: 'Work',
  },
  {
    id: '6',
    title: '회의하기',
    start: '8:00',
    end: '9:00',
    icon: IcUser,
    category: 'Work',
  },
];
