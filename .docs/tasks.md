# Tasks — Implementação do Clima

Este documento divide a implementação descrita no [PRD](./prd.md) em fases progressivas.

- Marque `- [ ]` como `- [x]` somente após concluir todas as tasks e atender aos critérios da fase.
- Execute uma fase por vez e na ordem indicada.
- Consulte o PRD sempre que precisar confirmar textos, formatos, fluxos ou comportamentos.
- Não implemente itens da seção **Fora de escopo** do PRD.

## Fase 1 — Fundação e tipos

Esta fase prepara a estrutura do projeto e os componentes compartilhados que serão usados pela API e pela interface.

### Task 1 — Preparar a estrutura base

- [×] Criar a estrutura sugerida pelo PRD, com `src/services/openMeteo.ts`, `src/utils/weatherCode.ts`, `src/utils/windDirection.ts` e `src/types/weather.ts`.
- [×] Remover o conteúdo inicial do template Vite que não pertence ao aplicativo.
- [×] Configurar o título e o idioma da página em `index.html`.

**Referência no PRD:** seções 3.5 (estrutura de arquivos) e 4.5 (TypeScript).

### Task 2 — Criar os tipos TypeScript

- [×] Definir em `src/types/weather.ts` interfaces para respostas de geocoding, forecast, unidades, dados combinados e dados necessários pela UI.
- [×] Garantir que todas as interfaces usadas pela API e pela aplicação tenham tipagem explícita.
- [×] Não utilizar `any` no código novo.

**Referência no PRD:** seções 3.3 (campos da API), 3.4 (tipagem) e 4.5 (TypeScript).

### Task 3 — Implementar os utilitários de clima

- [×] Criar em `src/utils/weatherCode.ts` o mapeamento completo de WMO para descrição em português.
- [×] Criar em `src/utils/windDirection.ts` a conversão de graus em direção cardinal.
- [×] Fazer ambos os utilitários tratarem códigos ou valores fora dos intervalos esperados.

**Referência no PRD:** seções 2.5 (mapeamento WMO) e 2.6 (direção cardinal).

### Critérios de aprovação — Fase 1

- [×] Os arquivos e diretórios da estrutura base existem.
- [×] `main.ts`, `index.html` e `style.css` não apresentam mais o conteúdo demonstrativo do Vite.
- [×] O projeto compila em strict mode com as interfaces disponíveis.
- [×] Não há uso de `any` nos arquivos novos da aplicação.
- [×] Todos os grupos de weather codes da tabela do PRD são mapeados corretamente.
- [×] Códigos não mapeados retornam uma descrição genérica em português.
- [×] Graus válidos são convertidos para as cardinais do PRD e valores inválidos têm fallback seguro.

**Referência no PRD:** seções 2.5, 2.6, 3.3–3.5 e 4.5.

---

## Fase 2 — Camada de serviço e integração com Open-Meteo

Esta fase implementa todas as requisições externas e o fluxo geocoding → forecast.

### Task 4 — Implementar o acesso ao Geocoding

- [x] Implementar em `src/services/openMeteo.ts` a função `searchCity(cityName)`.
- [x] Construir a requisição com os parâmetros definidos pelo PRD.
- [x] Validar o nome recebido e tratar resposta vazia, rede indisponível e JSON inválido.

**Referência no PRD:** seções 3.3 (Geocoding), 3.4 (camada de serviço) e 4.2–4.3 (validação e erros).

### Task 5 — Implementar o acesso ao Forecast

- [x] Implementar em `src/services/openMeteo.ts` a função `getWeather(latitude, longitude, timezone)`.
- [x] Construir a requisição com latitude, longitude, timezone e os campos `current` definidos pelo PRD.
- [x] Validar latitude, longitude e timezone antes de realizar a requisição.
- [x] Validar todos os campos obrigatórios de `current` e a disponibilidade de `current_units`.

**Referência no PRD:** seções 3.3 (Forecast), 3.4 (camada de serviço) e 4.2–4.3 (validação e erros).

### Task 6 — Implementar a orquestração da busca

- [x] Implementar em `src/services/openMeteo.ts` a função `searchWeather(cityName)`.
- [x] Executar geocoding primeiro e forecast em seguida somente quando o geocoding possuir dados válidos.
- [x] Combinar em um único resultado os dados da cidade e do forecast.

**Referência no PRD:** seções 2.1 (fluxo principal), 3.4 (camada de serviço) e 4.1 (fluxo de dados).

### Critérios de aprovação — Fase 2

- [x] Campo vazio ou composto apenas por espaços não dispara `fetch`.
- [x] A URL de geocoding usa `count=1`, `language=pt` e `format=json`.
- [x] Nenhum resultado, resposta inválida ou erro de rede no geocoding retorna `null`.
- [x] Parâmetros inválidos no forecast retornam `null` sem fazer `fetch`.
- [x] A URL do forecast inclui todos os campos `current` exigidos pelo PRD.
- [x] Forecast sem `current`, incompleto, inválido ou com erro de rede retorna `null`.
- [x] `searchWeather` não solicita o forecast quando o geocoding falhar.
- [x] `searchWeather` retorna `null` quando o forecast falhar ou estiver incompleto.
- [x] Todo o fluxo HTTP é realizado exclusivamente pelo módulo `openMeteo.ts`.

