# ⛩️ TIKTOK OSINT PRO V2

Painel web original de análise de **informações publicamente disponíveis** de perfis TikTok. Inclui interface responsiva, API Node.js, extração defensiva de dados incorporados na página pública, métricas derivadas de vídeos disponíveis, exportação JSON, relatório compartilhável e deploy do frontend no GitHub Pages.

## Recursos

- Pesquisa por @usuário ou URL pública de perfil.
- Nome, biografia, avatar, selo de verificação e contagens públicas quando presentes.
- Região, idioma, User ID, Short ID, secUid e data de criação somente quando fornecidos pela página.
- Vídeos recentes e estatísticas individuais quando incorporados no HTML público.
- Cálculo de médias e taxa de engajamento sobre os vídeos efetivamente obtidos.
- Dados de privacidade que estejam presentes na página; sem inferir configurações ocultas.
- Exportação JSON e link compartilhável com o snapshot do relatório.
- Layout responsivo escuro/roxo, API com validação, limite de requisições e health check.

## Rodar localmente

Requer Node.js 18+.

```bash
npm install
cp .env.example .env
npm start
```

Windows PowerShell:
```powershell
Copy-Item .env.example .env
npm start
```

Acesse `http://localhost:3000`.

## Publicar no GitHub Pages

1. Crie um repositório chamado `tiktok-osint-pro` e envie todos os arquivos.
2. Em **Settings → Pages**, escolha **GitHub Actions** como origem.
3. O workflow `.github/workflows/pages.yml` publica automaticamente a pasta `public/` ao enviar commits para `main`.
4. Site: `https://SEU-USUARIO.github.io/tiktok-osint-pro/`.

## Publicar a API

GitHub Pages não executa Node.js. Publique a API em Render/Railway/VPS.

Este repositório inclui `render.yaml`:
1. Crie um serviço no Render a partir do repositório (Blueprint).
2. Aguarde o deploy e copie a URL da API.
3. Em `public/config.js`, configure:
```js
window.OSINT_API_BASE = "https://SUA-API.onrender.com";
```
4. Faça commit e push. O Pages atualizará o site.

Em produção, configure `ALLOWED_ORIGINS` com a origem exata do GitHub Pages, por exemplo `https://SEU-USUARIO.github.io` (sem barra final). O padrão `*` facilita o primeiro teste, mas restringir a origem é recomendado.

## API

`POST /api/lookup`
```json
{"username":"@exemplo"}
```
Também aceita uma URL de perfil pública.

`GET /api/health`

## Precisão e limites

O site do TikTok não oferece todos os campos a visitantes anônimos de forma estável. A estrutura HTML muda e o TikTok pode limitar requisições, entregar uma página de verificação ou omitir estatísticas. Nesses casos, a ferramenta retorna erro ou campos não informados. Os indicadores de engajamento são cálculos próprios com os vídeos públicos obtidos na consulta; não são métricas oficiais e não representam necessariamente o histórico inteiro.

A ferramenta não acessa mensagens privadas, senhas, e-mails ocultos, contas privadas, dados de localização pessoal, listas privadas ou conteúdo protegido. Não contorna CAPTCHA, login, bloqueios ou controles de privacidade. Não garante visualização anônima ou ausência de registros na plataforma.

## Git

```bash
git init
git add .
git commit -m "TIKTOK OSINT PRO V2"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/tiktok-osint-pro.git
git push -u origin main
```

## Licença

MIT. Projeto independente, não afiliado ao TikTok ou ByteDance.
