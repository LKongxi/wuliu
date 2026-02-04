import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGraveStore } from '../store/grave';
import { useTranslation } from '../hooks/useTranslation';
import { Flame, Check } from 'lucide-react';
import { formatDate } from '../utils/date';

// 免费商品列表
const freeProducts = [
  { id: '1', name: '普通香', category: 'incense', incenseValue: 10, price: 0 },
  { id: '2', name: '普通水果', category: 'offering', incenseValue: 5, price: 0 },
  { id: '3', name: '普通鲜花', category: 'offering', incenseValue: 5, price: 0 },
];

export default function Worship() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { graves, updateGrave } = useGraveStore();
  const { t } = useTranslation();
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const grave = graves.find((g) => g.id === id);

  useEffect(() => {
    const savedGraves = localStorage.getItem('graves');
    if (savedGraves) {
      try {
        const parsedGraves = JSON.parse(savedGraves);
        const foundGrave = parsedGraves.find((g: any) => g.id === id);
        if (!foundGrave) {
          navigate('/graves');
        }
      } catch (e) {
        console.error('Failed to load grave', e);
      }
    }
  }, [id, navigate]);

  if (!grave) {
    return <div>{t('common.loading')}</div>;
  }

  const toggleProduct = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const calculateTotalIncense = () => {
    return selectedProducts.reduce((total, productId) => {
      const product = freeProducts.find((p) => p.id === productId);
      return total + (product?.incenseValue || 0);
    }, 0);
  };

  const handleWorship = async () => {
    if (selectedProducts.length === 0) {
      alert(t('worship.selectAtLeastOne'));
      return;
    }

    setLoading(true);

    try {
      const incenseValue = calculateTotalIncense();
      const newIncenseValue = grave.incenseValue + incenseValue;

      // 随机生成佛光（概率与香火值相关）
      const hasBuddhaLight = Math.random() < Math.min(newIncenseValue / 1000, 0.3);

      updateGrave(grave.id, {
        incenseValue: newIncenseValue,
        hasBuddhaLight: hasBuddhaLight || grave.hasBuddhaLight,
        updatedAt: new Date().toISOString(),
      });

      // 更新本地存储
      const savedGraves = localStorage.getItem('graves');
      const graves = savedGraves ? JSON.parse(savedGraves) : [];
      const updatedGraves = graves.map((g: any) =>
        g.id === grave.id
          ? {
              ...g,
              incenseValue: newIncenseValue,
              hasBuddhaLight: hasBuddhaLight || g.hasBuddhaLight,
              updatedAt: new Date().toISOString(),
            }
          : g
      );
      localStorage.setItem('graves', JSON.stringify(updatedGraves));

      // 保存祭拜记录
      const worshipRecord = {
        id: Date.now().toString(),
        userId: grave.userId,
        graveId: grave.id,
        productIds: selectedProducts,
        message,
        incenseValue,
        createdAt: new Date().toISOString(),
      };

      const savedRecords = localStorage.getItem('worship-records');
      const records = savedRecords ? JSON.parse(savedRecords) : [];
      records.push(worshipRecord);
      localStorage.setItem('worship-records', JSON.stringify(records));

      setShowSuccess(true);
      setTimeout(() => {
        navigate(`/graves/${grave.id}`);
      }, 2000);
    } catch (error) {
      console.error('Failed to worship', error);
      alert('祭拜失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {t('worship.worshipFor')} {grave.name}
      </h1>

      {showSuccess ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{t('worship.success')}</h2>
            <p className="text-gray-600">{t('worship.successMessage', { name: grave.deceasedName })}</p>
          </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          {/* 坟头信息 */}
          <div className="border-b pb-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{grave.deceasedName}</h2>
            <p className="text-sm text-gray-600">
              {grave.relationship} · {t('worship.deathDate')}: {formatDate(grave.deathDate)}
            </p>
            <div className="mt-2 flex items-center space-x-2">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm text-gray-600">
                {t('grave.currentIncense')}: {grave.incenseValue}
              </span>
            </div>
          </div>

          {/* 选择香火 */}
          <div>
            <h3 className="text-md font-semibold text-gray-900 mb-3">{t('worship.selectIncense')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {freeProducts
                .filter((p) => p.category === 'incense')
                .map((product) => (
                  <button
                    key={product.id}
                    onClick={() => toggleProduct(product.id)}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      selectedProducts.includes(product.id)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{product.name}</span>
                      {selectedProducts.includes(product.id) && (
                        <Check className="w-5 h-5 text-primary-600" />
                      )}
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span>+{product.incenseValue} {t('worship.incenseValue')}</span>
                    </div>
                    <div className="text-sm text-green-600 mt-1">{t('worship.free')}</div>
                  </button>
                ))}
            </div>
          </div>

          {/* 选择祭品 */}
          <div>
            <h3 className="text-md font-semibold text-gray-900 mb-3">{t('worship.selectOffering')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {freeProducts
                .filter((p) => p.category === 'offering')
                .map((product) => (
                  <button
                    key={product.id}
                    onClick={() => toggleProduct(product.id)}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      selectedProducts.includes(product.id)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{product.name}</span>
                      {selectedProducts.includes(product.id) && (
                        <Check className="w-5 h-5 text-primary-600" />
                      )}
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span>+{product.incenseValue} {t('worship.incenseValue')}</span>
                    </div>
                    <div className="text-sm text-green-600 mt-1">{t('worship.free')}</div>
                  </button>
                ))}
            </div>
          </div>

          {/* 祭拜寄语 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('worship.message')} ({t('common.optional')})
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              placeholder={t('worship.messagePlaceholder')}
            />
          </div>

          {/* 总计 */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">{t('worship.totalIncense')}</span>
              <span className="text-xl font-bold text-primary-600">
                +{calculateTotalIncense()}
              </span>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex justify-end space-x-4">
            <button
              onClick={() => navigate(`/graves/${grave.id}`)}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              {t('common.cancel')}
            </button>
            <button
              onClick={handleWorship}
              disabled={loading || selectedProducts.length === 0}
              className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 flex items-center space-x-2 shadow-sm hover:shadow-md transition-all"
            >
              <Flame className="w-5 h-5" />
              <span>{loading ? t('worship.worshipping') : t('worship.confirm')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
