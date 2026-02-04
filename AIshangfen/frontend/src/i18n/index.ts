export type Language = 'zh' | 'en';

export interface Translations {
  [key: string]: string | Translations;
}

export const translations: Record<Language, Translations> = {
  zh: {
    app: {
      title: 'AI上坟系统',
      welcome: '欢迎回来',
    },
    auth: {
      login: '登录',
      register: '注册',
      logout: '退出',
      phone: '手机号',
      password: '密码',
      username: '用户名',
      confirmPassword: '确认密码',
      loginTitle: '登录您的账户',
      registerTitle: '创建您的AI上坟系统账户',
      noAccount: '还没有账户？',
      hasAccount: '已有账户？',
      loginNow: '立即登录',
      registerNow: '立即注册',
      loggingIn: '登录中...',
      registering: '注册中...',
      passwordMismatch: '两次输入的密码不一致',
      passwordTooShort: '密码长度至少6位',
      fillRequired: '请填写手机号和密码',
      loginFailed: '登录失败，请重试',
      registerFailed: '注册失败，请重试',
    },
    grave: {
      title: '坟头管理',
      create: '添加坟头',
      edit: '编辑坟头',
      delete: '删除',
      view: '查看',
      list: '坟头列表',
      detail: '坟头详情',
      name: '坟头名称',
      deceasedName: '逝者姓名',
      gender: '性别',
      male: '男',
      female: '女',
      relationship: '与您的关系',
      birthDate: '出生日期',
      deathDate: '逝世日期',
      biography: '生平简介',
      photos: '照片',
      incenseValue: '香火值',
      currentIncense: '当前香火值',
      hasBuddhaLight: '佛光状态',
      buddhaLightActive: '佛光普照',
      totalGraves: '坟头总数',
      totalIncense: '总香火值',
      gravesWithLight: '佛光坟头',
      myGraves: '我的坟头',
      noGraves: '还没有添加坟头',
      addFirst: '添加第一个坟头',
      createGrave: '创建坟头',
      saving: '保存中...',
      saveChanges: '保存修改',
      cancel: '取消',
      deleteConfirm: '确定要删除这个坟头吗？此操作不可恢复。',
      graveNotExist: '坟头不存在',
      backToList: '返回列表',
      required: '必填',
    },
    worship: {
      title: '祭拜',
      selectIncense: '选择香火',
      selectOffering: '选择祭品',
      message: '祭拜寄语',
      messagePlaceholder: '写下您想说的话...',
      totalIncense: '本次祭拜将获得香火值',
      confirm: '确认祭拜',
      worshipping: '祭拜中...',
      success: '祭拜成功',
      successMessage: '已为 {name} 上香祭拜',
      selectAtLeastOne: '请至少选择一种香火或祭品',
      free: '免费',
      incenseValue: '香火值',
    },
    reminder: {
      title: '提醒管理',
      upcoming: '即将到来（30天内）',
      all: '所有提醒',
      noReminders: '还没有提醒',
      festival: '节日',
      birthday: '生日',
      anniversary: '纪念日',
      enabled: '已启用',
      disabled: '已禁用',
    },
    dashboard: {
      title: '首页',
      upcomingReminders: '即将到来的提醒',
    },
    common: {
      loading: '加载中...',
      error: '错误',
      success: '成功',
      save: '保存',
      delete: '删除',
      edit: '编辑',
      cancel: '取消',
      confirm: '确认',
      back: '返回',
      optional: '可选',
    },
  },
  en: {
    app: {
      title: 'AI Memorial System',
      welcome: 'Welcome back',
    },
    auth: {
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
      phone: 'Phone',
      password: 'Password',
      username: 'Username',
      confirmPassword: 'Confirm Password',
      loginTitle: 'Login to your account',
      registerTitle: 'Create your AI Memorial System account',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      loginNow: 'Login now',
      registerNow: 'Register now',
      loggingIn: 'Logging in...',
      registering: 'Registering...',
      passwordMismatch: 'Passwords do not match',
      passwordTooShort: 'Password must be at least 6 characters',
      fillRequired: 'Please fill in phone and password',
      loginFailed: 'Login failed, please try again',
      registerFailed: 'Registration failed, please try again',
    },
    grave: {
      title: 'Grave Management',
      create: 'Add Grave',
      edit: 'Edit Grave',
      delete: 'Delete',
      view: 'View',
      list: 'Grave List',
      detail: 'Grave Details',
      name: 'Grave Name',
      deceasedName: 'Deceased Name',
      gender: 'Gender',
      male: 'Male',
      female: 'Female',
      relationship: 'Relationship',
      birthDate: 'Birth Date',
      deathDate: 'Death Date',
      biography: 'Biography',
      photos: 'Photos',
      incenseValue: 'Incense Value',
      currentIncense: 'Current Incense Value',
      hasBuddhaLight: 'Buddha Light Status',
      buddhaLightActive: 'Buddha Light Active',
      totalGraves: 'Total Graves',
      totalIncense: 'Total Incense',
      gravesWithLight: 'Graves with Light',
      myGraves: 'My Graves',
      noGraves: 'No graves added yet',
      addFirst: 'Add first grave',
      createGrave: 'Create Grave',
      saving: 'Saving...',
      saveChanges: 'Save Changes',
      cancel: 'Cancel',
      deleteConfirm: 'Are you sure you want to delete this grave? This action cannot be undone.',
      graveNotExist: 'Grave does not exist',
      backToList: 'Back to List',
      required: 'Required',
    },
    worship: {
      title: 'Worship',
      selectIncense: 'Select Incense',
      selectOffering: 'Select Offering',
      message: 'Worship Message',
      messagePlaceholder: 'Write what you want to say...',
      totalIncense: 'Incense value for this worship',
      confirm: 'Confirm Worship',
      worshipping: 'Worshipping...',
      success: 'Worship Successful',
      successMessage: 'Worshipped for {name}',
      selectAtLeastOne: 'Please select at least one incense or offering',
      free: 'Free',
      incenseValue: 'Incense Value',
      worshipFor: 'Worship',
      relationship: 'Relationship',
      deathDate: 'Death Date',
    },
    reminder: {
      title: 'Reminder Management',
      upcoming: 'Upcoming (within 30 days)',
      all: 'All Reminders',
      noReminders: 'No reminders yet',
      festival: 'Festival',
      birthday: 'Birthday',
      anniversary: 'Anniversary',
      enabled: 'Enabled',
      disabled: 'Disabled',
    },
    dashboard: {
      title: 'Dashboard',
      upcomingReminders: 'Upcoming Reminders',
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      cancel: 'Cancel',
      confirm: 'Confirm',
      back: 'Back',
      optional: 'Optional',
    },
  },
};

// 获取翻译文本
export function t(key: string, lang: Language = 'zh', params?: Record<string, string>): string {
  const keys = key.split('.');
  let value: any = translations[lang];

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      // 如果找不到翻译，尝试使用中文
      if (lang !== 'zh') {
        return t(key, 'zh', params);
      }
      return key;
    }
  }

  if (typeof value !== 'string') {
    return key;
  }

  // 替换参数
  if (params) {
    return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
      return params[paramKey] || match;
    });
  }

  return value;
}
