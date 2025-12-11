import React from 'react';
import { ExperienceItem, EducationItem, SkillCategory } from './types';
import { Database, PenTool, Users, BarChart3, GraduationCap, Globe, BookOpen } from 'lucide-react';

export const APP_TITLE = "运营的理性与浪漫";
export const APP_SUBTITLE = "数据、内容与人";

// 提示：如何替换为您的本地图片？
// 1. 将图片放入 public/assets/ 文件夹中。
// 2. 将下方的 "https://..." 链接替换为 "/assets/您的图片名.jpg"
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp1",
    role: "数据处理主负责人",
    company: "第六批重庆市专家服务团服务基层项目",
    period: "2024.12 - 2025.07",
    type: 'data',
    description: [
      "深入理解社科研究要求，迭代五版问卷，完成一轮试调研与两轮正式调研。",
      "分析受访者行为数据，上线方言语音播报选项，受访者池扩充至原先 240% 有余。",
      "调研报告获“挑战杯”全国大学生课外学术科技作品国家级三等奖。"
    ],
    metrics: ["主持 3096 份问卷处理", "运用 Amos 搭建 SEM 模型", "受访者池扩充 240%"],
    // 在这里添加您的数据分析图表截图或调研照片
    images: [
      "/assets/image17.png", // 示例：可以放SEM模型图
      "/assets/image (10).png",  // 示例：可以放调研现场图
      "/assets/image18.png",
      "/assets/image22.png"
    ]
  },
  {
    id: "exp2",
    role: "用户运营实习生",
    company: "西南大学国际交流与合作处",
    period: "2024.10 - 2025.02",
    type: 'user',
    description: [
      "快速理解留学业务逻辑，定位高质量留学服务项目供应方，对接服务公司 28 家。",
      "分析校内留学诉求，提出系统改版建议，5 条得到采纳，1 条排为优先需求。",
      "运用后台数据监测看板，推动内容布局优化。"
    ],
    metrics: ["通知导航准确率提升至 85%", "客诉率同比降低 31%", "推动 9 项服务落地"],
    // 示例图片
    images: [
      "/assets/image1.png",
      "/assets/image3.png" // 示例：系统改版前后对比图
    ]
  },
  {
    id: "exp3",
    role: "内容运营实习生",
    company: "新京报书评周刊",
    period: "2024.06 - 2025.06",
    type: 'content',
    description: [
      "精细调研头部出版文化品类公众号/小红书高点击量内容，策划“近代城市观察”等话题。",
      "利用 SQL 分析小红书三百余条本月热点话题，识别高潜力话题。",
      "于小红书和微信公众号后台同步进行活动宣发，1 小时内完成 4 篇图文处理。"
    ],
    metrics: ["“城市观察书单”浏览破 2万", "专栏浏览量达 3.5 万", "文章回溯率 22%"],
    images: [
      "/assets/image20.png", // 示例：公众号排版截图
      "/assets/image21.png"  // 示例：活动海报
    ]
  },
  {
    id: "exp4",
    role: "运营部主席 | 新闻月活动运营",
    company: "西南大学融媒体中心",
    period: "2024.08",
    type: 'management',
    description: [
      "主导新闻月校园推广活动全链路运营，从 0 到 1 统筹活动策划、资源整合及落地执行。",
      "整合线下快闪及线上话题传播矩阵，创新透卡+Bingo 打卡玩法。",
      "通过分享裂变活动实现 3 个核心活动社群 48 小时满员。"
    ],
    metrics: ["线下参与人数达 1800+", "总曝光量 8w+", "UGC产出提升 180%"],
    images: [
      "/assets/image2.jpg", // 示例：活动现场照片
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    school: "中国人民大学",
    degree: "博士 (直博) - 语言学及应用语言学",
    period: "2026.09 起",
    details: ["推免录取", "研究方向：计算语言学、社会语言学"],
    logoPlaceholder: "985"
  },
  {
    school: "英国曼彻斯特大学",
    degree: "境外交流 - 政治经济人类学/文化研究",
    period: "2023.09 - 2024.01",
    details: ["Political and Economic Anthropology", "英国红砖大学之首", "全英文授课环境"],
    logoPlaceholder: "QS34"
  },
  {
    school: "西南大学 (211)",
    degree: "本科",
    period: "2022.09 - 2026.06",
    details: ["专业排名第1", "雅思 8.0", "六级 610"],
    logoPlaceholder: "211"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "数据分析 & 数学工具",
    skills: ["SQL", "SPSS", "Stata", "Amos", "SEM 模型构建"],
    icon: <BarChart3 className="w-6 h-6" />
  },
  {
    category: "新媒体 & 内容创作",
    skills: ["Figma", "Photoshop", "剪映", "Midjourney", "微信公众平台"],
    icon: <PenTool className="w-6 h-6" />
  },
  {
    category: "办公 & 协作",
    skills: ["Office (二级优秀)", "飞书", "用户洞察", "社群运营", "英语 (IELTS 8.0)"],
    icon: <Users className="w-6 h-6" />
  }
];
// AIGC Gallery Data
// aspect: 宽高比标识，用于生成占位图尺寸
export const AIGC_GALLERY = [
  { id: 1, title: "山花", aspect: "16:9", src: "/assets/image23.png" },
  { id: 2, title: "橙蓝拼色建筑设计", aspect: "2:3", src: "/assets/image24.jpg" },
  { id: 3, title: "莫比斯风格建筑", aspect: "2:3", src: "/assets/image36.jpg" },
  { id: 4, title: "珠光鸢尾", aspect: "3:4", src: "/assets/image35.png" },
  { id: 5, title: "丝绸之路", aspect: "4:3", src: "/assets/image34.png" },
  { id: 6, title: "宁波城市模型", aspect: "2:3", src: "/assets/image32.png" },
  { id: 7, title: "圣诞促销电商海报", aspect: "3:4", src: "/assets/image33.png" },
  { id: 8, title: "水上乐园直播贴片", aspect: "1:1", src: "/assets/image42.png" },
  { id: 9, title: "影度回廊", aspect: "3:4", src: "/assets/image25.jpg" },
  { id: 10, title: "开往春天的列车", aspect: "2:3", src: "/assets/image28.png" },
  { id: 11, title: "莫奈印象海报油彩版", aspect: "2:3", src: "/assets/image29.png" },
  { id: 12, title: "年夜饭囤货电商海报", aspect: "2:3", src: "/assets/image31.png" },
  { id: 13, title: "莫奈印象海报白底版", aspect: "2:3", src: "/assets/image30.png" },
  { id: 14, title: "微观场景宁波宣传海报", aspect: "3:4", src: "/assets/image39.png" },
  { id: 15, title: "微观场景腌墨鱼鲞", aspect: "3:4", src: "/assets/image38.png" },
  { id: 16, title: "Plateau calls back", aspect: "3:4", src: "/assets/image37.png" },
  { id: 17, title: "cult风格密林穿行", aspect: "3:2", src: "/assets/image40.png" },
  { id: 18, title: "白羽落青松，玄霜化秋草", aspect: "3:2", src: "/assets/image41.png" },
  { id: 19, title: "青色调复古胶片人像", aspect: "3:4", src: "/assets/image43.png" },
  { id: 20, title: "植物脉络", aspect: "1:1", src: "/assets/image44.png" },
  { id: 21, title: "飞旋", aspect: "3:4", src: "/assets/image45.png" },
];