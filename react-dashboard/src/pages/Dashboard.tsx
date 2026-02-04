import React from 'react'
import { Card, Row, Col, Typography, Space, Statistic, Button } from 'antd'
import { 
  ArrowUpOutlined, 
  ArrowDownOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  LineChartOutlined
} from '@ant-design/icons'
import { useAuthStore } from '@/store/auth'
import AppLayout from '@/components/Layout/AppLayout'
import LineChart from '@/components/Charts/LineChart'
import BarChart from '@/components/Charts/BarChart'
import { ChartData } from '@/types'

const { Title, Text } = Typography

const DashboardPage: React.FC = () => {
  const { user } = useAuthStore()

  // 模拟图表数据
  const lineChartData: ChartData = {
    xAxis: ['1月', '2月', '3月', '4月', '5月', '6月'],
    series: [
      {
        name: '销售额',
        data: [120, 200, 150, 80, 70, 110],
        type: 'line',
      },
      {
        name: '访问量',
        data: [220, 182, 191, 234, 290, 330],
        type: 'line',
      },
    ],
  }

  const barChartData: ChartData = {
    xAxis: ['产品A', '产品B', '产品C', '产品D', '产品E'],
    series: [
      {
        name: '销量',
        data: [320, 302, 301, 334, 390],
        type: 'bar',
      },
      {
        name: '库存',
        data: [120, 132, 101, 134, 90],
        type: 'bar',
      },
    ],
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* 欢迎信息 */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-lg">
          <Title level={3} className="!text-white !mb-2">
            欢迎回来，{user?.username}！
          </Title>
          <Text className="text-blue-100 text-base">
            今天是美好的一天，让我们开始工作吧！
          </Text>
        </div>

        {/* 统计卡片 */}
        <Row gutter={16}>
          <Col span={6}>
            <Card>
              <Statistic
                title="总用户数"
                value={1128}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#3f8600' }}
                suffix={
                  <span className="text-green-500">
                    <ArrowUpOutlined /> 12%
                  </span>
                }
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="订单数"
                value={93}
                prefix={<ShoppingCartOutlined />}
                valueStyle={{ color: '#cf1322' }}
                suffix={
                  <span className="text-red-500">
                    <ArrowDownOutlined /> 8%
                  </span>
                }
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="销售额"
                value={934.5}
                precision={2}
                prefix={<DollarOutlined />}
                valueStyle={{ color: '#3f8600' }}
                suffix={
                  <span className="text-green-500">
                    <ArrowUpOutlined /> 23%
                  </span>
                }
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="转化率"
                value={65.4}
                precision={2}
                prefix={<LineChartOutlined />}
                suffix="%"
                valueStyle={{ color: '#3f8600' }}
              />
            </Card>
          </Col>
        </Row>

        {/* 图表区域 */}
        <Row gutter={16}>
          <Col span={12}>
            <Card 
              title="销售趋势" 
              className="shadow-sm"
              extra={<span className="text-sm text-gray-500">最近6个月</span>}
            >
              <LineChart data={lineChartData} height={300} />
            </Card>
          </Col>
          <Col span={12}>
            <Card 
              title="产品分析" 
              className="shadow-sm"
              extra={<span className="text-sm text-gray-500">实时数据</span>}
            >
              <BarChart data={barChartData} height={300} />
            </Card>
          </Col>
        </Row>

        {/* 最近活动 */}
        <Row gutter={16}>
          <Col span={12}>
            <Card title="最近活动" className="shadow-sm">
              <Space direction="vertical" size="middle" className="w-full">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <Text strong>新用户注册</Text>
                    <div className="text-sm text-gray-500">用户张三注册成功</div>
                  </div>
                  <Text type="secondary" className="text-sm">2分钟前</Text>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <Text strong>订单完成</Text>
                    <div className="text-sm text-gray-500">订单 #1001 已完成</div>
                  </div>
                  <Text type="secondary" className="text-sm">5分钟前</Text>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <Text strong>系统通知</Text>
                    <div className="text-sm text-gray-500">系统更新完成</div>
                  </div>
                  <Text type="secondary" className="text-sm">10分钟前</Text>
                </div>
              </Space>
            </Card>
          </Col>
          <Col span={12}>
            <Card title="快速操作" className="shadow-sm">
              <Space direction="vertical" size="middle" className="w-full">
                <Button type="primary" block size="large">
                  创建新订单
                </Button>
                <Button block size="large">
                  查看报表
                </Button>
                <Button block size="large">
                  管理用户
                </Button>
                <Button block size="large">
                  系统设置
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>
      </div>
    </AppLayout>
  )
}

export default DashboardPage