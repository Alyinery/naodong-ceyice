/**
 * 广告统一封装
 * 未配置广告位 ID 时全部静默跳过（开发/提审阶段友好）
 * 配置位置：app.js globalData.ad
 */
function getConfig() {
  const app = getApp()
  return (app && app.globalData && app.globalData.ad) || { banner: '', rewarded: '', interstitial: '' }
}

/**
 * 激励视频（结果页解锁深度解读）
 * onClose: 完整看完广告后回调
 */
function showRewardedAd(onClose) {
  const { rewarded } = getConfig()
  // 未配置广告位：直接当作"看完"处理（开发模式）
  if (!rewarded || !wx.createRewardedVideoAd) {
    if (onClose) onClose()
    return
  }
  const ad = wx.createRewardedVideoAd({ adUnitId: rewarded })
  ad.onClose((res) => {
    if (res && res.isEnded) {
      if (onClose) onClose()
    } else {
      wx.showToast({ title: '看完广告才能解锁哦', icon: 'none' })
    }
  })
  ad.show().catch(() => {
    ad.load().then(() => ad.show()).catch(() => {})
  })
}

/**
 * 插屏广告（离开结果页时触发）
 */
function createInterstitial() {
  const { interstitial } = getConfig()
  if (!interstitial || !wx.createInterstitialAd) return null
  const ad = wx.createInterstitialAd({ adUnitId: interstitial })
  ad.onError(() => {})
  return ad
}

module.exports = { showRewardedAd, createInterstitial }
