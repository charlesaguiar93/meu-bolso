<script setup>
import { ref, computed, watch } from 'vue'
import { useFinancasStore, CATEGORIAS, hojeLocal } from '../stores/financas.js'

const financas = useFinancasStore()

const tipo = ref('saida')
const descricao = ref('')
const valor = ref(null)
const categoria = ref(CATEGORIAS.saida[0])
const data = ref(hojeLocal())
const erro = ref('')

const categoriasAtuais = computed(() => CATEGORIAS[tipo.value])

watch(tipo, (novoTipo) => {
  categoria.value = CATEGORIAS[novoTipo][0]
})

function salvar() {
  if (!descricao.value.trim()) {
    erro.value = 'Informe a descrição da transação.'
    return
  }
  if (!valor.value || valor.value <= 0) {
    erro.value = 'Informe um valor maior que zero.'
    return
  }
  if (!data.value) {
    erro.value = 'Informe a data da transação.'
    return
  }

  erro.value = ''
  financas.adicionar({
    tipo: tipo.value,
    descricao: descricao.value.trim(),
    valor: Number(valor.value),
    categoria: categoria.value,
    data: data.value
  })

  descricao.value = ''
  valor.value = null
  data.value = hojeLocal()
}
</script>

<template>
  <form class="card-form" @submit.prevent="salvar">
    <h2>Nova transação</h2>

    <div class="grupo-radio">
      <label>
        <input v-model="tipo" type="radio" value="entrada" />
        <span>Entrada</span>
      </label>
      <label>
        <input v-model="tipo" type="radio" value="saida" />
        <span>Saída</span>
      </label>
    </div>

    <input
      v-model="descricao"
      type="text"
      class="campo"
      placeholder="Descrição"
    />

    <input
      v-model.number="valor"
      type="number"
      step="0.01"
      min="0.01"
      class="campo"
      placeholder="Valor (R$)"
    />

    <select v-model="categoria" class="campo">
      <option v-for="cat in categoriasAtuais" :key="cat" :value="cat">
        {{ cat }}
      </option>
    </select>

    <input v-model="data" type="date" class="campo" />

    <p v-if="erro" class="mensagem-erro">{{ erro }}</p>

    <button type="submit" class="btn-salvar">Salvar</button>
  </form>
</template>

<style scoped>
.card-form {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
h2 {
  margin: 0;
  font-size: 1.1rem;
  color: #1e293b;
}
.grupo-radio {
  display: flex;
  gap: 18px;
  font-size: 0.94rem;
}
.grupo-radio label {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.campo {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
  background: #ffffff;
  color: #1e293b;
}
.mensagem-erro {
  margin: 0;
  color: #dc2626;
  font-size: 0.86rem;
  font-weight: 600;
}
.btn-salvar {
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 11px;
  font-size: 0.96rem;
  font-weight: 600;
  cursor: pointer;
}
.btn-salvar:hover {
  background: #1d4ed8;
}
</style>
