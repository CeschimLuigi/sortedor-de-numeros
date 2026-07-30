# 🎲 Sorteador de Números

Aplicação web para **sortear números aleatórios** dentro de um intervalo definido pelo usuário. Você escolhe **quantos** números quer, o **intervalo** (de / até) e se eles **podem ou não se repetir** — clica em *Sortear* e os resultados aparecem em cards animados.

Tudo roda no **navegador** (client-side): o cálculo é feito em JavaScript e o resultado é desenhado direto no DOM, sem recarregar a página.

---

## ✨ Funcionalidades

- Definir a **quantidade** de números a sortear
- Definir o **intervalo** (valor mínimo e máximo)
- Alternar entre **permitir** ou **não permitir** números repetidos (toggle)
- Resultado em **cards animados** (squircle girando + entrada em cascata)
- **Carrossel** horizontal quando há muitos números
- Botão **Sortear Novamente** para refazer o sorteio
- Layout **responsivo** (desktop-first, com adaptação para mobile)
- Animações que respeitam `prefers-reduced-motion` (acessibilidade)

---

## 🛠️ Tecnologias

- **HTML5** — estrutura semântica (formulário acessível, labels, `fieldset`)
- **CSS3** — design tokens (custom properties), CSS Nesting, Grid/Flexbox, `scroll-snap`, `@property` + `conic-gradient` para bordas animadas, `mask` para recolorir ícones SVG
- **JavaScript (vanilla)** — lógica de sorteio e manipulação do DOM
- **Google Fonts** — Sora, Roboto Mono e Roboto Flex

Sem frameworks nem build — é HTML/CSS/JS puro.

---

## 📁 Estrutura do projeto

```
sorteador/
├── index.html            # marcação da página
├── script.js             # lógica do sorteio + manipulação do DOM
├── assets/
│   ├── icons/            # Logo.svg, Frame.svg, Frame-1.svg, Frame-2.svg
│   └── images/           # imagens do projeto
└── styles/
    ├── index.css         # importa todos os CSS na ordem correta
    ├── global.css        # tokens (:root) + reset + tags base
    ├── layout.css        # .container (largura/centralização)
    ├── utils.css         # utilitários (ex.: .hidden)
    ├── container-wrapper.css  # layout das seções (content / form / result)
    ├── header.css
    ├── number-field.css  # campo numérico (3 estados)
    ├── toggle.css        # interruptor liga/desliga
    ├── button.css        # botão base
    ├── button-arrow.css  # variante: seta cutucando
    ├── button-again.css  # variante: ícone girando
    ├── animation-number.css   # card do número (squircle girando)
    └── carousel.css      # carrossel com scroll-snap
```

O `index.css` importa os arquivos nesta ordem: **global → layout/utilitários → componentes → seções**.

---

## 🎨 Design System

Todo o visual é controlado por **tokens** em `:root` (`global.css`) — nenhuma cor ou fonte é escrita "crua" nos componentes.

### Cores

| Grupo | Tokens |
|---|---|
| **Content** | `--content-primary`, `--content-secondary`, `--content-tertiary`, `--content-brand`, `--color-inverse` |
| **Background** | `--background-primary`, `--background-secondary`, `--background-tertiary`, `--background-brand`, `--background-gray` |
| **Accent** | `--accent-pink`, `--accent-blue`, `--accent-green`, `--accent-lime`, `--accent-red` |
| **Gradient** | `--gradient-border`, `--gradient-background`, `--gradient-content` |

### Tipografia

Fontes em **shorthand** (`peso tamanho/altura família`), com line-height sem unidade:

- **Sora** (display / títulos): `--display-lg`, `--display-md`, `--display-sm`, `--display-xs`
- **Roboto Mono** (overline): `--overline`
- **Roboto Flex** (corpo): `--paragraph-lg/md/sm`, `--label-md/sm`

---

## 🧩 Componentes

Seguem o padrão **classe base + modificador** (sem duplicar bloco):

- **`.number-field`** — campo numérico com 3 estados (default / hover / active), borda gradiente e cursor animado.
- **`.toggle`** — interruptor liga/desliga (checkbox estilizado), com knob deslizante.
- **`.button`** — botão base. Variantes:
  - **`.button-arrow`** — seta que "cutuca" para a direita.
  - **`.button-again`** — ícone que gira continuamente.
- **`.animation-number`** — card do resultado: o squircle roxo gira e o número fica estático, com entrada em cascata.
- **`.carousel`** — faixa horizontal com `scroll-snap` para navegar entre os números.

---

## 📱 Responsividade

Abordagem **desktop-first**:

- Base do CSS = desktop (referência: frame de **1366px** do Figma).
- **Container**: conteúdo com `max-width` ~1146px; as margens laterais nascem da centralização (`margin-inline: auto`).
- **Breakpoint principal**: `@media (width < 80em)` (**1280px**) — as colunas empilham e o layout se reorganiza (título → formulário → FAQ).
- **Mobile** (`< 48em` / 768px): respiro lateral maior.

---

## ⚙️ Como funciona (fluxo)

1. O usuário preenche o formulário e clica em **Sortear** (`submit`).
2. O JS previne o reload (`e.preventDefault()`) e lê os valores do formulário.
3. A função de sorteio gera os números:
   - **pode repetir** → array simples;
   - **não repetir** → `Set` (valores únicos), com trava contra intervalos pequenos demais.
4. Os números viram **cards** criados dinamicamente no DOM (a animação de entrada dispara sozinha).
5. O formulário é ocultado e o **resultado** é exibido (troca de classe `.hidden`).
6. **Sortear Novamente** repete o processo.

---

## 🚀 Como rodar

Como é um projeto estático, basta abrir o `index.html` no navegador.

Para melhor experiência (e evitar restrições de `file://`), use um servidor local:

```bash
# na pasta do projeto
python3 -m http.server 8000
```

Depois abra: <http://localhost:8000>

> Também funciona com a extensão **Live Server** do VS Code.
> É necessário conexão com a internet para carregar as fontes do Google Fonts.

---

## 📄 Licença

Projeto de estudo(by rocketseat) — livre para uso e aprendizado.
