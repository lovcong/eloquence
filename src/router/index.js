import { createRouter, createWebHistory } from 'vue-router'

/**
 * 路由配置
 * @description 项目路由定义，包含 8 大模块的所有页面路由
 */

/**
 * @typedef {Object} RouteConfig
 * @property {string} path - 路由路径
 * @property {string} name - 路由名称
 * @property {import('vue').Component} component - 页面组件
 */

const routes = [
  // 首页（水平测评入口）
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  },
  // 水平测评模块
  {
    path: '/assessment',
    name: 'assessment',
    redirect: '/assessment/test',
    meta: { title: '水平测评' }
  },
  {
    path: '/assessment/test',
    name: 'assessment-test',
    component: () => import('@/views/assessment/AssessmentTest.vue'),
    meta: { title: '水平定级测试' }
  },
  {
    path: '/assessment/result',
    name: 'assessment-result',
    component: () => import('@/views/assessment/AssessmentResult.vue'),
    meta: { title: '测评结果' }
  },
  // 口语练习模块
  {
    path: '/practice',
    name: 'practice',
    component: () => import('@/views/practice/PracticeIndex.vue'),
    meta: { title: '口语练习' }
  },
  {
    path: '/practice/scene',
    name: 'practice-scene',
    component: () => import('@/views/practice/PracticeScene.vue'),
    meta: { title: '场景练习' }
  },
  {
    path: '/practice/result',
    name: 'practice-result',
    component: () => import('@/views/practice/PracticeResult.vue'),
    meta: { title: '评测结果' }
  },
  // 学习进度模块
  {
    path: '/progress',
    name: 'progress',
    component: () => import('@/views/progress/ProgressIndex.vue'),
    meta: { title: '学习进度' }
  },
  {
    path: '/progress/calendar',
    name: 'progress-calendar',
    component: () => import('@/views/progress/ProgressCalendar.vue'),
    meta: { title: '打卡记录' }
  },
  {
    path: '/progress/stats',
    name: 'progress-stats',
    component: () => import('@/views/progress/ProgressStats.vue'),
    meta: { title: '数据统计' }
  },
  // 课程中心模块
  {
    path: '/course',
    name: 'course',
    component: () => import('@/views/course/CourseIndex.vue'),
    meta: { title: '课程中心' }
  },
  {
    path: '/course/detail',
    name: 'course-detail',
    component: () => import('@/views/course/CourseDetail.vue'),
    meta: { title: '课程详情' }
  },
  {
    path: '/course/learn',
    name: 'course-learn',
    component: () => import('@/views/course/CourseLearn.vue'),
    meta: { title: '课程学习' }
  },
  {
    path: '/course/mine',
    name: 'course-mine',
    component: () => import('@/views/course/CourseMine.vue'),
    meta: { title: '我的课程' }
  },
  // 内容库模块
  {
    path: '/content',
    name: 'content',
    component: () => import('@/views/content/ContentIndex.vue'),
    meta: { title: '内容库' }
  },
  {
    path: '/content/detail',
    name: 'content-detail',
    component: () => import('@/views/content/ContentDetail.vue'),
    meta: { title: '内容详情' }
  },
  {
    path: '/content/favorites',
    name: 'content-favorites',
    component: () => import('@/views/content/ContentFavorites.vue'),
    meta: { title: '我的收藏' }
  },
  // 社区互动模块
  {
    path: '/community',
    name: 'community',
    component: () => import('@/views/community/CommunityIndex.vue'),
    meta: { title: '社区' }
  },
  {
    path: '/community/post',
    name: 'community-post',
    component: () => import('@/views/community/CommunityPost.vue'),
    meta: { title: '发布作品' }
  },
  {
    path: '/community/topic',
    name: 'community-topic',
    component: () => import('@/views/community/CommunityTopic.vue'),
    meta: { title: '话题详情' }
  },
  {
    path: '/community/rank',
    name: 'community-rank',
    component: () => import('@/views/community/CommunityRank.vue'),
    meta: { title: '排行榜' }
  },
  // 个人中心模块
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/profile/ProfileIndex.vue'),
    meta: { title: '个人中心' }
  },
  {
    path: '/profile/settings',
    name: 'profile-settings',
    component: () => import('@/views/profile/ProfileSettings.vue'),
    meta: { title: '学习设置' }
  },
  {
    path: '/profile/security',
    name: 'profile-security',
    component: () => import('@/views/profile/ProfileSecurity.vue'),
    meta: { title: '账户安全' }
  },
  {
    path: '/profile/vip',
    name: 'profile-vip',
    component: () => import('@/views/profile/ProfileVip.vue'),
    meta: { title: '会员中心' }
  },
  {
    path: '/profile/about',
    name: 'profile-about',
    component: () => import('@/views/profile/ProfileAbout.vue'),
    meta: { title: '关于我们' }
  },
  // 成就系统模块
  {
    path: '/achievement',
    name: 'achievement',
    component: () => import('@/views/achievement/AchievementIndex.vue'),
    meta: { title: '成就系统' }
  },
  {
    path: '/achievement/detail',
    name: 'achievement-detail',
    component: () => import('@/views/achievement/AchievementDetail.vue'),
    meta: { title: '成就详情' }
  },
  // 游戏模块
  {
    path: '/game',
    name: 'game',
    component: () => import('@/views/game/GameIndex.vue'),
    meta: { title: '游戏中心' }
  },
  {
    path: '/game/idiom',
    name: 'game-idiom',
    component: () => import('@/views/game/IdiomGame.vue'),
    meta: { title: '成语消消乐' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 页面标题
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 言成` : '言成'
  next()
})

export default router