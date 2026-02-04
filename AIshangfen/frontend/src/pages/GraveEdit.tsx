import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGraveStore } from '../store/grave';
import { Grave } from '../types';

export default function GraveEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { graves, updateGrave } = useGraveStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Grave>>({});

  useEffect(() => {
    const savedGraves = localStorage.getItem('graves');
    if (savedGraves) {
      try {
        const parsedGraves = JSON.parse(savedGraves);
        const grave = parsedGraves.find((g: Grave) => g.id === id);
        if (grave) {
          setFormData(grave);
        }
      } catch (e) {
        console.error('Failed to load grave', e);
      }
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!id) return;

      const updatedGrave = {
        ...formData,
        updatedAt: new Date().toISOString(),
      };

      updateGrave(id, updatedGrave);

      // 更新本地存储
      const savedGraves = localStorage.getItem('graves');
      const graves = savedGraves ? JSON.parse(savedGraves) : [];
      const updatedGraves = graves.map((g: Grave) =>
        g.id === id ? { ...g, ...updatedGrave } : g
      );
      localStorage.setItem('graves', JSON.stringify(updatedGraves));

      navigate(`/graves/${id}`);
    } catch (error) {
      console.error('Failed to update grave', error);
    } finally {
      setLoading(false);
    }
  };

  if (!formData.id) {
    return <div>加载中...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">编辑坟头</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              坟头名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              逝者姓名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.deceasedName || ''}
              onChange={(e) => setFormData({ ...formData, deceasedName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              性别 <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.gender || 'male'}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'male' | 'female' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            >
              <option value="male">男</option>
              <option value="female">女</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              与您的关系 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.relationship || ''}
              onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              出生日期 <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.birthDate || ''}
              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              逝世日期 <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.deathDate || ''}
              onChange={(e) => setFormData({ ...formData, deathDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            生平简介
          </label>
          <textarea
            value={formData.biography || ''}
            onChange={(e) => setFormData({ ...formData, biography: e.target.value })}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate(`/graves/${id}`)}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            取消
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? '保存中...' : '保存修改'}
          </button>
        </div>
      </form>
    </div>
  );
}
