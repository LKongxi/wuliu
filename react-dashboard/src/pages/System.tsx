import React from 'react'
import { Card, Typography } from 'antd'
import AppLayout from '@/components/Layout/AppLayout'

const { Title } = Typography

const SystemPage: React.FC = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <Title level={2}>系统管理</Title>
          <p className="text-gray-600">
            在这里管理系统设置、用户权限和配置信息。
          </p>
        </div>

        <Card title="系统信息" className="shadow-sm">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-700">系统版本</h3>
                <p className="text-gray-600">v1.0.0</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700">最后更新</h3>
                <p className="text-gray-600">2024-01-15</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700">运行时间</h3>
                <p className="text-gray-600">99.9%</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700">数据库状态</h3>
                <p className="text-gray-600">正常</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="用户管理" className="shadow-sm">
          <div className="text-center py-12">
            <p className="text-gray-500">用户管理功能开发中...</p>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}

export default SystemPage