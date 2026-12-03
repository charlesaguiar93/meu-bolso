# 💰 Meu Bolso — Vue.js 3 + Pinia

Aplicação de controle financeiro pessoal construída com gerenciamento de estado global no Pinia (`state`, `getters`, `actions`), filtro mensal, gráfico proporcional de gastos por categoria e persistência automática no `localStorage`.

## Como Executar o Projeto
```bash
npm install
npm run dev
```

## Capturas de Tela
### 1. Mês com Transações, Cartões de Resumo e Gráfico por Categoria
![Mes com transacoes](prints/print1-transacoes.png)

### 2. Mês sem Transações (Cartões Zerados)
![Mes vazio](prints/print2-mes-vazio.png)

### 3. Aba Pinia do Vue.js Devtools com o Store Aberto
![Pinia devtools](prints/print3-pinia-devtools.png)

## Perguntas de Reflexão
1. **O que são `state`, `getters` e `actions`? Dê um exemplo de cada um no seu store.**
   O **`state`** guarda os dados brutos reativos da aplicação (ex.: `transacoes` e `mesSelecionado`). Os **`getters`** são propriedades computadas derivadas do `state` que se recalculam automaticamente quando os dados mudam (ex.: `totalEntradas`, `totalSaidas`, `saldo` e `gastosPorCategoria`). As **`actions`** são funções responsáveis por modificar o `state` com regras de negócio (ex.: `adicionar(transacao)` e `remover(id)`).

2. **Que problema o Pinia resolveu neste projeto? Como seria a comunicação entre os componentes sem ele?**
   O Pinia eliminou a passagem repetitiva de dados por `props` e eventos entre componentes irmãos (`FormTransacao`, `CartoesResumo`, `ListaTransacoes` e `GraficoCategorias`). Sem ele, o `App.vue` teria que concentrar todas as funções e arrays e repassar `props` e `@eventos` em cadeia para cada filho.

3. **Por que foi preciso usar `storeToRefs` para o seletor de mês? O que acontece se você desestruturar o store diretamente? Teste e conte.**
   Porque ao desestruturar diretamente (`const { mesSelecionado } = useFinancasStore()`), o JavaScript copia apenas a *string* primitiva inicial (`"2026-12"`) e perde o vínculo reativo com o Pinia: mudar o `<input type="month">` deixa de atualizar os cartões e a lista. O `storeToRefs(financas)` transforma cada propriedade do `state` em uma `ref` conectada ao store, preservando o `v-model`.

4. **Por que o saldo é um `getter`, e não um valor guardado no `state` e atualizado em cada `action`?**
   Porque como `getter` (`totalEntradas - totalSaidas`), o saldo é sempre calculado a partir das transações do mês selecionado, evitando duplicação de estado e eliminando o risco de ficar dessincronizado quando o usuário alterna o mês ou remove uma transação.

5. **Qual foi a maior dificuldade que você teve durante a atividade e como a resolveu?**
   A maior atenção foi montar o agrupamento de gastos por categoria e calcular a largura proporcional das barras sem dividir por zero quando o mês não possui saídas; a solução foi ordenar o array `gastosPorCategoria` do maior para o menor e usar o primeiro elemento (`maiorGasto`) como base `100%`, retornando `'0%'` quando a lista está vazia.

