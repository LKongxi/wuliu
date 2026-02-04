import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';

dayjs.locale('zh-cn');

// 格式化日期
export const formatDate = (date: string | Date, format = 'YYYY-MM-DD') => {
  return dayjs(date).format(format);
};

// 获取传统节日日期（简化版，实际应该使用农历计算）
export const getFestivalDate = (year: number, festival: string): string => {
  const festivalDates: Record<string, string> = {
    qingming: `${year}-04-05`, // 清明节（简化，实际需要计算）
    zhongyuan: `${year}-08-15`, // 中元节（农历七月十五，简化）
    hanyi: `${year}-10-01`, // 寒衣节（农历十月初一，简化）
    dongzhi: `${year}-12-22`, // 冬至（简化）
    spring: `${year}-02-10`, // 春节（简化）
  };
  return festivalDates[festival] || '';
};

// 计算逝世周年
export const getDeathAnniversary = (deathDate: string, year: number): string => {
  const death = dayjs(deathDate);
  return death.add(year, 'year').format('YYYY-MM-DD');
};

// 判断是否今天
export const isToday = (date: string): boolean => {
  return dayjs(date).isSame(dayjs(), 'day');
};

// 判断是否即将到来（N天内）
export const isComingSoon = (date: string, days: number = 7): boolean => {
  const target = dayjs(date);
  const today = dayjs();
  const diff = target.diff(today, 'day');
  return diff >= 0 && diff <= days;
};
