<script setup>
import { useFinancasStore } from '../stores/financas.js'

const financas = useFinancasStore()

const formatador = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

function moeda(valor) {
  return formatador.format(valor)
}

function diaMes(dataISO) {
  const [, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}`
}
</script>

<template>
  <section class="card-lista">
    <h2>Transações do mês</h2>

    <p v-if="financas.doMes.length === 0" class="vazio">
      Nenhuma transação registrada neste mês.
    </p>

    <ul v-else class="lista">
      <li v-for="t in financas.doMes" :key="t.id" class="item">
        <span class="data">{{ diaMes(t.data) }}</span>

        <div class="info">
          <strong>{{ t.descricao }}</strong>
          <small>{{ t.categoria }}</small>
        </div>

        <span class="valor" :class="t.tipo">
          {{ t.tipo === 'entrada' ? '+' : '−' }} {{ moeda(t.valor) }}
        </span>

        <button
          type="button"
          class="btn-remover"
          title="Remover transação"
          @click="financas.remover(t.id)"
        >
          ×
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.card-lista {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-self: start;
}
h2 {
  margin: 0;
  font-size: 1.1rem;
  color: #1e293b;
}
.vazio {
  margin: 0;
  color: #64748b;
  font-size: 0.92rem;
}
.lista {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
}
.item {
  display: grid;
  grid-template-columns: 48px 1fr auto auto;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f1f5f9;
}
.item:last-child {
  border-bottom: none;
}
.data {
  font-size: 0.9rem;
  color: #64748b;
}
.info {
  display: flex;
  flex-direction: column;
}
.info strong {
  font-size: 0.96rem;
  color: #1e293b;
  font-weight: 500;
}
.info small {
  font-size: 0.82rem;
  color: #64748b;
}
.valor {
  font-size: 0.96rem;
  font-weight: 500;
}
.valor.entrada {
  color: #16a34a;
}
.valor.saida {
  color: #dc2626;
}
.btn-remover {
  background: transparent;
  border: none;
  color: #94a3b8;
  font-size: 1.15rem;
  cursor: pointer;
  padding: 2px 6px;
}
.btn-remover:hover {
  color: #dc2626;
}
</style>
