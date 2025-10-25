export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours > 0) {
    return `${hours}ч ${mins}м`;
  }
  return `${mins}м`;
};

export const formatTimeRange = (start: Date, end: Date): string => {
  return `${start.toLocaleTimeString('ru-RU', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })} - ${end.toLocaleTimeString('ru-RU', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })}`;
};

export const calculateProductivity = (worked: number, planned: number): number => {
  return planned > 0 ? Math.round((worked / planned) * 100) : 0;
};