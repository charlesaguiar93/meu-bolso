import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const CATEGORIAS = {
  entrada: ['Salário', 'Estágio', 'Freela', 'Outros'],
  saida: ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Estudos', 'Outros']
}

export function hojeLocal() {
  const agora = new Date()
  const ano = agora.getFullYear()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

export const useFinancasStore = defineStore('financas', () => {
  // state
  const transacoes = ref(JSON.parse(localStorage.getItem('meu-bolso-transacoes')) || [])
  const mesSelecionado = ref(hojeLocal().slice(0, 7)) // AAAA-MM

  // persistência automática (R7)
  watch(
    transacoes,
    (novas) => {
      localStorage.setItem('meu-bolso-transacoes', JSON.stringify(novas))
    },
    { deep: true }
  )

  // getters
  const doMes = computed(() =>
    transacoes.value
      .filter((t) => t.data.startsWith(mesSelecionado.value))
      .sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id)
  )

  const totalEntradas = computed(() =>
    doMes.value
      .filter((t) => t.tipo === 'entrada')
      .reduce((soma, t) => soma + t.valor, 0)
  )

  const totalSaidas = computed(() =>
    doMes.value
      .filter((t) => t.tipo === 'saida')
      .reduce((soma, t) => soma + t.valor, 0)
  )

  const saldo = computed(() => totalEntradas.value - totalSaidas.value)

  const gastosPorCategoria = computed(() => {
    const grupos = {}
    for (const t of doMes.value.filter((item) => item.tipo === 'saida')) {
      grupos[t.categoria] = (grupos[t.categoria] || 0) + t.valor
    }
    return Object.entries(grupos)
      .map(([categoria, total]) => ({ categoria, total }))
      .sort((a, b) => b.total - a.total)
  })

  // actions
  function adicionar(transacao) {
    transacoes.value.push({
      ...transacao,
      id: Date.now()
    })
  }

  function remover(id) {
    transacoes.value = transacoes.value.filter((t) => t.id !== id)
  }

  return {
    transacoes,
    mesSelecionado,
    doMes,
    totalEntradas,
    totalSaidas,
    saldo,
    gastosPorCategoria,
    adicionar,
    remover
  }
})
