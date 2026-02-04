import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGraveStore } from '../store/grave';
import { Plus, Edit, Trash2, Flame } from 'lucide-react';
import { formatDate } from '../utils/date';

export default function GraveList() {
  const { graves, setGraves, deleteGrave } = useGraveStore();

  useEffect(() => {
    const savedGraves = localStorage.getItem('graves');
    if (savedGraves) {
      try {
        setGraves(JSON.parse(savedGraves));
      } catch (e) {
        console.error('Failed to load graves', e);
      }
    }
  }, [setGraves]);

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这个坟头吗？此操作不可恢复。')) {
      deleteGrave(id);
      const updatedGraves = graves.filter((g) => g.id !== id);
      localStorage.setItem('graves', JSON.stringify(updatedGraves));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">坟头管理</h1>
        <Link
          to="/graves/create"
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>添加坟头</span>
        </Link>
      </div>

      {graves.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <p className="text-gray-500 mb-4">还没有添加坟头</p>
          <Link
            to="/graves/create"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <Plus className="w-5 h-5" />
            <span>添加第一个坟头</span>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    坟头名称
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    逝者姓名
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    关系
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    香火值
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    创建时间
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {graves.map((grave) => (
                  <tr key={grave.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-gray-900">{grave.name}</span>
                        {grave.hasBuddhaLight && (
                          <div className="ml-2 w-2 h-2 bg-yellow-400 rounded-full buddha-light"></div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {grave.deceasedName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {grave.relationship}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1 text-sm text-gray-900">
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span>{grave.incenseValue}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(grave.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      <Link
                        to={`/graves/${grave.id}`}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        查看
                      </Link>
                      <Link
                        to={`/graves/${grave.id}/edit`}
                        className="text-blue-600 hover:text-blue-900 inline-flex items-center"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        编辑
                      </Link>
                      <button
                        onClick={() => handleDelete(grave.id)}
                        className="text-red-600 hover:text-red-900 inline-flex items-center"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
