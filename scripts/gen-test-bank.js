// 临时脚本：从 data/cpti.js 提取题库快照生成 cloudfunctions/test-bank/bank.js
const fs = require('fs')
const path = require('path')
const cpti = require('../data/cpti.js')

const fields = ['id', 'title', 'category', 'type', 'emoji', 'color', 'version', 'pickCount', 'traits', 'intro', 'disclaimer', 'relationGate', 'bank', 'questions', 'results', 'pairResults']
const bank = {}
fields.forEach((f) => {
  bank[f] = cpti[f]
})

const out =
  '/**\n' +
  ' * 云端题库快照（由 data/cpti.js 生成，seed 时写入云 tests 集合）\n' +
  ' * 修改题库：改 data/cpti.js 后运行生成脚本重新生成，并重新部署 test-bank 云函数\n' +
  ' * version 递增（如 2→3），前端据此判断是否需要重新拉取\n' +
  ' */\n' +
  'module.exports = ' + JSON.stringify(bank, null, 2) + '\n'

const dir = path.join(__dirname, '..', 'cloudfunctions', 'test-bank')
fs.mkdirSync(dir, { recursive: true })
fs.writeFileSync(path.join(dir, 'bank.js'), out, 'utf8')
console.log('written', out.length, 'bytes ->', path.join(dir, 'bank.js'))
