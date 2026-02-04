import React, { useState } from 'react'
import { Form, Input, Button, Card, Space, Typography } from 'antd'
import { UserOutlined, LockOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuthStore } from '@/store/auth'
import { LoginRequest, User } from '@/types'

const { Title, Text } = Typography

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuthStore()

  // 处理登录
  const handleLogin = async (values: LoginRequest) => {
    setLoading(true)
    
    try {
      // 模拟登录API调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 模拟验证
      if (values.username === 'admin' && values.password === '123456') {
        const mockUser: User = {
          id: '1',
          username: values.username,
          email: 'admin@example.com',
        }
        
        const mockToken = 'mock-jwt-token'
        
        // 保存登录状态
        login(mockUser, mockToken)
        
        toast.success('登录成功！')
        navigate('/dashboard')
      } else {
        toast.error('用户名或密码错误！')
      }
    } catch (error) {
      toast.error('登录失败，请重试！')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md shadow-xl">
        <div className="text-center mb-8">
          <Space direction="vertical" size="middle">
            <div className="flex items-center justify-center">
              <ThunderboltOutlined className="text-4xl text-blue-600" />
            </div>
            <Title level={2} className="!mb-2">
              管理系统
            </Title>
            <Text type="secondary" className="text-base">
              请输入您的登录信息
            </Text>
          </Space>
        </div>

        <Form
          name="login"
          layout="vertical"
          size="large"
          onFinish={handleLogin}
          autoComplete="off"
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[
              { required: true, message: '请输入用户名！' },
              { min: 3, message: '用户名至少3个字符！' },
            ]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="请输入用户名"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[
              { required: true, message: '请输入密码！' },
              { min: 6, message: '密码至少6个字符！' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="请输入密码"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              className="h-12 text-base"
            >
              登录
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-6">
          <Text type="secondary" className="text-sm">
            默认用户名：admin，密码：123456
          </Text>
        </div>
      </Card>
    </div>
  )
}

export default LoginPage