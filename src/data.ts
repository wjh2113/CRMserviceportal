import { 
  CheckSquare, Clock, AlertCircle, TrendingUp, AlertOctagon, 
  Users, Briefcase, HeadphonesIcon, FileText, PieChart, ShieldAlert, Wrench,
  BookOpen, FileBadge, Scale, PlayCircle, Monitor, BarChart, PenTool, GraduationCap,
  Database, Lightbulb, Compass, FileCheck, Info, FileCode,
  FileSignature, BarChart2, ShieldCheck
} from 'lucide-react';

export const notifications = [
  { id: 1, tag: '系统', title: 'CRM V3.2 新功能上线', color: 'text-blue-700 bg-blue-100' },
  { id: 2, tag: '规则', title: '《WO管理规则 V2.0》发布', color: 'text-purple-700 bg-purple-100' },
  { id: 3, tag: '待办', title: '你有 8 个客户超过30天未更新', color: 'text-yellow-700 bg-yellow-100' },
];

export const myWork = [
  { id: 1, title: '我的待办', count: 12, icon: CheckSquare, color: 'text-blue-500', bg: 'bg-blue-50', url: 'https://crm.example.com' },
  { id: 2, title: '待审批', count: 4, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 3, title: '待完善客户', count: 8, icon: AlertCircle, color: 'text-yellow-500', bg: 'bg-yellow-50' },
  { id: 11, title: '高级数据分析看板使用教程', duration: '18:40', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80', level: '进阶', views: '856', color: 'bg-orange-500', category: '视频库' },
  { id: 12, title: '移动端APP全场景操作指南', duration: '14:15', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80', level: '入门', views: '3,412', color: 'bg-blue-500', category: '视频库' },
  { id: 13, title: '管理员后台权限配置详解', duration: '22:10', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80', level: '高级', views: '415', color: 'bg-purple-500', category: '视频库' },
  { id: 4, title: '超时工单', count: 3, icon: TrendingUp, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 5, title: '数据问题', count: 6, icon: AlertOctagon, color: 'text-purple-500', bg: 'bg-purple-50' },
];

// 快速入口
export const favorites = [
  { id: 1, title: 'Service CRM', icon: Monitor, color: 'text-blue-500', bg: 'bg-blue-50', url: 'https://crm.example.com' },
  { id: 2, title: 'AST Pro', icon: Briefcase, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 3, title: 'i-KBS', icon: Database, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 4, title: 'TAS', icon: CheckSquare, color: 'text-amber-500', bg: 'bg-amber-50' },
  { id: 5, title: 'WISDOM', icon: Lightbulb, color: 'text-pink-500', bg: 'bg-pink-50' },
  { id: 6, title: 'CASE', icon: HeadphonesIcon, color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { id: 7, title: '数据看板', icon: BarChart2, color: 'text-slate-500', bg: 'bg-slate-50' },
];

export const faqs = [
  { id: 1, question: '为什么无法关闭WO？', views: 342, answer: '通常有以下原因：1. 必填字段未填写。2. WO状态不符合关闭条件。3. 存在未完成的审批流。查看SOP ->' },
  { id: 2, question: '设备/客户创建失败怎么办？', views: 256, answer: '请检查是否填写了所有必填字段（红星标记），或者该设备/客户名称是否已经在系统中存在。查看SOP ->' },
  { id: 3, question: 'CRM登录异常怎么办？', views: 198, answer: '请尝试清理浏览器缓存或使用无痕模式。如果仍然报错，请检查您的域账号密码是否过期。查看SOP ->' },
  { id: 4, question: '服务工单为什么不能提交？', views: 167, answer: '请确保服务工单中的必填字段（如故障原因、处理结果）均已完整填写，并且相关联的任务均已关闭。查看SOP ->' },
  { id: 5, question: '如何申请CRM权限？', views: 142, answer: '在"工具中心 -> 权限申请"提交申请，选择所需角色并填写理由，经直属上级与业务运营两级审批后自动开通，通常 1 个工作日内完成。查看SOP ->' },
];

export const knowledgeCenter = {
  sop: [ // 新手入门
    'CRM是什么？与业务定位',
    'CRM系统介绍与核心模块',
    '系统架构与业务流程介绍',
    '第一次使用CRM权限申请',
    '基础设置（时区/View设置）'
  ],
  manuals: [ // 功能操作指南&手册
    'WO工单全流程管理指南',
    '工时申报与审批管理手册',
    'Parts备件领用与退库操作',
    'Case服务请求流转规范',
    '设备主数据与扫码建档'
  ],
  features: [ // 新功能专区
    'V3.2 新版UI升级说明',
    '移动端全新扫码报工功能',
    '智能助手e-TELer上线',
    '自定义数据报表导出增强',
    '工单时效预警与消息推送'
  ],
  rules: [ // 场景中心
    '我要关WO工单（校验规则）',
    '我要提交TSR技术支持',
    '我要申请CRM账号及权限',
    '我要处理紧急加急工单',
    '我要查询设备维保历史记录'
  ]
};

export const learningCourses = [
  // 视频库
  { id: 1, title: 'CRM系统基础入门', duration: '15:30', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80', level: '入门', views: '2,318', color: 'bg-blue-500', category: '视频库' },
  { id: 2, title: 'WO管理操作演示', duration: '08:45', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80', level: '入门', views: '1,942', color: 'bg-purple-500', category: '视频库' },
  { id: 3, title: 'Parts与库存管理', duration: '12:20', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80', level: '新功能', views: '1,105', color: 'bg-teal-500', category: '视频库' },
  { id: 11, title: '高级数据分析看板使用教程', duration: '18:40', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80', level: '进阶', views: '856', color: 'bg-orange-500', category: '视频库' },
  { id: 12, title: '移动端APP全场景操作指南', duration: '14:15', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80', level: '入门', views: '3,412', color: 'bg-blue-500', category: '视频库' },
  { id: 13, title: '管理员后台权限配置详解', duration: '22:10', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80', level: '高级', views: '415', color: 'bg-purple-500', category: '视频库' },
  { id: 14, title: 'TSR技术支持提交与闭环', duration: '11:50', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80', level: '进阶', views: '1,560', color: 'bg-teal-500', category: '视频库' },
  { id: 15, title: '客户360度全景视图应用', duration: '16:30', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80', level: '进阶', views: '2,190', color: 'bg-indigo-500', category: '视频库' },
  // 资料库
  { id: 4, title: 'CRM V3.2 用户操作手册.pdf', duration: '2.4 MB', type: 'pdf', views: '3.4k', category: '资料库' },
  { id: 5, title: '销售管理业务流程图.pptx', duration: '1.1 MB', type: 'ppt', views: '1.2k', category: '资料库' },
  { id: 6, title: '客户主数据填写规范.docx', duration: '856 KB', type: 'doc', views: '890', category: '资料库' },
  { id: 7, title: '常见工单问题汇总.xlsx', duration: '1.5 MB', type: 'xls', views: '2.1k', category: '资料库' },
  { id: 16, title: '现场服务SOP白皮书.pdf', duration: '4.8 MB', type: 'pdf', views: '1.9k', category: '资料库' },
  { id: 17, title: '系统接口集成说明书.pdf', duration: '3.1 MB', type: 'pdf', views: '670', category: '资料库' },
  { id: 18, title: '错误代码速查表.xlsx', duration: '420 KB', type: 'xls', views: '2.8k', category: '资料库' },
  { id: 19, title: '备件库存周转分析表.xlsx', duration: '1.7 MB', type: 'xls', views: '1.5k', category: '资料库' },
  // 培训计划
  { id: 8, title: '新员工CRM入职必修课', duration: '包含 5 门课程', progress: 60, status: '进行中', category: '培训计划' },
  { id: 9, title: '大客户销售进阶认证', duration: '包含 8 门课程', progress: 25, status: '进行中', category: '培训计划' },
  { id: 10, title: '服务工程师派单专项', duration: '包含 3 门课程', progress: 100, status: '已完成', category: '培训计划' },
  { id: 20, title: '服务质量管理培训班', duration: '包含 6 门课程', progress: 0, status: '未开始', category: '培训计划' },
  { id: 21, title: 'CRM系统高级管理营', duration: '包含 10 门课程', progress: 15, status: '进行中', category: '培训计划' },
  { id: 22, title: '备件与资产实操课程', duration: '包含 4 门课程', progress: 100, status: '已完成', category: '培训计划' }
];

// 下载中心
export const downloads = [
  { name: 'SOP 标准作业程序', desc: '常用标准文档', size: '1.8 MB', type: 'pdf' },
  { name: 'Code 代码规范', desc: '常用标准文档', size: '920 KB', type: 'doc' },
  { name: '定义说明', desc: '常用标准文档', size: '650 KB', type: 'doc' },
  { name: '工单填报模版', desc: '常用表格模版', size: '1.2 MB', type: 'xls' },
  { name: '移动端扫码插件', desc: '最新安装包', size: '24.5 MB', type: 'app' },
  { name: 'TSR工单操作指引', desc: '支持流程规范', size: '2.3 MB', type: 'pdf' },
  { name: '客户信息导入表', desc: '批量模版文件', size: '890 KB', type: 'xls' },
  { name: 'API技术协议文档', desc: '开发对接规范', size: '3.6 MB', type: 'pdf' }
];

// 运营数据看板
export const dashboardStats = [
  { label: '本周访问人数', value: '428', trend: '+8%' },
  { label: '本月访问人数', value: '1,284', trend: '+12%' },
  { label: 'SOP本月下载人数', value: '856', trend: '+15%' },
  { label: 'e-TELer咨询数', value: '312', trend: '+5%' }
];

export const news = [
  { title: '新版工单看板上线', desc: '新增工单状态可视化、派工提醒和设备360°视图。', date: '08-08', tag: '新功能', tagColor: 'bg-blue-100 text-blue-700' },
  { title: '《大客户拜访SOP V1.2》发布', desc: '规范大客户拜访前准备、过程记录与回访动作。', date: '08-06', tag: '新SOP', tagColor: 'bg-purple-100 text-purple-700' },
  { title: '《客户360°视图实战》上线', desc: '15分钟掌握客户全景信息的查看与维护技巧。', date: '08-04', tag: '新课程', tagColor: 'bg-green-100 text-green-700' },
  { title: '7月客户数据完整率提升至 96.2%', desc: '环比提升 2.4%，华东区改善最明显，继续保持。', date: '08-01', tag: '数据改善', tagColor: 'bg-orange-100 text-orange-700' },
];

export const serviceStar = {
  name: '张三',
  team: '华东服务团队',
  stats: [
    { label: '工单及时关闭率', value: '99%' },
    { label: 'CRM数据完整率', value: '98%' },
    { label: 'QA贡献', value: '8条' },
    { label: 'SOP贡献', value: '3篇' }
  ]
};

