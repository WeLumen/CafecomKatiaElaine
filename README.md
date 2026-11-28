# ☕ Café com Kátia Elaine

A página inicial (`index.html`, com `mastermind.css`) apresenta o **Mastermind Podológico**, de 1º de fevereiro de 2027. O formulário de inscrição prepara uma mensagem no WhatsApp da organização com o nome, o telefone e o interesse opcional na caneca. A pessoa envia a mensagem pelo WhatsApp para solicitar a vaga.

A **3ª Mesa Redonda de Podologia** continua disponível em `mesa-redonda-2026.html`, com inscrições encerradas e acesso ao check-in da edição. A descrição abaixo registra essa edição.

Para atualizar o endereço do evento, publique o conteúdo do projeto no mesmo destino, incluindo as páginas HTML, a folha de estilos, `checkin.js` e os arquivos de imagem e PDF.js que elas referenciam.

## 3ª Mesa Redonda de Podologia

Site oficial de apresentação do **Café com Kátia Elaine — 3ª Mesa Redonda de Podologia**, um encontro dedicado a compartilhar conhecimento, experiências e conexões entre profissionais e estudantes da Podologia.

**📅 Data:** 21 de novembro de 2026  
**📍 Local:** Avenida Paulista, São Paulo — SP  
**🎟️ Modalidades divulgadas:** presencial e online

## 🖼️ Prévia do projeto

![Prévia do Café com Kátia Elaine — site para computador e celular](preview-site.png)


## ✨ Sobre o projeto

O site reúne as principais informações do evento em uma página responsiva, com identidade visual em roxo, creme e amarelo oficial (`#FAC504`).

### Funcionalidades

- Apresentação do evento e da organizadora, **Kátia Elaine**.
- Temas e experiências previstas para o encontro.
- Galerias de palestrantes, embaixadores e participações especiais.
- Apresentação da mascote **Liz**.
- Espaço dedicado aos apoiadores.
- Informações sobre local, data e modalidades.
- Opções de ingresso com acesso aos links de pagamento da **Stone**.
- Acesso ao formulário de inscrição no **Google Forms** após a etapa orientativa de pagamento.
- Seção de dúvidas frequentes e canais de contato.

## 🛠️ Tecnologias

- **HTML5** — estrutura da página.
- **CSS3** — estilos e responsividade.
- **JavaScript** — navegação e interação com as etapas de pagamento e cadastro.

O projeto é um site estático e não exige instalação de dependências, servidor próprio ou processo de compilação. As imagens utilizadas na página estão incorporadas ao `index.html`.

## 🚀 Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em seu navegador.

### Publicação no GitHub Pages

1. Envie os arquivos do projeto para a raiz do repositório, mantendo a estrutura de pastas.
2. No GitHub, acesse **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta **/(root)** e salve.
5. Aguarde a publicação. O endereço aparecerá na própria seção **Pages**.

> O `index.html` foi otimizado para ficar abaixo do limite de 25 MB da interface de upload do GitHub.

## Certificados da 3ª Mesa Redonda

Na página `mesa-redonda-2026.html`, o botão **Emitir certificado** leva ao formulário de download. Qualquer pessoa que saiba o nome completo usado na inscrição pode baixar o certificado correspondente.

Publique `mesa-redonda-certificados.js` e `assets/certificados-2026/` junto com a página. O formulário funciona por HTTPS ou em um servidor local no endereço `localhost`. A busca aceita diferenças de acentos, maiúsculas e espaços.

## Check-in na recepção

Abra o site por HTTPS ou em um servidor local no endereço `localhost`. Clique em **Check-in do evento** e selecione o PDF de respostas com a coluna **Nome**. Busque pelo nome e clique em **Confirmar presença**. Para desfazer uma marcação, clique em **Presença confirmada**.

O PDF e as marcações são salvos no navegador do aparelho usado na recepção. Importe o PDF na primeira utilização. Nas próximas visitas, o botão abre a lista automaticamente no mesmo navegador e endereço. Use um único aparelho para manter a contagem da recepção.

Para publicar o painel, inclua `checkin.js` e a pasta `assets/pdfjs/` junto com `index.html`. O PDF de respostas fica com a equipe da recepção.

## 🎟️ Histórico de inscrição e pagamento da 3ª Mesa Redonda

A jornada apresentada no site é:

**Escolher o ingresso → abrir o pagamento na Stone → retornar ao site → acessar o Google Forms → aguardar a conferência da organização.**

Links configurados no projeto:

- **R$ 300,00:** [Pagamento via Stone](https://payment-link-v3.stone.com.br/pl_klwx3eg0ayqVAONSewilZ6pnrLvKdMZY)
- **R$ 90,00:** [Pagamento via Stone](https://payment-link-v3.stone.com.br/pl_lXDm7gK6Oq9aMZwtKTYmyB12Gj8opvVr)
- **Formulário:** [Google Forms](https://docs.google.com/forms/d/e/1FAIpQLSer_aFMVVkdHuXdOPLTNCtsrQBOzSgk7AYGKoPq5US1mJNTKg/viewform?usp=publish-editor)

**Importante:** o site **não verifica automaticamente** se a Stone aprovou o pagamento e **não redireciona automaticamente** após a confirmação da transação. O cadastro é disponibilizado por uma etapa de retorno ao site, e a organização deve conferir os pagamentos e formulários antes de confirmar as vagas. As modalidades correspondentes aos valores de R$ 300,00 e R$ 90,00 precisam ser confirmadas com a organização.

## 📁 Estrutura

```text
📁 cafe-com-katia-elaine/
├── index.html       # Página completa, incluindo estilos, scripts e imagens
├── preview-site.png # Imagem de apresentação exibida no README
└── README.md        # Documentação do projeto
```

## 📲 Contato e redes sociais

- **Instagram do evento:** [@cafecomkatiaelaine](https://www.instagram.com/cafecomkatiaelaine/)
- **WhatsApp:** (11) 98945-0830

## 💜 Desenvolvimento

Desenvolvido por **[We Lúmen](https://welumen.com.br)**.

---

© 2026 Café com Kátia Elaine. **Todos os direitos reservados.**

As marcas, fotografias e materiais visuais do evento pertencem aos seus respectivos titulares. Sua presença no repositório não implica autorização para reutilização por terceiros.