**Referência no PRD:** seções 2.1, 3.3–3.4 e 4.1–4.3.

---

## Fase 3 — Interface, estados e dados exibidos

Esta fase cria a experiência visual do usuário e a apresentação dos dados obtidos pela API.

### Task 7 — Criar a interface de busca e os estados vazios

- [ ] Substituir o template por uma estrutura HTML gerada pela aplicação com área de busca e card principal.
- [ ] Implementar validação de campo vazio com trim antes da busca.
- [ ] Implementar disparo por Enter e clique no botão.
- [ ] Implementar os estados Empty e Loading conforme o PRD.

**Referência no PRD:** seções 2.1–2.3 (fluxo e estados) e 5.5–5.6 (empty/loading).

### Task 8 — Renderizar a sidebar do resultado

- [ ] Renderizar temperatura, cidade/país, data atual, dia/noite e condição do tempo no lado esquerdo do card.
- [ ] Formatar a data em português no timezone da cidade.
- [ ] Exibir sol para dia e lua para noite, junto com o texto correspondente.

**Referência no PRD:** seções 2.4 (sidebar), 2.5 (weather code), 4.4 (formatação de data) e 5.3 (sidebar).

### Task 9 — Renderizar os dados da área principal

- [ ] Renderizar umidade relativa, temperatura aparente, probabilidade de precipitação e vento no lado direito do card.
- [ ] Usar as unidades fornecidas por `current_units` em cada campo.
- [ ] Converter a direção do vento para cardinal e juntar graus, cardinal e velocidade no formato definido.

**Referência no PRD:** seções 2.4 (área principal), 2.6 (direção do vento) e 5.4 (área principal).

### Task 10 — Aplicar o layout visual e responsividade

- [ ] Recriar o visual do aplicativo em `src/style.css` conforme a paleta, superfícies e tipografia do PRD.
- [ ] Posicionar a busca acima do card, centralizada e sem background próprio.
- [ ] Implementar layout lado a lado no desktop e empilhado no mobile.
- [ ] Garantir card centralizado, branco, arredondado e com `max-width: 800px`.

**Referência no PRD:** seções 5.1–5.8 (layout, cores, conteúdo e responsividade).

### Critérios de aprovação — Fase 3

- [ ] Espaços antes e depois do nome são removidos antes da busca.
- [ ] Campo vazio não chama o serviço; Enter e botão iniciam a mesma busca.
- [ ] O primeiro acesso exibe o empty state.
- [ ] Loading é visível e o campo/botão ficam desabilitados ou apresentam feedback durante a busca.
- [ ] Falhas e cidades não encontradas retornam ao mesmo empty state.
- [ ] Temperatura, cidade/país, data, dia/noite e condição são exibidos na sidebar.
- [ ] A data usa `Intl.DateTimeFormat`, locale `pt-BR` e o timezone da cidade.
- [ ] Umidade, sensação térmica, precipitação e vento são exibidos com suas unidades.
- [ ] Vento exibe velocidade, graus e direção cardinal no formato do PRD.
- [ ] Página usa fundo cinza escuro e card branco, arredondado e centralizado.
- [ ] O card possui `max-width: 800px`.
- [ ] Sidebar e área principal ficam lado a lado acima de aproximadamente `768px` e empilhadas em larguras menores ou iguais.

**Referência no PRD:** seções 2.4–2.6, 5.1–5.8 e 4.4.

---

## Fase 4 — Integração final e validação

Esta fase conecta toda a aplicação e confirma que ela atende aos critérios de aceite do PRD.

### Task 11 — Integrar os estados, dados e fluxo completo

- [ ] Conectar o disparo da busca ao `searchWeather` e aos estados Loading, Resultado e Empty.
- [ ] Impedir novas buscas concorrentes enquanto uma requisição estiver em andamento.
- [ ] Garantir que o card volte ao empty state após cidade não encontrada ou falha no clima.

**Referência no PRD:** seções 2.1–2.3 (fluxo e estados), 4.1 (sequência) e 4.3 (erros).

### Task 12 — Revisar e validar o aceite final

- [ ] Remover imports, funções ou arquivos demonstrativos que não sejam usados pela aplicação.
- [ ] Executar `npm run build` e corrigir todos os erros de TypeScript ou Vite.
- [ ] Revisar manualmente desktop e mobile.
- [ ] Comparar o resultado final com todos os itens da seção 6 do PRD.

**Referência no PRD:** seção 6 (critérios de aceite) e seção 7 (fora de escopo).

### Critérios de aprovação — Fase 4

- [ ] Uma busca bem-sucedida percorre geocoding, forecast e renderização sem recarregar a página.
- [ ] Enquanto loading estiver ativo, uma nova busca não inicia em paralelo.
- [ ] Cidade não encontrada e falha no forecast terminam no mesmo empty state visual.
- [ ] Nenhum erro técnico é exibido ao usuário.
- [ ] `npm run build` finaliza sem erros.
- [ ] Todos os campos obrigatórios são exibidos com os formatos corretos.
- [ ] Layout é responsivo e não há regressões visuais demonstrativas do template.
- [ ] Todos os critérios de aceite da seção 6 do PRD estão atendidos.
- [ ] Nenhum item da seção 7 do PRD foi implementado.

**Referência no PRD:** seções 2.1–2.3, 4.1–4.3, 6 e 7.
