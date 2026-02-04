import React, { useState, useEffect } from 'react'
import { Card, Table, Button, Input, Select, Space, Popconfirm, Modal, Form, DatePicker, message, Typography, Tag, Row, Col } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, EyeOutlined, KeyOutlined, MoreOutlined } from '@ant-design/icons'
import { useTenantStore } from '@/store/tenant'
import AppLayout from '@/components/Layout/AppLayout'
import type { Tenant, Plan } from '@/types/tenant'
import type { ColumnsType } from 'antd/es/table'

const { Option } = Select
const { Title, Text } = Typography
const { RangePicker } = DatePicker
const { Search } = Input

const TenantManagement: React.FC = () => {
  const {
    tenants,
    plans,
    loading,
    error,
    total,
    currentPage,
    pageSize,
    filters,
    getTenants,
    createTenant,
    updateTenant,
    deleteTenant,
    toggleTenantStatus,
    setFilters,
    setPage,
    setPageSize,
    getPlans
  } = useTenantStore()

  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false)
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null)
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null)
  const [form] = Form.useForm()

  // 初始化数据
  useEffect(() => {
    getTenants()
    getPlans()
  }, [getTenants, getPlans])

  // 状态标签配置
  const statusConfig = {
    active: {
      text: '正常',
      color: 'green'
    },
    inactive: {
      text: '禁用',
      color: 'red'
    },
    expired: {
      text: '过期',
      color: 'orange'
    }
  }

  // 获取套餐名称
  const getPlanName = (planId: string): string => {
    const plan = plans.find(p => p.id === planId)
    return plan ? plan.name : '未知套餐'
  }

  // 表格列定义
  const columns: ColumnsType<Tenant> = [
    {
      title: '租户名称',
      dataIndex: 'name',
      key: 'name',
      ellipsis: true,
      render: (text, record) => (
        <Button
          type="link"
          onClick={() => handleViewDetail(record)}
          className="text-primary hover:text-primary/80"
        >
          {text}
        </Button>
      )
    },
    {
      title: '联系人',
      dataIndex: 'contactPerson',
      key: 'contactPerson'
    },
    {
      title: '联系邮箱',
      dataIndex: 'contactEmail',
      key: 'contactEmail',
      ellipsis: true
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      key: 'contactPhone'
    },
    {
      title: '套餐',
      dataIndex: 'planId',
      key: 'planId',
      render: (planId) => getPlanName(planId)
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusConfig[status]?.color}>
          {statusConfig[status]?.text}
        </Tag>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time) => new Date(time).toLocaleString()
    },
    {
      title: '到期时间',
      dataIndex: 'expiredAt',
      key: 'expiredAt',
      render: (time) => new Date(time).toLocaleString()
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            disabled={record.status === 'expired'}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除此租户？"
            description="删除后数据将无法恢复"
            onConfirm={() => handleDelete(record.id)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
            >
              删除
            </Button>
          </Popconfirm>
          <Popconfirm
            title={`确认${record.status === 'active' ? '禁用' : '启用'}此租户？`}
            description={`${record.status === 'active' ? '禁用' : '启用'}后，租户用户将${record.status === 'active' ? '无法' : '可以'}登录系统`}
            onConfirm={() => handleToggleStatus(record.id)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="link"
              icon={record.status === 'active' ? <KeyOutlined /> : <EyeOutlined />}
              disabled={record.status === 'expired'}
            >
              {record.status === 'active' ? '禁用' : '启用'}
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 处理搜索
  const handleSearch = (value: string) => {
    setFilters({ keyword: value })
  }

  // 处理状态筛选
  const handleStatusFilter = (value: string) => {
    setFilters({ status: value as any })
  }

  // 处理套餐筛选
  const handlePlanFilter = (value: string) => {
    setFilters({ planId: value })
  }

  // 处理分页
  const handlePaginationChange = (page: number, pageSize: number) => {
    if (page !== currentPage) {
      setPage(page)
    }
    if (pageSize !== getPageSize()) {
      setPageSize(pageSize)
    }
  }

  // 获取当前的pageSize
  const getPageSize = () => {
    return pageSize
  }

  // 显示添加租户弹窗
  const showAddModal = () => {
    setEditingTenant(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  // 显示编辑租户弹窗
  const handleEdit = (tenant: Tenant) => {
    setEditingTenant(tenant)
    form.setFieldsValue({
      ...tenant,
      expiredAt: tenant.expiredAt ? [null, new Date(tenant.expiredAt)] : [null, null]
    })
    setIsModalVisible(true)
  }

  // 显示租户详情
  const handleViewDetail = (tenant: Tenant) => {
    setSelectedTenant(tenant)
    setIsDetailModalVisible(true)
  }

  // 处理添加/编辑租户
  const handleModalOk = async () => {
    try {
      const values = await form.validateFields()
      
      const tenantData = {
        ...values,
        expiredAt: values.expiredAt?.[1]?.toISOString(),
        description: values.description || undefined
      }

      if (editingTenant) {
        await updateTenant(editingTenant.id, tenantData)
        message.success('租户更新成功')
      } else {
        await createTenant(tenantData as Omit<Tenant, 'id' | 'createdAt'>)
        message.success('租户创建成功')
      }
      
      setIsModalVisible(false)
      form.resetFields()
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  // 处理删除租户
  const handleDelete = async (id: string) => {
    try {
      await deleteTenant(id)
      message.success('租户删除成功')
    } catch (error) {
      message.error('租户删除失败')
    }
  }

  // 处理切换租户状态
  const handleToggleStatus = async (id: string) => {
    try {
      await toggleTenantStatus(id)
      message.success('租户状态更新成功')
    } catch (error) {
      message.error('租户状态更新失败')
    }
  }

  return (
    <AppLayout>
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="mb-6">
          <Title level={2}>租户管理</Title>
          <Text type="secondary">管理系统中的所有租户信息，包括基本信息、套餐配置和状态管理</Text>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 text-red-500 rounded-lg">
            {error}
          </div>
        )}

        {/* 筛选和操作栏 */}
        <Card className="mb-6">
          <Row gutter={[16, 16]} align="bottom">
            <Col span={8}>
              <Search
                placeholder="搜索租户名称/联系人/邮箱"
                allowClear
                enterButton={<SearchOutlined />}
                size="large"
                onSearch={handleSearch}
                className="w-full"
              />
            </Col>
            <Col span={6}>
              <Select
                placeholder="选择租户状态"
                allowClear
                style={{ width: '100%' }}
                onChange={handleStatusFilter}
                size="large"
              >
                <Option value="active">正常</Option>
                <Option value="inactive">禁用</Option>
                <Option value="expired">过期</Option>
              </Select>
            </Col>
            <Col span={6}>
              <Select
                placeholder="选择套餐"
                allowClear
                style={{ width: '100%' }}
                onChange={handlePlanFilter}
                size="large"
              >
                {plans.map(plan => (
                  <Option key={plan.id} value={plan.id}>
                    {plan.name}
                  </Option>
                ))}
              </Select>
            </Col>
            <Col span={4} className="text-right">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                size="large"
                onClick={showAddModal}
                className="w-full"
              >
                添加租户
              </Button>
            </Col>
          </Row>
        </Card>

        {/* 租户列表 */}
        <Card>
          <Table
            columns={columns}
            dataSource={tenants}
            rowKey="id"
            loading={loading}
            pagination={{
              current: currentPage,
              pageSize: pageSize,
              total: total,
              showSizeChanger: true,
              showTotal: (total) => `共 ${total} 条数据`,
              pageSizeOptions: ['5', '10', '20', '50'],
              onChange: handlePaginationChange,
              onShowSizeChange: handlePaginationChange
            }}
            scroll={{ x: 'max-content' }}
            className="ant-table-custom"
          />
        </Card>

        {/* 添加/编辑租户弹窗 */}
        <Modal
          title={editingTenant ? "编辑租户" : "添加租户"}
          open={isModalVisible}
          onOk={handleModalOk}
          onCancel={() => setIsModalVisible(false)}
          okText="确定"
          cancelText="取消"
          width={720}
          okButtonProps={{ loading }}
          cancelButtonProps={{ disabled: loading }}
        >
          <Form
            form={form}
            layout="vertical"
            className="pt-4"
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="name"
                  label="租户名称"
                  rules={[{ required: true, message: '请输入租户名称' }]}
                >
                  <Input placeholder="请输入租户名称" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="contactPerson"
                  label="联系人"
                  rules={[{ required: true, message: '请输入联系人姓名' }]}
                >
                  <Input placeholder="请输入联系人姓名" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="contactEmail"
                  label="联系邮箱"
                  rules={[
                    { required: true, message: '请输入联系邮箱' },
                    { type: 'email', message: '请输入有效的邮箱地址' }
                  ]}
                >
                  <Input placeholder="请输入联系邮箱" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="contactPhone"
                  label="联系电话"
                  rules={[{ required: true, message: '请输入联系电话' }]}
                >
                  <Input placeholder="请输入联系电话" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="planId"
                  label="套餐"
                  rules={[{ required: true, message: '请选择套餐' }]}
                >
                  <Select placeholder="请选择套餐">
                    {plans.map(plan => (
                      <Option key={plan.id} value={plan.id}>
                        {plan.name} - ¥{plan.price}/月
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="status"
                  label="状态"
                  rules={[{ required: true, message: '请选择状态' }]}
                >
                  <Select placeholder="请选择状态">
                    <Option value="active">正常</Option>
                    <Option value="inactive">禁用</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="expiredAt"
                  label="有效期至"
                  rules={[{ required: true, message: '请选择有效期' }]}
                >
                  <RangePicker
                    placeholder={['', '选择到期时间']}
                    showTime
                    format="YYYY-MM-DD HH:mm:ss"
                    disabledDate={(current) => current && current < new Date()}
                    className="w-full"
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="description"
                  label="描述"
                >
                  <Input.TextArea rows={4} placeholder="请输入租户描述信息" />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Modal>

        {/* 租户详情弹窗 */}
        {selectedTenant && (
          <Modal
            title="租户详情"
            open={isDetailModalVisible}
            onCancel={() => setIsDetailModalVisible(false)}
            footer={[
              <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
                关闭
              </Button>
            ]}
            width={600}
          >
            <div className="space-y-4">
              <div>
                <Text strong className="block mb-2">租户名称：</Text>
                <Text>{selectedTenant.name}</Text>
              </div>
              <div>
                <Text strong className="block mb-2">联系人：</Text>
                <Text>{selectedTenant.contactPerson}</Text>
              </div>
              <div>
                <Text strong className="block mb-2">联系邮箱：</Text>
                <Text>{selectedTenant.contactEmail}</Text>
              </div>
              <div>
                <Text strong className="block mb-2">联系电话：</Text>
                <Text>{selectedTenant.contactPhone}</Text>
              </div>
              <div>
                <Text strong className="block mb-2">套餐：</Text>
                <Text>{getPlanName(selectedTenant.planId)}</Text>
              </div>
              <div>
                <Text strong className="block mb-2">状态：</Text>
                <Tag color={statusConfig[selectedTenant.status]?.color}>
                  {statusConfig[selectedTenant.status]?.text}
                </Tag>
              </div>
              <div>
                <Text strong className="block mb-2">创建时间：</Text>
                <Text>{new Date(selectedTenant.createdAt).toLocaleString()}</Text>
              </div>
              <div>
                <Text strong className="block mb-2">到期时间：</Text>
                <Text>{new Date(selectedTenant.expiredAt).toLocaleString()}</Text>
              </div>
              {selectedTenant.description && (
                <div>
                  <Text strong className="block mb-2">描述：</Text>
                  <Text>{selectedTenant.description}</Text>
                </div>
              )}
            </div>
          </Modal>
        )}
      </div>
    </AppLayout>
  )
}

export default TenantManagement