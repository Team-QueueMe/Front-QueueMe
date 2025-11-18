import { IcCalendar, IcProposal, IcUser } from '../asset/icon';
import type { Category } from '../screen/Main/types';

export type Priority = 'High' | 'Medium' | 'Low';

export interface TodoItemData {
  id: string;
  todoTitle: string;
  dueDate: string;
  priority: Priority;
  category: 'Work' | 'Study' | 'Event' | 'ETC';
}

export const DUMMY_TODOS: TodoItemData[] = [
  {
    id: '1',
    todoTitle: '클라우드 시스템 과제하기',
    dueDate: 'Due Today',
    priority: 'High',
    category: 'Work',
  },
  {
    id: '2',
    todoTitle: '팀 미팅 준비하기',
    dueDate: 'Due Tomorrow',
    priority: 'Medium',
    category: 'Work',
  },
  {
    id: '3',
    todoTitle: '기타 작업하기',
    dueDate: 'Due Next Week',
    priority: 'Low',
    category: 'ETC',
  },
  {
    id: '4',
    todoTitle: '클라우드 시스템 과제하기',
    dueDate: 'Due Today',
    priority: 'High',
    category: 'Study',
  },
  {
    id: '5',
    todoTitle: '팀 미팅 준비하기',
    dueDate: 'Due Tomorrow',
    priority: 'Medium',
    category: 'Study',
  },
  {
    id: '6',
    todoTitle: '기타 작업하기',
    dueDate: 'Due Next Week',
    priority: 'Low',
    category: 'ETC',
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
