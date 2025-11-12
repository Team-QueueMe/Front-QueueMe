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
    todoTitle: '클라우드 시스템 과제',
    dueDate: 'Due Today',
    priority: 'High',
    category: 'Work',
  },
  {
    id: '2',
    todoTitle: '팀 미팅 준비',
    dueDate: 'Due Tomorrow',
    priority: 'Medium',
    category: 'Work',
  },
  {
    id: '3',
    todoTitle: '어쩌구 저쩌구 어쩌구 저쩌구 어쩌구 저쩌구 어쩌구 저쩌구',
    dueDate: 'Due Next Week',
    priority: 'Low',
    category: 'ETC',
  },
  {
    id: '4',
    todoTitle: '클라우드 시스템 과제',
    dueDate: 'Due Today',
    priority: 'High',
    category: 'Study',
  },
  {
    id: '5',
    todoTitle: '팀 미팅 준비',
    dueDate: 'Due Tomorrow',
    priority: 'Medium',
    category: 'Study',
  },
  {
    id: '6',
    todoTitle: '어쩌구 저쩌구',
    dueDate: 'Due Next Week',
    priority: 'Low',
    category: 'ETC',
  },
];
