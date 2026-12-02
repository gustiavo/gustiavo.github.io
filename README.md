# Currículo Web Interativo - Gustavo da Conceição Sobrinho

Um currículo web moderno, responsivo e interativo, pronto para hospedagem gratuita no GitHub Pages.

## 🚀 Funcionalidades

- **Tema Dark/Light** — Alternância com persistência no `localStorage` e detecção de preferência do sistema
- **Filtro de Conhecimentos** — Abas interativas: *Todos*, *Suporte & Hardware*, *Redes & Sistemas*, *Desenvolvimento Front-End*
- **Copiar Contato** — Clique no e-mail ou telefone para copiar com feedback visual (toast)
- **Cards de Projetos** — Com badges de tecnologias e links diretos para o GitHub
- **Salvar como PDF** — Botão que aciona `window.print()` com folha de estilo `@media print` otimizada para A4
- **Totalmente Responsivo** — Mobile-first, funciona em qualquer dispositivo
- **Acessível** — HTML semântico, ARIA labels, skip link, foco visível, suporte a redução de movimento

## 📁 Estrutura

```
curriculo-gustavo/
├── index.html    # Estrutura HTML5 semântica
├── style.css     # Estilos CSS3 moderno (Custom Properties, Grid, Flexbox)
├── script.js     # Vanilla JS (ES6+, módulos IIFE, sem dependências)
└── README.md     # Este arquivo
```

## 🛠 Tecnologias

- **HTML5** semântico
- **CSS3** com Custom Properties (Design Tokens), CSS Grid, Flexbox
- **Vanilla JavaScript** (ES6+)
- **Google Fonts**: Inter + JetBrains Mono
- **Lucide Icons** via CDN
- **Zero frameworks** — leve e performático

## 🌐 Deploy no GitHub Pages

1. Crie um repositório no GitHub (ex: `curriculo-gustavo`)
2. Faça upload dos 3 arquivos (`index.html`, `style.css`, `script.js`)
3. Vá em **Settings > Pages**
4. Em **Source**, selecione **Deploy from a branch**
5. Branch: `main` / `root`
6. Clique em **Save**
7. Seu currículo estará disponível em `https://seu-usuario.github.io/curriculo-gustavo/`

## 🎨 Personalização

### Cores (Design Tokens)

Edite as variáveis CSS em `style.css` na seção `:root`:

```css
:root {
  --color-primary: #0891b2;    /* Ciano principal */
  --color-accent: #059669;     /* Esmeralda */
  --color-bg: #ffffff;         /* Fundo claro */
  --color-text-primary: #0f172a; /* Texto principal */
  /* ... mais variáveis */
}
```

### Dados do Currículo

Edite diretamente o `index.html` nas seções correspondentes:
- Cabeçalho e contatos
- Objetivo
- Experiência
- Formação
- Conhecimentos técnicos
- Projetos
- Habilidades comportamentais

## ♿ Acessibilidade

- Skip link para navegação por teclado
- ARIA labels e roles apropriados
- Contraste WCAG AA em ambos os temas
- Suporte a `prefers-reduced-motion`
- Foco visível em todos os elementos interativos
- HTML semântico (header, main, section, article, footer, nav)

## 📱 Responsividade

Breakpoints:
- **Mobile**: < 640px (single column)
- **Tablet**: 640px - 1023px (2 columns)
- **Desktop**: ≥ 1024px (3 columns, layout expandido)

## 🖨 Impressão/PDF

O botão "Salvar como PDF" abre o diálogo de impressão nativo. A folha de estilo `@media print` garante:
- Layout em uma página A4
- Cores otimizadas para impressão (preto/branco)
- Elementos desnecessários ocultos (botões, theme toggle, etc.)
- Quebras de página inteligentes

## 📄 Licença

MIT — Sinta-se à vontade para usar, modificar e compartilhar.

---

Desenvolvido com 💙 por **Gustavo da Conceição Sobrinho**