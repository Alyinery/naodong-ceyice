/**
 * 测试数据注册表
 * 微信小程序不支持动态 require(变量)，因此统一在此静态注册。
 * 新增测试：require 一行 + data/index.js 加一条元数据即可。
 */
module.exports = {
  cpti: require('./cpti.js'),
  sbti: require('./sbti.js'),
  monday: require('./monday.js'),
  nightowl: require('./nightowl.js'),
  milktea: require('./milktea.js'),
  redpacket: require('./redpacket.js'),
  roommate: require('./roommate.js'),
  escape: require('./escape.js')
}
