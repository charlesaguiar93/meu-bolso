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
</script>

<template>
  <section class="grade-cartoes">
    <article class="cartao verde">
      <span class="rotulo">Entradas</span>
      <strong class="valor">{{ moeda(financas.totalEntradas) }}</strong>
    </article>

    <article class="cartao vermelho">
      <span class="rotulo">Saídas</span>
      <strong class="valor">{{ moeda(financas.totalSaidas) }}</strong>
    </article>

    <article class="cartao" :class="financas.saldo < 0 ? 'vermelho' : 'verde'">
      <span class="rotulo">Saldo</span>
      <strong class="valor" :class="{ negativo: financas.saldo < 0 }">
        {{ moeda(financas.saldo) }}
      </strong>
    </article>
  </section>
</template>

<style scoped>
.grade-cartoes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.cartao {
  background: #ffffff;
  border-radius: 12px;
  padding: 18px 20px;
  border-top: 4px solid #16a34a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cartao.vermelho {
  border-top-color: #dc2626;
}
.rotulo {
  font-size: 0.9rem;
  color: #475569;
}
.valor {
  font-size: 1.5rem;
  color: #1e293b;
}
.valor.negativo {
  color: #dc2626;
}
@media (max-width: 760px) {
  .grade-cartoes {
    grid-template-columns: 1fr;
  }
}
</style>
