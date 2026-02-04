import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGraveStore } from '../store/grave';
import { useAuthStore } from '../store/auth';
import { useTranslation } from '../hooks/useTranslation';
import { Plus, Flame, Calendar } from 'lucide-react';
import { formatDate } from '../utils/date';

export default function Dashboard() {
  const { graves, setGraves } = useGraveStore();
  const { user } = useAuthStore();
  const { t } = useTranslation();

  useEffect(() => {
    // 从本地存储加载坟头数据
    const savedGraves = localStorage.getItem('graves');
    if (savedGraves) {
      try {
        const parsedGraves = JSON.parse(savedGraves);
        setGraves(parsedGraves);
      } catch (e) {
        console.error('Failed to load graves', e);
      }
    }
  }, [setGraves]);

  const totalIncense = graves.reduce((sum, grave) => sum + grave.incenseValue, 0);
  const gravesWithLight = graves.filter((g) => g.hasBuddhaLight).length;

  // 获取即将到来的提醒（简化版）
  const upcomingReminders = graves.slice(0, 3).map((grave) => ({
    id: grave.id,
    title: `${grave.deceasedName}的纪念日`,
    date: grave.deathDate,
    graveName: grave.name,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('app.welcome')}，{user?.username}
        </h1>
        <Link
          to="/graves/create"
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm hover:shadow-md"
        >
          <Plus className="w-5 h-5" />
          <span>{t('grave.create')}</span>
        </Link>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('grave.totalGraves')}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{graves.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <Plus className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('grave.totalIncense')}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalIncense}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('grave.gravesWithLight')}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{gravesWithLight}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-yellow-400 rounded-full buddha-light"></div>
            </div>
          </div>
        </div>
      </div>

      {/* 坟头列表 */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">{t('grave.myGraves')}</h2>
        </div>
        <div className="p-6">
          {graves.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">{t('grave.noGraves')}</p>
              <Link
                to="/graves/create"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 shadow-sm hover:shadow-md transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>{t('grave.addFirst')}</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {graves.map((grave) => (
                <Link
                  key={grave.id}
                  to={`/graves/${grave.id}`}
                  className="border rounded-lg p-4 hover:shadow-md transition-all hover:border-primary-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{grave.name}</h3>
                    {grave.hasBuddhaLight && (
                      <div className="w-3 h-3 bg-yellow-400 rounded-full buddha-light"></div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{grave.deceasedName}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      {t('grave.incenseValue')}: {grave.incenseValue}
                    </span>
                    <span className="text-gray-400">{formatDate(grave.updatedAt, 'MM-DD')}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 即将到来的提醒 */}
      {upcomingReminders.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">{t('dashboard.upcomingReminders')}</h2>
            </div>
          </div>
          <div className="p-6 space-y-3">
            {upcomingReminders.map((reminder) => (
              <div key={reminder.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{reminder.title}</p>
                    <p className="text-sm text-gray-500">{reminder.graveName}</p>
                  </div>
                <span className="text-sm text-gray-600">{formatDate(reminder.date)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
