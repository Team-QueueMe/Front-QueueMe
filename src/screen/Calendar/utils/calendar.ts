const START_HOUR = 0;
const PX_PER_MINUTE = 79 / 60;
const TODO_VERTICAL_GAP = 8;
const MIN_TODO_HEIGHT = 58;

export const parseTimeToMinutes = (time: string) => {
  const [hStr, mStr] = time.split(':');
  const hoursNum = Number(hStr);
  const minutesNum = Number(mStr);
  return hoursNum * 60 + minutesNum;
};

export const getTodoPosition = (start: string, end: string) => {
  const startMinutes = parseTimeToMinutes(start);
  const endMinutes = parseTimeToMinutes(end);

  const rawTop = (startMinutes - START_HOUR * 60) * PX_PER_MINUTE;
  const rawHeight = (endMinutes - startMinutes) * PX_PER_MINUTE;
  const top = rawTop;
  const height = Math.max(MIN_TODO_HEIGHT, rawHeight - TODO_VERTICAL_GAP);

  return { top, height };
};

export const formatHour = (hour: number) => {
  const suffix = hour < 12 ? 'AM' : 'PM';
  const formattedHour = ((hour + 11) % 12) + 1;

  return `${formattedHour} ${suffix}`;
};
