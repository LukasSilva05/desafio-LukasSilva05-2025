const animais = {
  Rex: {
    Tipo: 'cão',
    Brinquedos: ["RATO", "BOLA"]
  },
  Mimi: {
    Tipo: 'gato',
    Brinquedos: ["BOLA", "LASER"]
  },
  Fofo: {
    Tipo: 'gato',
    Brinquedos: ["BOLA", "RATO", "LASER"]
  },
  Zero: {
    Tipo: 'gato',
    Brinquedos: ["RATO", "BOLA"]
  },
  Bola: {
    Tipo: 'cão',
    Brinquedos: ["CAIXA", "NOVELO"]
  },
  Bebe: {
    Tipo: 'cão',
    Brinquedos: ["LASER", "RATO", "BOLA"]
  },
  Loco: {
    Tipo: 'jabuti',
    Brinquedos: ["SKATE", "RATO"]
  },
}

const brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"]


class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    const pessoa1 = brinquedosPessoa1.split(',')
    const pessoa2 = brinquedosPessoa2.split(',')
    const listaDeAnimais = ordemAnimais.split(',')

    if (new Set(listaDeAnimais).size != listaDeAnimais.length) {
      return { erro: 'Animal inválido' }
    }

    for (const animal of listaDeAnimais) {
      if (!(animal in animais)) {
        return { erro: 'Animal inválido' }
      }
    }


    if (new Set(pessoa1).size != pessoa1.length || new Set(pessoa2).size != pessoa2.length) {
      return { erro: 'Brinquedo inválido' }
    }

    for (const brinquedo of new Set([...pessoa1, ...pessoa2])) {
      if (!brinquedosValidos.includes(brinquedo)) {
        return { erro: 'Brinquedo inválido' }
      }
    }

    const resultado = []
    let adotadosPessoa1 = 0
    let adotadosPessoa2 = 0
    let gatosPessoa1 = 0
    let gatosPessoa2 = 0

    for (let nomeDoAnimal of listaDeAnimais) {
      const animal = animais[nomeDoAnimal]
      let sePessoa1Pode = verificaSePodeAdotar(animal, pessoa1)
      let sePessoa2Pode = verificaSePodeAdotar(animal, pessoa2)
      let destino = 'abrigo'

      if (animal.Tipo === 'gato') {
        if (gatosPessoa1 > 0) {
          sePessoa1Pode = false
        }
        if (gatosPessoa2 > 0) {
          sePessoa2Pode = false
        }
      }

      if (sePessoa1Pode && sePessoa2Pode) {
        destino = 'abrigo'
      }
      else if (sePessoa1Pode && adotadosPessoa1 < 3) {
        destino = 'pessoa 1'
        adotadosPessoa1++
        if (animal.Tipo === 'gato') {
          gatosPessoa1++
        }
      }
      else if (sePessoa2Pode && adotadosPessoa2 < 3) {
        destino = 'pessoa 2'
        adotadosPessoa2++
        if (animal.Tipo === 'gato') {
          gatosPessoa2++
        }
      }

      resultado.push(`${nomeDoAnimal} - ${destino}`)
    }
    resultado.sort();

    return {
      lista: resultado
    };
  }
}

function verificaSePodeAdotar(animalInfo, BrinquedosDaPessoa) {
  if (animalInfo.Tipo === 'jabuti') {
    return animalInfo.Brinquedos.every(b => BrinquedosDaPessoa.includes(b))
  }

  const brinquedosFavoritos = animalInfo.Brinquedos
  let i = 0
  for (let brinquedo of BrinquedosDaPessoa) {
    if (brinquedo == brinquedosFavoritos[i]) {
      i++
    }
    if (i == brinquedosFavoritos.length) {
      return true
    }
  }
  return false
}


export { AbrigoAnimais as AbrigoAnimais };
