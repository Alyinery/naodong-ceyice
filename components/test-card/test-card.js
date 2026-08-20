// 测试卡片组件
Component({
  properties: {
    item: {
      type: Object,
      value: {}
    },
    tilt: {
      type: String,
      value: '' // tilt-l / tilt-r，拼贴感倾斜
    }
  },
  methods: {
    onTap() {
      this.triggerEvent('tap', { item: this.data.item })
    }
  }
})
