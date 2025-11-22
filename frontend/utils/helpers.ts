import dayjs from 'dayjs';

export const formatDate = (date: string | undefined): string => {
  if (!date) return '';
  return dayjs(date).format('MMM DD, YYYY');
};

export const formatDateTime = (date: string | undefined): string => {
  if (!date) return '';
  return dayjs(date).format('MMM DD, YYYY HH:mm');
};

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'high':
      return '#ff4d4f';
    case 'medium':
      return '#faad14';
    case 'low':
      return '#52c41a';
    default:
      return '#d9d9d9';
  }
};

export const getPriorityText = (priority: string): string => {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
};

export const isOverdue = (dueDate: string | undefined): boolean => {
  if (!dueDate) return false;
  return dayjs(dueDate).isBefore(dayjs());
};