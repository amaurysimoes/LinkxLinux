# LinkX Linux — Publicar na Cloudflare

Publicação automática via GitHub. Cada `git push` na `main` atualiza o site.

---

## 1. Criar conta

https://dash.cloudflare.com/sign-up (plano Free)

---

## 2. Conectar o GitHub

**Workers & Pages → Create → Import a repository → Connect GitHub → amaurysimoes/LinkxLinux**

| Campo | Valor |
|---|---|
| Project name | `linkx-linux` |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |

Clique em **Deploy**. Endereço gerado: `https://linkx-linux.<sua-conta>.workers.dev`

---

## 3. Domínio linkxlinux.com

1. **Add a domain** → `linkxlinux.com` → plano **Free**
2. No registrador (Registro.br: **Domínios → DNS → Alterar servidores DNS**), troque os nameservers pelos dois que a Cloudflare mostrar
3. Aguarde o domínio ficar **Active**
4. **Workers & Pages → linkx-linux → Settings → Domains & Routes → Add → Custom domain** → `linkxlinux.com`
5. Repita para `www.linkxlinux.com`

HTTPS é automático. Não crie os registros A do GitHub Pages.

---

## 4. Atualizar o site

```bash
git add -A
git commit -m "mensagem"
git push
```

Acompanhar ou voltar versão: **Workers & Pages → linkx-linux → Deployments → Rollback**

---

## 5. Contador de visitas (grátis, sem cookies)

**Analytics & Logs → Web Analytics → Add a site** → `linkxlinux.com`

---

## 6. Problemas

| Erro | Solução |
|---|---|
| "requires at least Node.js v22" | Arquivo `.node-version` com `22` no repositório |
| Sem imagem ou vídeo | `vite.config.js` com `base: '/'` |
| Erro 522 / 1016 | Apagar registros A/CNAME antigos em **DNS → Records** |

---
By: Amaury
