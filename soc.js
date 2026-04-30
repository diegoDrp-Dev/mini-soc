const fs = require('fs')

const LOG_FILE = '../api-segura-limpo/logs.txt' // ajusta se necessário

function analyzeLogs() {
  if (!fs.existsSync(LOG_FILE)) {
    console.log('❌ Logs não encontrados')
    return
  }

  const logs = fs.readFileSync(LOG_FILE, 'utf-8').split('\n')

  let failCount = 0
  let users = {}

  logs.forEach(line => {
    if (line.includes('FAIL_LOGIN')) {
      failCount++

      const match = line.match(/user=(\w+)/)
      if (match) {
        const user = match[1]
        users[user] = (users[user] || 0) + 1
      }
    }
  })

  console.log('\n📊 ANÁLISE DE SEGURANÇA')
  console.log('Total de falhas:', failCount)

  Object.entries(users).forEach(([user, count]) => {
    console.log(`- ${user}: ${count} tentativas`)

    if (count >= 5) {
      console.log(`🚨 ALERTA: POSSÍVEL BRUTE FORCE em ${user}`)
    }
  })

  if (failCount >= 10) {
    console.log('\n🚨 ALERTA GERAL: POSSÍVEL ATAQUE EM ANDAMENTO')
  }
}

analyzeLogs()