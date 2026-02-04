import { useEffect, useState } from 'react';
import { useGraveStore } from '../store/grave';
import { Calendar, Bell, BellOff } from 'lucide-react';
import { formatDate, getFestivalDate, isComingSoon } from '../utils/date';
import { Festival } from '../types';

interface ReminderItem {
  id: string;
  graveId: string;
  graveName: string;
  type: 'festival' | 'birthday' | 'deathday';
  title: string;
  date: string;
  enabled: boolean;
}

export default function Reminders() {
  const { graves } = useGraveStore();
  const [reminders, setReminders] = useState<ReminderItem[]>([]);

  useEffect(() => {
    const savedGraves = localStorage.getItem('graves');
    if (savedGraves) {
      try {
        const parsedGraves = JSON.parse(savedGraves);
        generateReminders(parsedGraves);
      } catch (e) {
        console.error('Failed to load graves', e);
      }
    } else if (graves.length > 0) {
      generateReminders(graves);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [graves]);

  const generateReminders = (gravesList: any[]) => {
    const currentYear = new Date().getFullYear();
    const reminderList: ReminderItem[] = [];

    gravesList.forEach((grave) => {
      // 传统节日提醒
      const festivals = [
        { key: Festival.QINGMING, name: '清明节' },
        { key: Festival.ZHONGYUAN, name: '中元节' },
        { key: Festival.HANYI, name: '寒衣节' },
        { key: Festival.DONGZHI, name: '冬至' },
        { key: Festival.SPRING, name: '春节' },
      ];

      festivals.forEach((festival) => {
        reminderList.push({
          id: `${grave.id}-${festival.key}`,
          graveId: grave.id,
          graveName: grave.name,
          type: 'festival',
          title: `${festival.name} - ${grave.deceasedName}`,
          date: getFestivalDate(currentYear, festival.key),
          enabled: true,
        });
      });

      // 逝者生日提醒
      if (grave.birthDate) {
        reminderList.push({
          id: `${grave.id}-birthday`,
          graveId: grave.id,
          graveName: grave.name,
          type: 'birthday',
          title: `${grave.deceasedName}的生日`,
          date: grave.birthDate,
          enabled: true,
        });
      }

      // 逝世周年提醒
      if (grave.deathDate) {
        const deathYear = new Date(grave.deathDate).getFullYear();
        const yearsSince = currentYear - deathYear;
        if (yearsSince > 0) {
          reminderList.push({
            id: `${grave.id}-deathday`,
            graveId: grave.id,
            graveName: grave.name,
            type: 'deathday',
            title: `${grave.deceasedName}逝世${yearsSince}周年`,
            date: grave.deathDate,
            enabled: true,
          });
        }
      }
    });

    // 按日期排序
    reminderList.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    setReminders(reminderList);
  };

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const upcomingReminders = reminders.filter((r) => r.enabled && isComingSoon(r.date, 30));
  const allReminders = reminders;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">提醒管理</h1>

      {/* 即将到来的提醒 */}
      {upcomingReminders.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-primary-600" />
              <h2 className="text-lg font-semibold text-gray-900">即将到来（30天内）</h2>
            </div>
          </div>
          <div className="p-6 space-y-3">
            {upcomingReminders.map((reminder) => (
              <div
                key={reminder.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{reminder.title}</p>
                    <p className="text-sm text-gray-500">{reminder.graveName}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">{formatDate(reminder.date)}</span>
                  <button
                    onClick={() => toggleReminder(reminder.id)}
                    className={`p-2 rounded ${
                      reminder.enabled
                        ? 'bg-primary-100 text-primary-600'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {reminder.enabled ? (
                      <Bell className="w-5 h-5" />
                    ) : (
                      <BellOff className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 所有提醒 */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">所有提醒</h2>
        </div>
        <div className="p-6">
          {allReminders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">还没有提醒</p>
            </div>
          ) : (
            <div className="space-y-3">
              {allReminders.map((reminder) => (
                <div
                  key={reminder.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">{reminder.title}</p>
                      <p className="text-sm text-gray-500">{reminder.graveName}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{formatDate(reminder.date)}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        reminder.type === 'festival'
                          ? 'bg-blue-100 text-blue-700'
                          : reminder.type === 'birthday'
                          ? 'bg-pink-100 text-pink-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {reminder.type === 'festival'
                        ? '节日'
                        : reminder.type === 'birthday'
                        ? '生日'
                        : '纪念日'}
                    </span>
                    <button
                      onClick={() => toggleReminder(reminder.id)}
                      className={`p-2 rounded ${
                        reminder.enabled
                          ? 'bg-primary-100 text-primary-600'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {reminder.enabled ? (
                        <Bell className="w-5 h-5" />
                      ) : (
                        <BellOff className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
