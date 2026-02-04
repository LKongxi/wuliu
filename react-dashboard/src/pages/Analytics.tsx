import React from 'react'
import { Card, Typography } from 'antd'
import AppLayout from '@/components/Layout/AppLayout'

const { Title } = Typography

const AnalyticsPage: React.FC = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <Title level={2}>数据分析</Title>
          <p className="text-gray-600">
            查看详细的数据分析报告和趋势图表。
          </p>
        </div>

        <Card title="数据概览" className="shadow-sm">
          <div className="text-center py-12">
            <p className="text-gray-500">数据分析功能开发中...</p>
          </div>
        </Card>

        <Card title="趋势分析" className="shadow-sm">
          <div className="text-center py-12">
            <p className="text-gray-500">趋势分析图表开发中...</p>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}

export default AnalyticsPage