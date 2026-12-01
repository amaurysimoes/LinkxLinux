# LinkX Linux — Domínio linkxlinux.com na Cloudflare

## 1. Cloudflare: adicionar o domínio

1. Página inicial → **Add a domain** → `linkxlinux.com` → plano **Free**
2. Anote os **2 nameservers** mostrados

## 2. SuperDomínios: trocar os nameservers

1. **Meus Domínios → ••• do linkxlinux.com → Gerenciar Domínio**
2. **Nomes de Servidores** → **Utilizar DNS personalizado (coloque abaixo)**
3. Coloque os 2 nameservers da Cloudflare → **Alterar DNS**

Se der erro: **Abrir Chamado** pedindo a troca para os 2 nameservers da Cloudflare.

## 3. Cloudflare: ligar o domínio ao site

Quando o domínio ficar **Ativo** na Cloudflare:

1. **Workers e Pages → linkx-linux → Configurações → Domínios e rotas → Adicionar → Domínio personalizado**
2. `linkxlinux.com` → Adicionar
3. `www.linkxlinux.com` → Adicionar

## 4. Testar

- https://linkxlinux.com

---
By: Amaury
