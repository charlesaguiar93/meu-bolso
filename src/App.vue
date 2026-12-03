<script setup>
import { storeToRefs } from 'pinia'
import { useFinancasStore } from './stores/financas.js'
import CartoesResumo from './components/CartoesResumo.vue'
import FormTransacao from './components/FormTransacao.vue'
import GraficoCategorias from './components/GraficoCategorias.vue'
import ListaTransacoes from './components/ListaTransacoes.vue'

const financas = useFinancasStore()
const { mesSelecionado } = storeToRefs(financas)
</script>

<template>
  <main class="container">
    <header class="topo">
      <h1>💰 Meu Bolso</h1>

      <label class="seletor-mes">
        <span>Mês:</span>
        <input v-model="mesSelecionado" type="month" />
      </label>
    </header>

    <CartoesResumo />

    <div class="grade-principal">
      <div class="coluna-esquerda">
        <FormTransacao />
        <GraficoCategorias />
      </div>

      <ListaTransacoes />
    </div>
  </main>
</template>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
  background: #f1f5f9;
  color: #1e293b;
}
</style>

<style scoped>
.container {
  max-width: 1060px;
  margin: 28px auto;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.topo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
h1 {
  margin: 0;
  font-size: 1.9rem;
  color: #1e293b;
}
.seletor-mes {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
  color: #334155;
}
.seletor-mes input {
  padding: 8px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #ffffff;
  font-size: 0.95rem;
  color: #1e293b;
}
.grade-principal {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 20px;
}
.coluna-esquerda {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
@media (max-width: 820px) {
  .grade-principal {
    grid-template-columns: 1fr;
  }
}
</style>
