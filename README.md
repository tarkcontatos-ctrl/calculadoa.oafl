# PetLove - Site Portfólio de Pet Shop

Este é um site moderno e responsivo desenvolvido para um Pet Shop, focado em conversão e experiência do usuário (UX).

## 🚀 Como Executar

Não é necessário instalar nada! Como o ambiente não possui Node.js, o projeto foi construído utilizando tecnologias web padrão (HTML5, CSS3, JavaScript ES6+) de alta performance.

1. Navegue até a pasta do projeto.
2. Dê um clique duplo no arquivo `index.html`.
3. O site abrirá no seu navegador padrão.

## ✨ Funcionalidades

- **Design Premium:** Interface limpa, cores pastel e animações suaves.
- **Responsivo:** Funciona perfeitamente em celulares, tablets e desktops (Mobile First).
- **SPA (Single Page Application):** Navegação entre seções sem recarregar a página.
- **Chat Widget (Webhook):** Integração com n8n para atendimento automatizado.
- **Agendamento:** Links diretos para WhatsApp.
- **Conteúdo Dinâmico:** Serviços, Galeria e Depoimentos são carregados via JavaScript (simulando API), facilitando futura integração com banco de dados.

## 🔧 Configuração

Para alterar as configurações principais, edite o início do arquivo `script.js`:

```javascript
const CONFIG = {
    webhookUrl: 'SEU_WEBHOOK_URL_AQUI', // URL do n8n
    whatsappNumber: '5511999999999',    // Número do WhatsApp
    sessionStorageKey: 'petshop_session_id' // Chave para salvar sessão
};
```

## 📂 Estrutura de Arquivos

- `index.html`: Estrutura e conteúdo da página.
- `styles.css`: Estilização visual (cores, layout, responsividade).
- `script.js`: Lógica de negócio (chat, navegação, dados).

Desenvolvido com ❤️ como parte do projeto de demonstração.
