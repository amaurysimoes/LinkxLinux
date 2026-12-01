# LinkX Linux — Domínio linkxlinux.com na Cloudflare

Domínio comprado na **SuperDomínios**, site publicado na **Cloudflare** (Worker `linkx-linux`).

Resultado final:

- https://linkxlinux.com
- https://www.linkxlinux.com

---

## Etapa 1 — Cloudflare: publicar o site (Worker)

1. **Computação → Workers e Pages → Criar aplicativo**
2. **Importar um repositório** → **amaurysimoes/LinkxLinux**
   - Se o repositório não aparecer: **github.com/settings/installations → Cloudflare Workers and Pages → Configure → Repository access** → adicionar **LinkxLinux** → **Save**
3. Preencher:

| Campo | Valor |
|---|---|
| Nome do projeto | `linkx-linux` |
| Comando da build | `npm run build` |
| Comando de implantação | `npx wrangler deploy` |
| Comando de preview | `npx wrangler preview` |
| Habilitar builds de preview | desligado |
| Proteger com Cloudflare Access | desligado |

4. **Implantar**
5. Site no ar em: https://linkx-linux.amaury-hs.workers.dev

---

## Etapa 2 — Cloudflare: adicionar o domínio

1. Menu **Domínios → Adicionar domínio** → `linkxlinux.com`
2. Tela **Configure políticas de busca de IA**:

| Opção | Escolha |
|---|---|
| Monetizo páginas que exibem anúncios | desligado |
| Pesquisa | **permitir** (para aparecer no Google) |
| Treinamento | como está |
| Agentes | como está |
| Enable Bot Preference Sync | desligado |

3. **Continuar**
4. Plano: **Gratuito (US$ 0)** → **Continuar**
5. Tela **Revise seus registros de DNS**: **excluir todos** os registros encontrados (4 A + 1 CNAME) → deve ficar **0 resultados** → **Continuar**
6. Anotar os 2 nameservers:
   - `felicity.ns.cloudflare.com`
   - `ligia.ns.cloudflare.com`

---

## Etapa 3 — SuperDomínios: trocar os nameservers

1. **painel.superdominios.org → Domínios → Meus Domínios**
2. Na linha **linkxlinux.com**, clicar em **•••** → **Gerenciar Domínio**
3. Menu esquerdo: **Nomes de Servidores**
   - Não é o **Gerenciar DNS** (a tabela deixa de valer com nameservers da Cloudflare)
4. Marcar **Utilizar DNS personalizado (coloque abaixo)**
5. Apagar `ns1.sdparking.com.br` e `ns2.sdparking.com.br` e preencher:

| Campo | Valor |
|---|---|
| Endereço DNS 1 | `felicity.ns.cloudflare.com` |
| Endereço DNS 2 | `ligia.ns.cloudflare.com` |
| Endereço DNS 3, 4, 5 | vazio |

6. **Alterar DNS** → mensagem **"Seu domínio foi alterado com sucesso!"**

---

## Etapa 4 — Cloudflare: aguardar ativação

- Tela **Visão geral** de linkxlinux.com mostra **"Aguardando que seu registrador propague..."**
- Leva de minutos a 24 h
- Pronto quando aparecer **"Seu domínio agora está protegido pela Cloudflare"**

---

## Etapa 5 — Cloudflare: ligar o domínio ao site

1. **Workers e Pages → linkx-linux**
2. Aba **Domínios** (no topo)
3. **Adicionar domínio** (botão azul) — não usar **Adicionar rota**
4. Clicar em **linkxlinux.com >** — não usar **Comprar domínio**
5. **Subdomínio:** vazio · **Habilitar para:** Produção → **Adicionar domínio**
6. Repetir: **Adicionar domínio → linkxlinux.com >** → **Subdomínio:** `www` → **Adicionar domínio**
7. A tabela deve mostrar `linkxlinux.com` e `www.linkxlinux.com` como **Produção**

---

## Etapa 6 — Testar

- https://linkxlinux.com
- https://www.linkxlinux.com

Se abrir a página antiga da SuperDomínios: cache de DNS. Testar no celular com dados móveis ou aguardar algumas horas.

---

## Problemas

| Problema | Solução |
|---|---|
| "Um problema foi encontrado ao atualizar os nameservers" | Adicionar o domínio na Cloudflare antes (Etapa 2) e conferir os nameservers digitados. Persistindo: **Abrir Chamado** na SuperDomínios |
| Repositório não aparece na Cloudflare | Liberar em **github.com/settings/installations** |
| Build falha | Nome do projeto tem que ser `linkx-linux` (igual ao `wrangler.jsonc`) |
| Registros NS na tabela da SuperDomínios não apagam | Normal, não precisa apagar |

---
By: Amaury
