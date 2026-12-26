# Clima

Aplicação web para consultar as condições meteorológicas atuais de uma cidade. A interface exibe temperatura, umidade, sensação térmica, probabilidade de precipitação e informações sobre o vento.

## Funcionalidades

- Busca de cidades pelo nome.
- Exibição do clima atual, com data local, condição meteorológica e indicação de dia ou noite.
- Interface responsiva com alternância entre tema claro e escuro.
- Consulta sem chave de API, usando os serviços públicos da [Open-Meteo](https://open-meteo.com/).

## Tecnologias

- TypeScript
- Vite
- HTML e CSS
- Open-Meteo Geocoding API e Forecast API

## Executar localmente

Requisitos: Node.js 22 ou superior e npm.

```bash
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir no navegador.

## Build de produção

```bash
npm run build
npm run preview
```

O build gera os arquivos estáticos na pasta `dist/`. O projeto está configurado com a base `/Clima/` para publicação no GitHub Pages.

## Publicação no GitHub Pages

O workflow [deploy.yml](.github/workflows/deploy.yml) compila e publica o site automaticamente após cada push para a branch `main`. Também pode ser iniciado manualmente pela aba **Actions** do GitHub.

Em **Settings → Pages**, selecione **GitHub Actions** como origem de publicação. Para este repositório, o endereço esperado é:

<https://jjnetoo.github.io/Clima/>

## Estrutura do projeto

```text
.
├── .github/workflows/deploy.yml  # Build e publicação no GitHub Pages
├── public/                       # Arquivos estáticos
├── src/
│   ├── assets/
│   ├── services/openMeteo.ts     # Consultas às APIs Open-Meteo
│   ├── types/                    # Tipos TypeScript
│   ├── utils/                    # Formatação de clima e vento
│   ├── main.ts                   # Interface e fluxo da aplicação
│   └── style.css                 # Estilos
├── index.html
└── vite.config.ts
```


## Visuais da landing page

# Interface
<img width="1918" height="991" alt="image" src="https://github.com/user-attachments/assets/bef75d2f-e5b4-4bf4-ad03-74b01852c68a" />

 # Escuro

<img width="1918" height="992" alt="image" src="https://github.com/user-attachments/assets/059d9ba6-6a42-46bc-ac42-53923226fb4b" />

 # Claro

<img width="1919" height="994" alt="image" src="https://github.com/user-attachments/assets/1ea84a76-d948-4aed-8a5c-d21a21f88ed4" />



