# LinkX Linux — Upload e Download no GitHub

Repositório: **https://github.com/amaurysimoes/LinkxLinux**

---

## Primeira vez (projeto ainda sem Git)

```bash
cd ~/Dev_AHS/Linkx_Linux-site
git init
git config user.name "Amaury"
git config user.email "amaurysimoes@users.noreply.github.com"
git add -A
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/amaurysimoes/LinkxLinux.git
git push -u origin main
```

> Já foi feito neste projeto. Use apenas se for recomeçar do zero.

---

## Upload (enviar alterações)

```bash
cd ~/Dev_AHS/Linkx_Linux-site
git status                      # ver o que mudou
git add -A                      # preparar tudo
git commit -m "descreva a mudança"
git push                        # enviar para o GitHub
```

---

## Download (baixar o projeto em outra máquina)

```bash
git clone https://github.com/amaurysimoes/LinkxLinux.git
cd LinkxLinux
npm install                     # instala as dependências
npm run dev                     # roda o site
```

---

## Atualizar (puxar mudanças do GitHub)

```bash
cd ~/Dev_AHS/Linkx_Linux-site
git pull
npm install                     # só se package.json mudou
```

---

## Publicar o site

A Cloudflare publica sozinha a cada `git push` na `main`. Ver [PostarCloudFlare.md](PostarCloudFlare.md).

---

## Dicas

- `node_modules/` e `dist/` **não** vão para o GitHub (estão no `.gitignore`). Sempre rode `npm install` depois de clonar.
- Na senha do `git push`, o GitHub pede um **token** (Settings → Developer settings → Personal access tokens), não a senha da conta.
- Ver histórico: `git log --oneline`
- Desfazer alterações não salvas em um arquivo: `git restore caminho/arquivo`

---
By: Amaury
