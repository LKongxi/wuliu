import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGraveStore } from '../store/grave';
import { Edit, Flame, Calendar, User } from 'lucide-react';
import { formatDate } from '../utils/date';

export default function GraveDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { graves, setCurrentGrave } = useGraveStore();

  useEffect(() => {
    const savedGraves = localStorage.getItem('graves');
    if (savedGraves) {
      try {
        const parsedGraves = JSON.parse(savedGraves);
        const grave = parsedGraves.find((g: any) => g.id === id);
        if (grave) {
          setCurrentGrave(grave);
        }
      } catch (e) {
        console.error('Failed to load grave', e);
      }
    }
  }, [id, setCurrentGrave]);

  const grave = graves.find((g) => g.id === id);

  if (!grave) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">坟头不存在</p>
        <Link to="/graves" className="text-primary-600 hover:text-primary-700">
          返回列表
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{grave.name}</h1>
          <p className="text-gray-600 mt-2">{grave.deceasedName}</p>
        </div>
        <div className="flex space-x-3">
          <Link
            to={`/graves/${grave.id}/edit`}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Edit className="w-5 h-5" />
            <span>编辑</span>
          </Link>
          <Link
            to={`/graves/${grave.id}/worship`}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <Flame className="w-5 h-5" />
            <span>祭拜</span>
          </Link>
        </div>
      </div>

      {/* 坟头信息卡片 */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">关系</p>
                <p className="text-lg font-medium text-gray-900">{grave.relationship}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">出生日期</p>
                <p className="text-lg font-medium text-gray-900">{formatDate(grave.birthDate)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">逝世日期</p>
                <p className="text-lg font-medium text-gray-900">{formatDate(grave.deathDate)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm text-gray-500">香火值</p>
                <p className="text-lg font-medium text-gray-900">{grave.incenseValue}</p>
              </div>
            </div>

            {grave.hasBuddhaLight && (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-yellow-400 rounded-full buddha-light"></div>
                <div>
                  <p className="text-sm text-gray-500">佛光状态</p>
                  <p className="text-lg font-medium text-yellow-600">佛光普照</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {grave.biography && (
          <div className="mt-6 pt-6 border-t">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">生平简介</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{grave.biography}</p>
          </div>
        )}

        {grave.photos && grave.photos.length > 0 && (
          <div className="mt-6 pt-6 border-t">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">照片</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {grave.photos.map((photo) => (
                <img
                  key={photo.id}
                  src={photo.photoUrl}
                  alt=""
                  className="w-full h-32 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
