# LinkX Linux — Domínio linkxlinux.com (SuperDomínios)

Escolha **um** caminho:

- **Opção A:** tabela DNS na SuperDomínios → site no GitHub Pages
- **Opção B:** nameservers da Cloudflare → site na Cloudflare

---

# Opção A — Tabela DNS na SuperDomínios (GitHub Pages)

## A1. SuperDomínios: configurar a tabela DNS

1. Entre na **Área do Cliente** da SuperDomínios
2. **Meus Domínios → ••• do linkxlinux.com → Gerenciar Domínio**
3. Menu esquerdo **Nomes de Servidores** → marcar **Utilizar DNS padrão da SuperDomínios** → **Alterar DNS**
4. Menu esquerdo **Gerenciar DNS**
5. Apague registros A e CNAME antigos de `@` e `www`
6. Adicione:

| Tipo | Nome | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | amaurysimoes.github.io |

7. **Salvar**

## A2. GitHub: ligar o domínio

1. **github.com/amaurysimoes/LinkxLinux → Settings → Pages → Custom domain** → `linkxlinux.com` → **Save**
2. Quando a verificação ficar verde, marque **Enforce HTTPS**

## A3. Código

- `.github/workflows/deploy.yml`: build sem `--base=/LinkxLinux/`
- Criar `public/CNAME` com: `linkxlinux.com`

## A4. Testar

- https://linkxlinux.com (pode levar até 24 h)

---

# Opção B — Cloudflare

## B1. Cloudflare: adicionar o domínio

1. Página inicial → **Add a domain** → `linkxlinux.com`
2. Plano **Free**
3. Pode pular a importação de registros DNS
4. Anote os **2 nameservers** mostrados (ex.: `xxx.ns.cloudflare.com` e `yyy.ns.cloudflare.com`)

---

## B2. SuperDomínios: trocar os nameservers

1. Entre na **Área do Cliente** da SuperDomínios
2. **Meus Domínios → ••• do linkxlinux.com → Gerenciar Domínio**
3. Menu esquerdo **DNSSEC Management**: se estiver ativo, desative
4. Menu esquerdo **Nomes de Servidores** → marcar **Utilizar DNS personalizado (coloque abaixo)**
5. Coloque os 2 nameservers da Cloudflare → **Alterar DNS**

---

## B3. Aguardar ativação

- Leva de minutos a 24 h
- A Cloudflare envia e-mail quando o domínio ficar **Ativo**
- Para conferir: no painel da Cloudflare, o domínio aparece como **Ativo**

---

## B4. Cloudflare: ligar o domínio ao site

1. **Computação → Workers e Pages → linkx-linux → Configurações → Domínios e rotas → Adicionar → Domínio personalizado**
2. `linkxlinux.com` → Adicionar
3. Repita com `www.linkxlinux.com`

HTTPS é automático.

---

## B5. Testar

- https://linkxlinux.com
- https://www.linkxlinux.com

---

## Problemas

| Erro | Solução |
|---|---|
| "Um problema foi encontrado ao atualizar os nameservers" | Conferir **Bloqueio do registrador**, se o domínio já foi adicionado na Cloudflare e os nameservers digitados. Persistindo: **Abrir Chamado** |
| Domínio não ativa após 24 h | Conferir se os nameservers foram salvos na SuperDomínios |
| Erro 522 / 1016 | Apagar registros A/CNAME antigos em **DNS → Registros** e refazer o passo B4 |
| "Domínio já em uso" no passo B4 | Apagar o registro DNS de mesmo nome em **DNS → Registros** |

---
By: Amaury
