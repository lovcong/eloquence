<template>
  <div class="page idiom-game">
    <div class="page-header">
      <h1 class="page-title">成语消消乐</h1>
      <div class="game-stats">
        <span>得分: {{ score }}</span>
        <span>关卡: {{ level }}</span>
      </div>
    </div>

    <div class="game-timer">
      <div class="timer-bar">
        <div class="timer-fill" :style="{ width: timeLeft + '%' }"></div>
      </div>
      <div class="timer-text">{{ timeLeft }}秒</div>
    </div>

    <div class="selected-words">
      <div v-for="(word, index) in selectedWords" :key="index" class="word-block selected" @click="deselectWord(index)">
        {{ word }}
      </div>
      <div v-for="n in (4 - selectedWords.length)" :key="'empty-' + n" class="word-block empty">
        {{ n <= (4 - selectedWords.length) ? '?' : '' }}
      </div>
    </div>

    <div class="idiom-grid" :class="{ success: showSuccess, error: showError }">
      <div v-for="(item, index) in grid" :key="index" class="grid-cell" @click="selectWord(item, index)" :class="{ selected: isSelected(index) }">
        {{ item.char }}
      </div>
    </div>

    <div class="found-idioms">
      <div v-for="idiom in foundIdioms" :key="idiom" class="found-idiom">
        {{ idiom }}
      </div>
    </div>

    <div class="action-btns">
      <button v-if="selectedWords.length === 4" class="btn btn-primary btn-block" @click="checkAnswer">
        确认组成成语
      </button>
      <button v-else class="btn btn-outline btn-block" disabled>
        请选择4个字
      </button>
    </div>

    <div v-if="showSuccess" class="modal success-modal">
      <div class="modal-content">
        <div class="success-icon">正确</div>
        <div class="success-idiom">+{{ currentIdiom }}</div>
        <div class="success-score">+{{ 10 + timeLeft }}</div>
        <button class="btn btn-primary" @click="nextLevel">下一关</button>
      </div>
    </div>

    <div v-if="showError" class="modal error-modal">
      <div class="modal-content">
        <div class="error-icon">错误</div>
        <div class="error-text">这不是一个成语</div>
        <button class="btn btn-outline" @click="clearSelection">再试一次</button>
      </div>
    </div>

    <div v-if="gameOver" class="modal gameover-modal">
      <div class="modal-content">
        <div class="gameover-title">游戏结束</div>
        <div class="final-score">最终得分: {{ score }}</div>
        <div class="idioms-found">找出 {{ foundIdioms.length }} 个成语</div>
        <button class="btn btn-primary" @click="restartGame">重新开始</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const idioms = [
  '一心一意', '四面八方', '五颜六色', '七上八下',
  '十全十美', '百发百中', '千言万语', '万众一心',
  '天高云淡', '风和日丽', '山清水秀', '鸟语花香',
  '春暖花开', '秋高气爽', '冬雪春融', '夏雨雨雨',
  '东窗事发', '南征北战', '左顾右盼', '前因后果',
  '上行下效', '左邻右舍', '天南海北', '春夏秋冬',
  '开天辟地', '顶天立地', '欢天喜地', '惊天动地',
  '人山人海', '川流不息', '日新月异', '千变万化'
]

const allChars = '一二三四五六七八九十百千万东南西北天地人心山水鸟语花春风雪雨夏秋冬东西南北方'

const grid = ref([])
const selectedWords = ref([])
const selectedIndices = ref([])
const foundIdioms = ref([])
const currentIdiom = ref('')
const score = ref(0)
const level = ref(1)
const timeLeft = ref(60)
const timeTotal = 60

const showSuccess = ref(false)
const showError = ref(false)
const gameOver = ref(false)

let timer = null

const generateGrid = () => {
  const usedIdioms = [...foundIdioms.value]
  const availableIdioms = idioms.filter(i => !usedIdioms.includes(i))
  const selectedIdioms = []

  for (let i = 0; i < 4 && i < availableIdioms.length; i++) {
    const randIndex = Math.floor(Math.random() * availableIdioms.length)
    selectedIdioms.push(availableIdioms[randIndex])
    availableIdioms.splice(randIndex, 1)
  }

  currentIdiom.value = selectedIdioms[0]

  const chars = []
  selectedIdioms.forEach(idiom => {
    idiom.split('').forEach(char => {
      chars.push({ char, idiom: idiom })
    })
  })

  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]]
  }

  while (chars.length < 16) {
    const randChar = allChars[Math.floor(Math.random() * allChars.length)]
    chars.push({ char: randChar, idiom: '' })
  }

  grid.value = chars.slice(0, 16)
}

const selectWord = (item, index) => {
  if (selectedWords.value.length >= 4) return
  if (selectedIndices.value.includes(index)) return
  if (item.idiom === '') return

  selectedWords.value.push(item.char)
  selectedIndices.value.push(index)
}

const deselectWord = (index) => {
  const idx = selectedIndices.value[index]
  selectedWords.value.splice(index, 1)
  selectedIndices.value.splice(index, 1)
}

const isSelected = (index) => selectedIndices.value.includes(index)

const clearSelection = () => {
  selectedWords.value = []
  selectedIndices.value = []
  showError.value = false
}

const checkAnswer = () => {
  const answer = selectedWords.value.join('')

  if (idioms.includes(answer) && !foundIdioms.value.includes(answer)) {
    foundIdioms.value.push(answer)
    score.value += 10 + timeLeft.value
    showSuccess.value = true
    clearTimer()
  } else if (foundIdioms.value.includes(answer)) {
    showError.value = true
  } else {
    showError.value = true
  }
}

const nextLevel = () => {
  showSuccess.value = false
  clearSelection()
  level.value++
  timeLeft.value = Math.min(timeTotal - (level.value - 1) * 5, timeTotal)
  generateGrid()
  startTimer()
}

const startTimer = () => {
  clearTimer()
  timer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      gameOver.value = true
      clearTimer()
    }
  }, 1000)
}

const clearTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const restartGame = () => {
  score.value = 0
  level.value = 1
  timeLeft.value = timeTotal
  foundIdioms.value = []
  showSuccess.value = false
  showError.value = false
  gameOver.value = false
  clearSelection()
  generateGrid()
  startTimer()
}

onMounted(() => {
  generateGrid()
  startTimer()
})

onUnmounted(() => {
  clearTimer()
})
</script>