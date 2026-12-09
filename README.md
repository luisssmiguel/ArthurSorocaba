# Site Oficial — Associação Beneficente Casa Arthur Sorocaba

Site institucional moderno, responsivo, acessível e **100% gratuito** (zero mensalidades, zero servidor pago, zero banco de dados pago), inspirado na estrutura editorial de instituições beneficentes de referência em Sorocaba (`mariaclaro.org.br`).

---

## O que está incluso (100% Gratuito)

- **Tecnologia pura (`HTML5 + CSS3 + JavaScript`):** abre instantaneamente em qualquer celular ou computador, sem precisar pagar plataforma de site (Wix, WordPress pago, etc.).
- **Configuração centralizada em 1 único arquivo (`config.js`):** atualize facilmente chave PIX oficial, dados bancários, e-mail institucional ou links de PDFs de transparência (Google Drive).
- **Formulários 100% gratuitos via WhatsApp oficial `(15) 99100-0270`:** sem custo de servidor ou limite mensal de envios.
- **Segurança contra golpes:** exibe o CNPJ verificado (`62.630.051/0001-54`), alerta contra golpes de PIX e explica claramente a separação entre a **Casa Arthur Sorocaba** e a campanha individual do tratamento do Arthur (`arthursorocaba.com.br`).
- **Mapa interativo gratuito** integrado para a sede (`Rua Lima, 88 — Jardim América, Sorocaba - SP`).

---

## Como atualizar Chave PIX, Dados Bancários e Documentos

1. Abra o arquivo `config.js` em qualquer editor de texto (Bloco de Notas, VS Code, etc.).
2. Para ativar o botão **"Copiar chave PIX"** automaticamente no modal de doação, preencha o campo `chavePix` dentro de `doacao`:
   ```js
   chavePix: "62.630.051/0001-54", // Confirme com a diretoria antes de preencher!
   ```
   *(Enquanto `chavePix` estiver vazio `""`, o site direciona com segurança para confirmação da chave oficial no WhatsApp `(15) 99100-0270`.)*
3. Para colocar PDFs de prestação de contas na seção **Transparência**, suba os PDFs no **Google Drive** (gratuito) em modo *"Qualquer pessoa com o link pode visualizar"* e cole o link no campo `url` em `config.js`.
4. Para trocar fotos pelas fotos reais da sede e da equipe da Casa Arthur, basta substituir os arquivos dentro da pasta `assets/` mantendo os mesmos nomes (`hero-acolhimento.jpg`, `historia-casa.jpg`, etc.).

---

## Como colocar o site no ar 100% DE GRAÇA (sem pagar hospedagem)

Você tem **3 opções totalmente gratuitas e confiáveis** (com certificado HTTPS / cadeado de segurança incluído):

### Opção 1: Netlify Drop (A mais rápida — 1 minuto, sem programar)
1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop) e crie uma conta gratuita.
2. Arraste a pasta inteira `ArthurSorocaba` para dentro da página.
3. Pronto! O site já ganha um endereço gratuito (ex: `casaarthursorocaba.netlify.app`) com HTTPS.

### Opção 2: Cloudflare Pages (Tráfego ilimitado gratuito)
1. Crie uma conta gratuita em [dash.cloudflare.com](https://dash.cloudflare.com/).
2. Vá em **Workers & Pages → Create → Pages → Direct Upload**.
3. Envie a pasta `ArthurSorocaba` e publique gratuitamente em `casaarthursorocaba.pages.dev`.

### Opção 3: GitHub Pages (Gratuito e fácil de atualizar)
1. Crie uma conta gratuita no [GitHub](https://github.com/) e crie um repositório público chamado `casaarthursorocaba`.
2. Envie todos os arquivos desta pasta (`index.html`, `styles.css`, `script.js`, `config.js` e a pasta `assets/`).
3. Vá em **Settings → Pages → Deploy from a branch → main / root** e salve.
4. Em cerca de 1 minuto o site ficará disponível gratuitamente em `https://<seu-usuario>.github.io/casaarthursorocaba/`.

> **Dica de domínio:** O site funciona 100% gratuito com os endereços acima (`.pages.dev`, `.netlify.app` ou `.github.io`). Caso a instituição deseje no futuro um domínio próprio `.org.br` (registro anual pago à parte no Registro.br), qualquer uma das 3 hospedagens gratuitas acima permite conectar o domínio sem custo adicional de hospedagem.
