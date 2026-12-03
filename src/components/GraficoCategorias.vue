<script setup>
import { computed } from 'vue'
import { useFinancasStore } from '../stores/financas.js'

const financas = useFinancasStore()

const maiorGasto = computed(() =>
  financas.gastosPorCategoria.length > 0 ? financas.gastosPorCategoria[0].total : 0
)

const formatador = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

function moeda(valor) {
  return formatador.format(valor)
}

function largura(total) {
  if (!maiorGasto.value) return '0%'
  return `${(total / maiorGasto.value) * 100}%`
}
</script>

<template>
  <section class="card-grafico">
    <h2>Gastos por categoria</h2>

    <p v-if="financas.gastosPorCategoria.length === 0" class="vazio">
      Nenhuma saída registrada neste mês.
    </p>

    <ul v-else class="lista-barras">
      <li v-for="item in financas.gastosPorCategoria" :key="item.categoria" class="linha-barra">
        <span class="nome-cat">{{ item.categoria }}</span>
        <div class="trilha">
          <div class="barra" :style="{ width: largura(item.total) }"></div>
        </div>
        <span class="valor-cat">{{ moeda(item.total) }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.card-grafico {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
h2 {
  margin: 0;
  font-size: 1.1rem;
  color: #1e293b;
}
.vazio {
  margin: 0;
  color: #64748b;
  font-size: 0.9rem;
}
.lista-barras {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.linha-barra {
  display: grid;
  grid-template-columns: 96px 1fr 84px;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
}
.nome-cat {
  color: #334155;
}
.trilha {
  height: 10px;
  background: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
}
.barra {
  height: 100%;
  background: #f97316;
  border-radius: 999px;
  transition: width 0.25s ease;
}
.valor-cat {
  text-align: right;
  color: #1e293b;
  font-weight: 500;
}
</style>
