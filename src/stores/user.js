import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 用户状态管理
 * @description 管理用户登录状态、学习数据、会员信息等
 */
export const useUserStore = defineStore('user', () => {
  // 用户信息
  const userInfo = ref({
    id: '',
    name: '',
    avatar: '',
    phone: '',
    email: '',
    level: 0,           // 口语等级 1-9
    vipExpiry: null,    // VIP 过期时间
    dailyGoal: 10,      // 每日学习目标（分钟）
    reminderTime: '09:00' // 提醒时间
  })

  // 学习进度数据
  const progress = ref({
    totalDays: 0,       // 连续学习天数
    totalMinutes: 0,  // 总学习时长
    currentStreak: 0, // 当前连续天数
    lastStudyDate: '', // 上次学习日期
    checkInDates: [],  // 打卡日期列表
    levelTests: 0,     // 测评次数
    avgScore: 0       // 平均分
  })

  // 成就数据
  const achievements = ref([])

  // 登录状态
  const isLoggedIn = ref(false)

  // 是否是 VIP
  const isVip = computed(() => {
    if (!userInfo.value.vipExpiry) return false
    return new Date(userInfo.value.vipExpiry) > new Date()
  })

  // 设置用户信息
  const setUserInfo = (info) => {
    userInfo.value = { ...userInfo.value, ...info }
    isLoggedIn.value = true
  }

  // 退出登录
  const logout = () => {
    userInfo.value = {
      id: '',
      name: '',
      avatar: '',
      phone: '',
      email: '',
      level: 0,
      vipExpiry: null,
      dailyGoal: 10,
      reminderTime: '09:00'
    }
    isLoggedIn.value = false
  }

  // 更新学习进度
  const updateProgress = (data) => {
    progress.value = { ...progress.value, ...data }
  }

  // 打卡
  const checkIn = () => {
    const today = new Date().toISOString().split('T')[0]
    if (!progress.value.checkInDates.includes(today)) {
      progress.value.checkInDates.push(today)
      progress.value.currentStreak += 1
      progress.value.totalDays += 1
      progress.value.lastStudyDate = today
    }
  }

  return {
    userInfo,
    progress,
    achievements,
    isLoggedIn,
    isVip,
    setUserInfo,
    logout,
    updateProgress,
    checkIn
  }
})