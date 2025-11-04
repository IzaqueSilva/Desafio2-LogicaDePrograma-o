
let saldoVitoria = calcularVitoria(22, 2)
let nivel = nivelRank(saldoVitoria)

function calcularVitoria (qteVitoria, qteDerrota){
let saldoRank = qteVitoria - qteDerrota
  return saldoRank
}

function nivelRank(rankAtual){
  if (rankAtual <= 10){
    return "Ferro"
  }
  else if (rankAtual <= 20){
    return "Bronze"
  }
  else if (rankAtual <= 50){
    return "Prata"
  }
  else if (rankAtual <= 80){
    return "Ouro"
  }

  else if (rankAtual <= 90){
    return "Diamante"
  }

  else if (rankAtual <= 100){
    return "Lendário"
  }
  else if (rankAtual >= 101){
    return "Imortal"
  }
}
console.log(`O Herói tem saldo de ${saldoVitoria} e está no nível: ${nivel}`)



