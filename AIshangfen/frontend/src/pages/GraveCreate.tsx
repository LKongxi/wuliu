import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGraveStore } from '../store/grave';
import { useAuthStore } from '../store/auth';
import { Grave } from '../types';

export default function GraveCreate() {
  const navigate = useNavigate();
  const { addGrave } = useGraveStore();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Grave>>({
    name: '',
    deceasedName: '',
    gender: 'male',
    birthDate: '',
    deathDate: '',
    relationship: '',
    biography: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newGrave: Grave = {
        id: Date.now().toString(),
        userId: user?.id || '',
        name: formData.name || '',
        deceasedName: formData.deceasedName || '',
        gender: formData.gender || 'male',
        birthDate: formData.birthDate || '',
        deathDate: formData.deathDate || '',
        relationship: formData.relationship || '',
        biography: formData.biography || '',
        photos: [],
        incenseValue: 0,
        hasBuddhaLight: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addGrave(newGrave);
      
      // 保存到本地存储
      const savedGraves = localStorage.getItem('graves');
      const graves = savedGraves ? JSON.parse(savedGraves) : [];
      graves.push(newGrave);
      localStorage.setItem('graves', JSON.stringify(graves));

      navigate('/graves');
    } catch (error) {
      console.error('Failed to create grave', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">添加坟头</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              坟头名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              placeholder="如：先父XXX之墓"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              逝者姓名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.deceasedName}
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
              value={formData.gender}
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
              value={formData.relationship}
              onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              placeholder="如：父亲、母亲、祖父等"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              出生日期 <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.birthDate}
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
              value={formData.deathDate}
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
            value={formData.biography}
            onChange={(e) => setFormData({ ...formData, biography: e.target.value })}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            placeholder="请输入逝者的生平事迹、成就、性格特点等..."
          />
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/graves')}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            取消
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? '创建中...' : '创建坟头'}
          </button>
        </div>
      </form>
    </div>
  );
}
