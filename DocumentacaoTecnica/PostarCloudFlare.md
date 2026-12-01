# LinkX Linux — Publicar na Cloudflare

Como publicar o site na **Cloudflare** (grátis) e ligar o domínio **linkxlinux.com**.

O site é publicado como um **Worker com arquivos estáticos** (*Workers Static Assets*). É o modelo que a Cloudflare recomenda hoje para sites novos, no lugar do antigo Cloudflare Pages. O plano gratuito atende bem este site.

---

## 1. O que já está pronto no projeto

| Arquivo | Para que serve |
|---|---|
| `wrangler.jsonc` | Configuração da Cloudflare: nome do Worker (`linkx-linux`) e pasta publicada (`dist`) |
| `.node-version` | Faz a Cloudflare usar o Node 22 no build |
| `package.json` | Tem o `wrangler` (ferramenta da Cloudflare) como dependência de desenvolvimento |
| `vite.config.js` | `base: '/'`, porque na Cloudflare o site fica na raiz do domínio |
| `.github/workflows/deploy.yml` | Continua publicando no GitHub Pages, usando `--base=/LnkLinux/` |

O mesmo código funciona nos dois lugares:

- **Cloudflare:** https://linkxlinux.com (ou `https://linkx-linux.<sua-conta>.workers.dev`)
- **GitHub Pages:** https://amaurysimoes.github.io/LnkLinux/

---

## 2. Criar a conta

1. Acesse https://dash.cloudflare.com/sign-up e crie a conta gratuita.
2. Confirme o e-mail.

---

## 3. Publicar pelo GitHub (recomendado)

Com esta opção, **cada `git push` na `main` publica o site sozinho**, e o build roda nos servidores da Cloudflare. Não precisa instalar nada no computador.

1. No painel da Cloudflare: **Workers & Pages → Create → Import a repository**.
2. Clique em **Connect GitHub** e autorize a Cloudflare a acessar o repositório **amaurysimoes/LnkLinux**. Dá para liberar só esse repositório.
3. Selecione o repositório **LnkLinux** e preencha:

| Campo | Valor |
|---|---|
| Project name | `linkx-linux` (igual ao `name` do `wrangler.jsonc`) |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` (deixe vazio ou com barra) |

4. Clique em **Deploy**. Leva de 1 a 2 minutos.
5. Ao terminar, a Cloudflare mostra o endereço `https://linkx-linux.<sua-conta>.workers.dev`. Abra para testar.

> Se o build falhar por versão do Node, confira se o arquivo `.node-version` (com `22`) está no repositório.

---

## 4. Ligar o domínio linkxlinux.com

### 4.1 Colocar o domínio na Cloudflare

1. No painel: **Add a domain** (ou *Add site*), digite `linkxlinux.com` e escolha o plano **Free**.
2. A Cloudflare mostra **dois nameservers** (exemplo: `ana.ns.cloudflare.com` e `bob.ns.cloudflare.com`).
3. No site onde você comprou o domínio (Registro.br, GoDaddy, Hostinger etc.), troque os **nameservers** do domínio pelos dois da Cloudflare.
4. Aguarde a ativação. Costuma levar de minutos a algumas horas, e a Cloudflare avisa por e-mail.

> No Registro.br: **Domínios → linkxlinux.com → DNS → Alterar servidores DNS**.

### 4.2 Apontar o domínio para o site

1. No painel: **Workers & Pages → linkx-linux → Settings → Domains & Routes → Add → Custom domain**.
2. Digite `linkxlinux.com` e confirme.
3. Repita com `www.linkxlinux.com`.

A Cloudflare cria o DNS e o certificado **HTTPS** sozinha. Não precisa criar registros manualmente.

> **Atenção:** se você usar a Cloudflare, **não** crie os registros A do GitHub Pages descritos em `Divulgacaoprojeto.md`. O domínio deve apontar para um lugar só. O GitHub Pages continua funcionando no endereço `amaurysimoes.github.io/LnkLinux/`.

---

## 5. Atualizar o site depois

Igual ao GitHub:

```bash
git add -A
git commit -m "descreva a mudança"
git push
```

A Cloudflare detecta o push e publica a nova versão. Acompanhe em **Workers & Pages → linkx-linux → Deployments**.

**Voltar para uma versão anterior:** em **Deployments**, escolha uma versão antiga e clique em **Rollback**.

---

## 6. Publicar pelo computador (opcional)

Só se quiser publicar sem passar pelo GitHub.

**Requisito:** Node.js **22.12 ou superior** (`node -v`). Para atualizar no Debian:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

**Publicar:**

```bash
cd ~/Dev_AHS/Linkx_Linux-site
npm install
npx wrangler login        # abre o navegador para entrar na conta
npm run build
npx wrangler deploy
```

**Testar localmente como na Cloudflare:**

```bash
npm run build
npx wrangler dev          # abre em http://localhost:8787
```

---

## 7. Contador de visitas grátis (Cloudflare Web Analytics)

Com o site na Cloudflare, dá para ver as visitas por dia **sem cookies** e sem identificar ninguém (de acordo com a LGPD):

1. No painel: **Workers & Pages → linkx-linux → Metrics**, para ver as requisições.
2. Para estatísticas de visitantes: **Analytics & Logs → Web Analytics → Add a site**, informe `linkxlinux.com` e ative.

---

## 8. Problemas comuns

| Problema | Solução |
|---|---|
| Build falha com "requires at least Node.js v22" | Confira o arquivo `.node-version` com `22` |
| Página abre sem imagem ou vídeo | Confira se o `vite.config.js` tem `base: '/'` |
| Domínio mostra "DNS not configured" | Aguarde a troca de nameservers. Confira em **Overview** se o domínio está **Active** |
| Erro 522 ou 1016 no domínio | Remova registros A ou CNAME antigos (do GitHub Pages) em **DNS → Records** e refaça o passo 4.2 |
| Site antigo continua aparecendo | Recarregue com **Ctrl+Shift+R** |

---
By: Amaury
