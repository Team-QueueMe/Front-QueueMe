const START_HOUR = 0;
const PX_PER_MINUTE = 79 / 60;
export const TODO_VERTICAL_GAP = 8;
const MIN_TODO_HEIGHT = 58;

export const parseTimeToMinutes = (time: string) => {
  let hourStr = '';
  let minuteStr = '';

  if (time.includes('T')) {
    const timePart = time.split('T')[1] ?? '';
    const [h, m] = timePart.split(':');
    hourStr = h ?? '0';
    minuteStr = (m ?? '0').split(/[^\d]/)[0] ?? '0';
  } else {
    const [h, m] = time.split(':');
    hourStr = h ?? '0';
    minuteStr = (m ?? '0').split(/[^\d]/)[0] ?? '0';
  }

  const hoursNum = Number(hourStr);
  const minutesNum = Number(minuteStr);

  if (Number.isNaN(hoursNum) || Number.isNaN(minutesNum)) {
    return 0;
  }

  return hoursNum * 60 + minutesNum;
};

export const getTodoPosition = (start: string, end: string) => {
  const startMinutes = parseTimeToMinutes(start);
  const endMinutes = parseTimeToMinutes(end);

  const rawTop = (startMinutes - START_HOUR * 60) * PX_PER_MINUTE;
  const rawHeight = Math.max(0, endMinutes - startMinutes) * PX_PER_MINUTE;
  const top = rawTop;
  const height = Math.max(MIN_TODO_HEIGHT, rawHeight - TODO_VERTICAL_GAP);

  return { top, height };
};

export const formatHour = (hour: number) => {
  const suffix = hour < 12 ? 'AM' : 'PM';
  const formattedHour = ((hour + 11) % 12) + 1;

  return `${formattedHour} ${suffix}`;
};

export const formatYMD = (d: Date) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
