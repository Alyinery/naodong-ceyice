// 选项按钮组件（马卡龙徽章，黑字）
const BADGES = [
  { bg: '#F2D7DE' },
  { bg: '#D9E4F2' },
  { bg: '#D9ECE1' },
  { bg: '#F7E9D2' },
  { bg: '#E3DEF4' },
  { bg: '#F5DFD8' }
]

Component({
  properties: {
    text: {
      type: String,
      value: ''
    },
    index: {
      type: Number,
      value: 0
    },
    disabled: {
      type: Boolean,
      value: false
    }
  },
  data: {
    letter: 'A',
    badgeBg: '#F2D7DE'
  },
  observers: {
    index(v) {
      const i = v % 26
      this.setData({
        letter: String.fromCharCode(65 + i),
        badgeBg: BADGES[i % BADGES.length].bg
      })
    }
  },
  methods: {
    onTap() {
      if (this.data.disabled) return
      this.triggerEvent('tap', { idx: this.data.index })
    }
  }
})
