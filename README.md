# Meu Cartão

Bem-vindo(a)! Este é o meu cartão de visitas digital: uma página única, interativa e responsiva, feita com HTML, CSS e JavaScript puros (sem frameworks e sem etapa de build).

🔗 **Acesse:** https://jhenniferknc.github.io/meu-cartao-digital/

## 🎨 Funcionalidades

- **Cartão 3D**: o cartão inclina e ganha brilho acompanhando o mouse
- **Frente e verso**: um botão gira o cartão e mostra curiosidades para quebrar o gelo
- **Tema claro e escuro**: segue a preferência do sistema e lembra a escolha
- **Texto digitando**: frases que se alternam no cartão
- **Salvar contato**: baixa um vCard (`.vcf`) para salvar na agenda do celular
- **QR code e compartilhar**: mostra um QR do cartão e usa o compartilhamento nativo no celular
- **Destaques com filtro**: projetos e experiências por categoria
- **Repositórios do GitHub**: carregados automaticamente pela API pública
- **Violão tocável**: escolha um acorde e toque as cordas clicando ou passando o mouse/dedo por elas (síntese Karplus-Strong com Web Audio)
- **Acessibilidade**: contraste adequado, navegação por teclado, link "pular para o conteúdo" e respeito a quem prefere menos animação
- **Prévia de link**: metadados Open Graph para aparecer bonito no WhatsApp e no LinkedIn

## 📌 Tecnologias

**HTML:** estrutura semântica e metadados

**CSS:** variáveis para os temas, glassmorphism, grid/flexbox e animações

**JavaScript:** interatividade, IntersectionObserver, Web Audio API e GitHub API

## ✏️ Como personalizar

Os dados de contato ficam no objeto `CONFIG`, no topo do `script.js`. Preencha o campo `email` para ativar o botão "Copiar e-mail" e incluir o e-mail no contato salvo.

## 🚀 Rodando localmente

Basta abrir o `index.html` no navegador ou, para testar tudo (inclusive a busca no GitHub), servir a pasta:

```bash
python3 -m http.server 8000
```

---

🖤 **Obrigada por visitar este repositório!**
