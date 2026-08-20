/**
 * 结果海报组件（Canvas 2D）
 * 设计稿 750x1280，根据画布实际尺寸等比缩放绘制
 * 风格：纯白干净底 + 低多边形折纸人物 + 软卡片，无描边
 * 小程序码：官方码需在微信公众平台下载（设置-基本设置-小程序码及线下物料下载）
 * 或后端调 wxacode.getUnlimited 生成，放到 images/wxacode.png 即自动绘制；
 * 图片缺失时降级显示「微信搜索」引导文案。
 */
const common = require('../../utils/common.js')
const pairCloud = require('../../utils/pair-cloud.js')

Component({
  properties: {
    test: {
      type: Object,
      value: null
    },
    result: {
      type: Object,
      value: null
    },
    footer: {
      type: String,
      value: ''
    },
    // 顶部主文案：单人「你的人格类型是」/ 配对成功「你们的配对结果是」
    headline: {
      type: String,
      value: '你的人格类型是'
    },
    // 配对成功时的双方头像信息 { myAvatar, myNick, friendAvatar, friendNick }
    partner: {
      type: Object,
      value: null
    }
  },
  data: {
    canvasHeight: 1161
  },
  lifetimes: {
    ready() {
      this.initCanvas()
    }
  },
  observers: {
    'result, footer, headline, partner': function () {
      if (this.canvasNode) this.drawPoster()
    }
  },
  methods: {
    initCanvas() {
      this.createSelectorQuery()
        .select('#poster')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) return
          const { node, width, height } = res[0]
          const dpr = (wx.getWindowInfo && wx.getWindowInfo().pixelRatio) || wx.getSystemInfoSync().pixelRatio || 2
          node.width = width * dpr
          node.height = height * dpr
          this.canvasNode = node
          this.dpr = dpr
          this.drawPoster()
        })
    },

    drawPoster() {
      const node = this.canvasNode
      const test = this.data.test
      const result = this.data.result
      if (!node || !test || !result) return
      const ctx = node.getContext('2d')
      const dpr = this.dpr
      const W = 750
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const s = node.width / dpr / W
      ctx.scale(s, s)

      const colors = common.palette(test.color)
      const INK = '#20252A'
      const BLOCK_H = 156
      const QR_PAD = 40
      const DISCLAIMER_PAD = 28
      const BOTTOM_PAD = 30
      // 双人头像块（配对成功时显示）：头像 110 + 昵称区 ≈ 154
      const partner = this.data.partner
      const PARTNER_H = partner ? 154 : 0
      const headline = this.data.headline || '你的人格类型是'

      // ---------- 首次尝试加载小程序码图片 ----------
      if (!this._qrChecked) {
        this._qrChecked = true
        this.tryLoadQrCode()
      }
      const qr = this._qrImg || null

      // ---------- 第一次 pass：量出内容实际有多高 ----------
      // 顶部
      ctx.textAlign = 'center'
      ctx.fillStyle = '#9AA1A8'
      ctx.font = '22px sans-serif'
      ctx.fillText(test.title, W / 2, 70)
      ctx.fillStyle = INK
      ctx.font = 'bold 34px sans-serif'
      ctx.fillText(headline, W / 2, 120)

      // 结果标题
      const title = this.splitTitle(result.title)
      let cursorY = 200
      ctx.fillStyle = INK
      ctx.font = 'bold 52px sans-serif'
      cursorY += this.wrapTextCenter(ctx, title.main, W / 2, cursorY, W - 160, 70, 1)
      if (title.hasSub) {
        cursorY += 24
        ctx.fillStyle = '#5F6672'
        ctx.font = 'bold 36px sans-serif'
        cursorY += this.wrapTextCenter(ctx, title.sub, W / 2, cursorY, W - 160, 52, 2)
      }

      // 英文名
      cursorY += 40
      ctx.fillStyle = colors.deep
      ctx.font = 'bold 30px sans-serif'
      this.fillTextCenter(ctx, String(result.en || '').toUpperCase(), W / 2, cursorY)

      // 双人头像块（配对成功）
      if (PARTNER_H) cursorY += PARTNER_H

      // 折纸人物
      const charTop = cursorY + 40
      const charCy = charTop + 220
      const look = (result && result.look) || null
      this.drawCharacter(ctx, colors, W / 2, charCy, 0.75, look)

      // 分隔线
      const dividerY = charCy + 60
      ctx.strokeStyle = '#E9ECEF'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(96, dividerY)
      ctx.lineTo(W - 96, dividerY)
      ctx.stroke()

      // 描述
      ctx.fillStyle = '#5F6672'
      ctx.font = '28px sans-serif'
      const descY = dividerY + 50
      const descLines = this.wrapText(ctx, result.desc, 96, descY, W - 192, 44, 4)

      // 补充信息（双人配对码）
      let footerEndY = descY + descLines * 44
      if (this.data.footer) {
        footerEndY += 48
        ctx.fillStyle = colors.light
        this.roundRect(96, footerEndY, W - 192, 64, 20)
        ctx.fill()
        ctx.fillStyle = INK
        ctx.font = 'bold 32px sans-serif'
        this.wrapText(ctx, this.data.footer, 130, footerEndY + 42, W - 260, 44, 1)
        footerEndY += 64
      }

      // 计算最终海报高度（二维码块紧贴内容，不留大段空白）
      const blockY = footerEndY + QR_PAD
      const H = blockY + BLOCK_H + DISCLAIMER_PAD + 24 + BOTTOM_PAD

      // ---------- 第二次 pass：按实际高度重画 ----------
      // 调整 canvas 缓冲区高度，让 CSS 与内部坐标比例一致
      node.height = node.width * H / W
      this.setData({ canvasHeight: 680 * H / W })

      // 重新取 context（resize 后建议重取）
      const ctx2 = node.getContext('2d')
      this._ctx2 = ctx2
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx2.scale(s, s)
      ctx2.clearRect(0, 0, W, H)

      // 白底
      ctx2.fillStyle = '#FFFFFF'
      ctx2.fillRect(0, 0, W, H)

      // 顶部
      ctx2.textAlign = 'center'
      ctx2.fillStyle = '#9AA1A8'
      ctx2.font = '22px sans-serif'
      ctx2.fillText(test.title, W / 2, 70)
      ctx2.fillStyle = INK
      ctx2.font = 'bold 34px sans-serif'
      ctx2.fillText(headline, W / 2, 120)

      // 结果标题
      cursorY = 200
      ctx2.fillStyle = INK
      ctx2.font = 'bold 52px sans-serif'
      cursorY += this.wrapTextCenter(ctx2, title.main, W / 2, cursorY, W - 160, 70, 1)
      if (title.hasSub) {
        cursorY += 24
        ctx2.fillStyle = '#5F6672'
        ctx2.font = 'bold 36px sans-serif'
        cursorY += this.wrapTextCenter(ctx2, title.sub, W / 2, cursorY, W - 160, 52, 2)
      }

      // 英文名
      cursorY += 40
      ctx2.fillStyle = colors.deep
      ctx2.font = 'bold 30px sans-serif'
      this.fillTextCenter(ctx2, String(result.en || '').toUpperCase(), W / 2, cursorY)

      // 双人头像块（配对成功）：占位圆 + 异步加载头像后覆盖
      if (PARTNER_H) {
        this.drawPartnerBlock(ctx2, W, cursorY + 20, partner)
      }

      // 折纸人物
      this.drawCharacter(ctx2, colors, W / 2, charCy, 0.75, look)

      // 分隔线
      ctx2.strokeStyle = '#E9ECEF'
      ctx2.lineWidth = 4
      ctx2.beginPath()
      ctx2.moveTo(96, dividerY)
      ctx2.lineTo(W - 96, dividerY)
      ctx2.stroke()

      // 描述
      ctx2.fillStyle = '#5F6672'
      ctx2.font = '28px sans-serif'
      this.wrapText(ctx2, result.desc, 96, descY, W - 192, 44, 4)

      // 补充信息（双人配对码）
      if (this.data.footer) {
        const fy = descY + descLines * 44 + 48
        ctx2.fillStyle = colors.light
        this.roundRect(96, fy, W - 192, 64, 20)
        ctx2.fill()
        ctx2.fillStyle = INK
        ctx2.font = 'bold 32px sans-serif'
        this.wrapText(ctx2, this.data.footer, 130, fy + 42, W - 260, 44, 1)
      }

      // 二维码区 / 降级引导
      if (qr) {
        ctx2.fillStyle = colors.light
        this.roundRect(96, blockY, W - 192, BLOCK_H, 24)
        ctx2.fill()
        ctx2.fillStyle = '#FFFFFF'
        this.roundRect(118, blockY + 16, 124, 124, 16)
        ctx2.fill()
        ctx2.drawImage(qr, 122, blockY + 20, 116, 116)
        ctx2.textAlign = 'left'
        ctx2.fillStyle = INK
        ctx2.font = 'bold 30px sans-serif'
        ctx2.fillText('长按识别小程序码', 268, blockY + 62)
        ctx2.fillStyle = '#5F6672'
        ctx2.font = '24px sans-serif'
        ctx2.fillText('进入「脑洞测一测」', 268, blockY + 102)
        ctx2.fillText('测测你的人格类型', 268, blockY + 134)
      } else {
        ctx2.textAlign = 'center'
        ctx2.fillStyle = INK
        ctx2.font = 'bold 32px sans-serif'
        ctx2.fillText('微信搜索「脑洞测一测」', W / 2, blockY + 58)
        ctx2.fillStyle = '#5F6672'
        ctx2.font = '24px sans-serif'
        ctx2.fillText('分享给好友，一起测测谁更有梗', W / 2, blockY + 104)
      }

      // 免责声明
      ctx2.textAlign = 'center'
      ctx2.fillStyle = '#C8C8C8'
      ctx2.font = '20px sans-serif'
      ctx2.fillText('纯属娱乐 · 结果无任何科学依据', W / 2, blockY + BLOCK_H + DISCLAIMER_PAD)
    },

    // 尝试加载小程序码图片（存在则触发重绘，把码画进海报）
    tryLoadQrCode() {
      const node = this.canvasNode
      if (!node || !node.createImage) return
      const img = node.createImage()
      img.onload = () => {
        this._qrImg = img
        this.drawPoster()
      }
      img.onerror = () => {
        // 图片不存在时保持降级文案，不重绘
      }
      img.src = '/images/wxacode.png'
    },

    // 绘制低多边形折纸人物（几何坐标 0-280 x、0-300 y，底边中心对齐 cx/cy）
    // look: { face, prop } 专属造型——face 控制表情，prop 为道具 emoji（缺省画默认脸）
    drawCharacter(ctx, colors, cx, cy, s, look) {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.scale(s, s)
      ctx.translate(-140, -300)

      // 投影
      ctx.save()
      ctx.translate(140, 283)
      ctx.scale(1, 9 / 48)
      ctx.fillStyle = '#E7EBEF'
      ctx.beginPath()
      ctx.arc(0, 0, 48, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // 身体（左亮右暗，折纸裙形）
      ctx.fillStyle = colors.base
      this.poly(ctx, [[44, 224], [140, 224], [140, 272], [88, 272]])
      ctx.fillStyle = colors.dark
      this.poly(ctx, [[140, 224], [236, 224], [192, 272], [140, 272]])
      // 身体中间折痕
      ctx.fillStyle = colors.dark
      ctx.globalAlpha = 0.18
      this.poly(ctx, [[138, 224], [142, 224], [138, 270], [134, 270]])
      ctx.globalAlpha = 1

      // 脖子
      ctx.fillStyle = colors.dark
      ctx.fillRect(120, 200, 40, 24)

      // 头顶折纸切面（明显的屋顶折纸，与头部正面无缝衔接）
      ctx.fillStyle = colors.light
      this.poly(ctx, [[60, 40], [88, 6], [195, 6]])
      ctx.fillStyle = colors.medium
      this.poly(ctx, [[60, 40], [195, 6], [220, 40]])

      // 头部正面（160×160）
      ctx.fillStyle = colors.base
      ctx.fillRect(60, 40, 160, 160)

      // 头部左侧阴影折纸面（增加立体感）
      ctx.fillStyle = colors.light
      ctx.globalAlpha = 0.45
      this.poly(ctx, [[60, 40], [88, 40], [88, 200], [60, 200]])
      ctx.globalAlpha = 1

      // 头部中间折痕
      ctx.fillStyle = colors.dark
      ctx.globalAlpha = 0.14
      this.poly(ctx, [[138, 40], [142, 40], [142, 200], [138, 200]])
      ctx.globalAlpha = 1

      // 五官（按 look.face 变表情）
      this.drawFace(ctx, colors.ink, (look && look.face) || 'plain')

      // 道具 emoji（画在头部右侧，像飘在身边的随身物）
      if (look && look.prop) {
        // 白底圆徽章
        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.arc(248, 92, 26, 0, Math.PI * 2)
        ctx.fill()
        // 细描边
        ctx.strokeStyle = '#20252A'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(248, 92, 26, 0, Math.PI * 2)
        ctx.stroke()
        ctx.font = '44px sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(look.prop, 248, 92)
      }

      ctx.restore()
    },

    // 绘制双方头像条（配对成功）：占位圆 + 昵称 + 💘，头像异步加载后覆盖
    drawPartnerBlock(ctx, W, y, partner) {
      const p = partner || {}
      const size = 110
      const gap = 190
      const cx = W / 2
      const left = cx - gap - size / 2
      const right = cx + gap - size / 2

      // 占位圆底 + 描边
      this.circlePath(ctx, left + size / 2, y + size / 2, size / 2)
      ctx.fillStyle = '#F4F5F7'
      ctx.fill()
      ctx.strokeStyle = '#D9DEE4'
      ctx.lineWidth = 4
      ctx.stroke()
      this.circlePath(ctx, right + size / 2, y + size / 2, size / 2)
      ctx.fillStyle = '#F4F5F7'
      ctx.fill()
      ctx.strokeStyle = '#D9DEE4'
      ctx.lineWidth = 4
      ctx.stroke()

      // 昵称
      ctx.textAlign = 'center'
      ctx.fillStyle = '#5F6672'
      ctx.font = 'bold 26px sans-serif'
      ctx.fillText(p.myNick || '我', cx - gap, y + size + 30)
      ctx.fillText(p.friendNick || '好友', cx + gap, y + size + 30)

      // 中间 💘
      ctx.font = '44px sans-serif'
      ctx.fillText('💘', cx, y + size / 2 + 4)

      // 异步加载双方头像并覆盖绘制
      const self = this
      Promise.all([p.myAvatar, p.friendAvatar].map((s) => pairCloud.resolveImageSrc(s)))
        .then((srcs) => Promise.all(srcs.map((s) => self.loadImage(s))))
        .then((imgs) => {
          if (!this.canvasNode || !this._ctx2) return
          if (imgs[0]) this.drawCircleImage(this._ctx2, left, y, size, imgs[0])
          if (imgs[1]) this.drawCircleImage(this._ctx2, right, y, size, imgs[1])
        })
        .catch(() => {})
    },

    // 加载图片（canvas 2d），缓存避免重复加载；本地路径/网络图均支持
    loadImage(src) {
      const node = this.canvasNode
      if (!node || !node.createImage || !src) return Promise.resolve(null)
      if (this._imgCache && this._imgCache[src]) return Promise.resolve(this._imgCache[src])
      return new Promise((resolve) => {
        const img = node.createImage()
        img.onload = () => {
          this._imgCache = this._imgCache || {}
          this._imgCache[src] = img
          resolve(img)
        }
        img.onerror = () => resolve(null)
        img.src = src
      })
    },

    // 圆形裁剪绘制头像 + 白色描边
    drawCircleImage(ctx, x, y, size, img) {
      ctx.save()
      this.circlePath(ctx, x + size / 2, y + size / 2, size / 2)
      ctx.clip()
      ctx.drawImage(img, x, y, size, size)
      ctx.restore()
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 6
      this.circlePath(ctx, x + size / 2, y + size / 2, size / 2)
      ctx.stroke()
    },

    // 圆形路径
    circlePath(ctx, cx, cy, r) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.closePath()
    },

    // 表情绘制（9 种）：plain / zzz / happy / star / shock / flat / dark / cool / cry
    // 全部按 160×160 头部区域设计，眼睛中心 y≈106，嘴巴 y≈152-158
    drawFace(ctx, ink, face) {
      switch (face) {
        case 'zzz': // 困倦：粗眯眼 + 小圆嘴
          ctx.fillStyle = ink
          ctx.fillRect(108, 103, 24, 7)
          ctx.fillRect(148, 103, 24, 7)
          ctx.beginPath()
          ctx.arc(140, 155, 6, 0, Math.PI * 2)
          ctx.fill()
          break
        case 'happy': // 开心：弯眼（∩）+ 张嘴笑（∪）
          ctx.fillStyle = ink
          this.arcEye(ctx, 122, 106, 11)
          this.arcEye(ctx, 158, 106, 11)
          ctx.beginPath()
          ctx.arc(140, 151, 12, 0, Math.PI)
          ctx.closePath()
          ctx.fill()
          break
        case 'star': // 星星眼：大旋转方块 + 小抿嘴
          ctx.fillStyle = ink
          this.diamond(ctx, 122, 106, 9)
          this.diamond(ctx, 158, 106, 9)
          ctx.fillRect(128, 153, 24, 8)
          break
        case 'shock': // 震惊：大圆眼 + O 嘴
          ctx.fillStyle = ink
          ctx.beginPath()
          ctx.arc(122, 106, 10, 0, Math.PI * 2)
          ctx.fill()
          ctx.beginPath()
          ctx.arc(158, 106, 10, 0, Math.PI * 2)
          ctx.fill()
          ctx.beginPath()
          ctx.arc(140, 157, 11, 0, Math.PI * 2)
          ctx.fill()
          break
        case 'flat': // 无语：粗斜眼 + 撇嘴（用填充平行四边形，避免细线消失）
          ctx.fillStyle = ink
          // 左眼（/ 方向）
          this.poly(ctx, [[108, 112], [134, 100], [138, 108], [112, 120]])
          // 右眼（\ 方向）
          this.poly(ctx, [[146, 100], [172, 112], [168, 120], [142, 108]])
          // 撇嘴（稍斜的粗条）
          this.poly(ctx, [[128, 154], [156, 148], [158, 156], [130, 162]])
          break
        case 'dark': // 黑眼圈：大方眼 + 下眼袋 + 平嘴
          ctx.fillStyle = ink
          ctx.fillRect(108, 93, 24, 28)
          ctx.fillRect(148, 93, 24, 28)
          ctx.fillRect(124, 154, 32, 10)
          ctx.globalAlpha = 0.25
          ctx.fillStyle = '#4A3A3A'
          ctx.fillRect(106, 122, 28, 11)
          ctx.fillRect(146, 122, 28, 11)
          ctx.globalAlpha = 1
          break
        case 'cool': // 墨镜：大墨镜带 + 平嘴
          ctx.fillStyle = ink
          this.roundRectPath(ctx, 96, 90, 88, 32, 10)
          ctx.fill()
          ctx.fillRect(130, 156, 20, 7)
          break
        case 'cry': // 哭：大方眼 + 泪滴 + 开口哭嘴
          ctx.fillStyle = ink
          ctx.fillRect(108, 93, 24, 28)
          ctx.fillRect(148, 93, 24, 28)
          ctx.fillStyle = '#7EA6D8'
          ctx.beginPath()
          ctx.arc(122, 132, 7, 0, Math.PI * 2)
          ctx.fill()
          ctx.beginPath()
          ctx.arc(158, 132, 7, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = ink
          ctx.fillRect(128, 148, 24, 20)
          break
        default: // plain 默认：大方眼 + 平嘴
          ctx.fillStyle = ink
          ctx.fillRect(108, 93, 24, 28)
          ctx.fillRect(148, 93, 24, 28)
          ctx.fillRect(124, 154, 32, 10)
      }
    },

    // 上半圆（∩ 形笑眼）
    arcEye(ctx, cx, cy, r) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, Math.PI, 0)
      ctx.closePath()
      ctx.fill()
    },

    // 旋转 45° 方块（星星眼）
    diamond(ctx, cx, cy, r) {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(Math.PI / 4)
      ctx.fillRect(-r, -r, r * 2, r * 2)
      ctx.restore()
    },

    // 圆角矩形路径（不依赖基础库 roundRect）
    roundRectPath(ctx, x, y, w, h, r) {
      const rr = Math.min(r, w / 2, h / 2)
      ctx.beginPath()
      ctx.moveTo(x + rr, y)
      ctx.arcTo(x + w, y, x + w, y + h, rr)
      ctx.arcTo(x + w, y + h, x, y + h, rr)
      ctx.arcTo(x, y + h, x, y, rr)
      ctx.arcTo(x, y, x + w, y, rr)
      ctx.closePath()
    },

    splitTitle(title) {
      if (!title) return { hasSub: false, main: '', sub: '' }
      const idx = title.indexOf('：')
      if (idx > 0 && idx < title.length - 1) {
        return { hasSub: true, main: title.slice(0, idx), sub: title.slice(idx + 1) }
      }
      return { hasSub: false, main: title, sub: '' }
    },

    // 多边形填充
    poly(ctx, pts) {
      ctx.beginPath()
      ctx.moveTo(pts[0][0], pts[0][1])
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1])
      ctx.closePath()
      ctx.fill()
    },

    // 居中绘制单行文字
    fillTextCenter(ctx, text, cx, y) {
      const w = ctx.measureText(String(text || '')).width
      ctx.fillText(String(text || ''), cx - w / 2, y)
    },

    // 自动换行并居中绘制，返回实际占用高度（行数 × lineHeight）
    wrapTextCenter(ctx, text, cx, y, maxWidth, lineHeight, maxLines) {
      if (!text) return 0
      ctx.textAlign = 'left'
      const chars = String(text).split('')
      const lineTexts = []
      let line = ''
      for (let i = 0; i < chars.length; i++) {
        const testLine = line + chars[i]
        if (ctx.measureText(testLine).width > maxWidth && line) {
          lineTexts.push(line)
          if (lineTexts.length >= maxLines) break
          line = chars[i]
        } else {
          line = testLine
        }
      }
      if (line && lineTexts.length < maxLines) {
        lineTexts.push(line)
      }
      if (lineTexts.length === maxLines && chars.length > lineTexts.join('').length) {
        const last = lineTexts[maxLines - 1]
        lineTexts[maxLines - 1] = last.slice(0, -1) + '…'
      }
      lineTexts.forEach((t, i) => {
        this.fillTextCenter(ctx, t, cx, y + i * lineHeight)
      })
      return lineTexts.length * lineHeight
    },

    // 自动换行绘制（左对齐），返回行数
    wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
      if (!text) return 0
      ctx.textAlign = 'left'
      const chars = String(text).split('')
      let line = ''
      let lines = 0
      for (let i = 0; i < chars.length; i++) {
        const testLine = line + chars[i]
        if (ctx.measureText(testLine).width > maxWidth && line) {
          ctx.fillText(line, x, y + lines * lineHeight)
          lines++
          if (lines >= maxLines) {
            ctx.fillText('…', x, y + (maxLines - 1) * lineHeight)
            return lines
          }
          line = chars[i]
        } else {
          line = testLine
        }
      }
      if (line) {
        ctx.fillText(line, x, y + lines * lineHeight)
      }
      return lines
    },

    roundRect(x, y, w, h, r) {
      const ctx = this.canvasNode.getContext('2d')
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.arcTo(x + w, y, x + w, y + h, r)
      ctx.arcTo(x + w, y + h, x, y + h, r)
      ctx.arcTo(x, y + h, x, y, r)
      ctx.arcTo(x, y, x + w, y, r)
      ctx.closePath()
    },

    onSave() {
      const node = this.canvasNode
      if (!node) return
      wx.canvasToTempFilePath({
        canvas: node,
        destWidth: node.width,
        destHeight: node.height,
        success: (res) => {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => wx.showToast({ title: '已保存到相册', icon: 'success' }),
            fail: (err) => {
              const msg = (err && err.errMsg) || ''
              if (msg.indexOf('auth') > -1 || msg.indexOf('deny') > -1) {
                wx.showModal({
                  title: '需要相册权限',
                  content: '保存海报需要访问你的相册，请在设置中开启',
                  confirmText: '去设置',
                  success: (r) => {
                    if (r.confirm) {
                      wx.openSetting({
                        success: (s) => {
                          if (s.authSetting['scope.writePhotosAlbum']) this.onSave()
                        }
                      })
                    }
                  }
                })
              } else {
                wx.showToast({ title: '保存失败，请重试', icon: 'none' })
              }
            }
          })
        },
        fail: () => wx.showToast({ title: '海报生成失败', icon: 'none' })
      })
    }
  }
})
