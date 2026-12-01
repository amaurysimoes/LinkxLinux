# LinkX Linux — Divulgação do projeto

Guia de como divulgar o site **linkxlinux.com** e a distribuição LinkX Linux, com foco em ações **gratuitas**.

- Site atual: https://amaurysimoes.github.io/LinkxLinux/
- Domínio próprio: **linkxlinux.com** (em configuração)
- Repositório: https://github.com/amaurysimoes/LinkxLinux

---

## 0. Antes de divulgar (checklist)

Distro nova só ganha atenção se a pessoa conseguir **baixar e testar**. Antes de divulgar em qualquer lugar:

- [ ] Domínio `linkxlinux.com` apontando para o site, com HTTPS ativo
- [ ] ISO publicada e botão de download funcionando (GitHub Releases, grátis)
- [ ] Arquivo de checksum `SHA256SUMS` junto da ISO
- [ ] Página ou seção com **requisitos mínimos** (RAM, disco, CPU)
- [ ] Guia curto de **instalação** (texto ou vídeo)
- [ ] Capturas de tela do sistema rodando
- [ ] E-mail ou canal de contato (GitHub Issues já serve)

---

## 1. Ligar o domínio linkxlinux.com (grátis no GitHub Pages)

> **Usando a Cloudflare?** Siga [PostarCloudFlare.md](PostarCloudFlare.md) e ignore esta seção. O domínio deve apontar para um lugar só.

**No painel do registrador do domínio, crie os registros DNS:**

| Tipo | Nome | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | amaurysimoes.github.io |

**No GitHub:**

1. **Settings → Pages → Custom domain**: digite `linkxlinux.com` e salve.
2. Quando a verificação de DNS ficar verde (pode levar algumas horas), marque **Enforce HTTPS**.
3. Recomendado: **Settings da conta → Pages → Add a domain** para verificar o domínio. Isso impede que outra pessoa use o domínio no GitHub.

**No código (fazer junto com o DNS):**

- Em `vite.config.js`, trocar `base: '/LinkxLinux/'` por `base: '/'`
- Criar o arquivo `public/CNAME` contendo apenas: `linkxlinux.com`

> Se trocar o `base` antes do DNS estar pronto, o endereço `amaurysimoes.github.io/LinkxLinux/` para de funcionar.

---

## 2. Aparecer no Google e no Bing (grátis)

| Ferramenta | Link | O que fazer |
|---|---|---|
| Google Search Console | https://search.google.com/search-console | Adicionar o domínio, verificar via DNS (registro TXT) e enviar o `sitemap.xml` |
| Bing Webmaster Tools | https://www.bing.com/webmasters | Dá para importar direto do Google Search Console. Também cobre DuckDuckGo e Yahoo |

**Ajustes no site que ajudam (SEO):**

- `sitemap.xml` e `robots.txt` em `public/`
- Tags **Open Graph** (`og:title`, `og:description`, `og:image`) no `index.html`, para o link aparecer com imagem e descrição no WhatsApp, LinkedIn, Facebook, X e Telegram
- Imagem de prévia de 1200×630 px com o pinguim e o nome LinkX Linux
- Título e descrição com palavras que as pessoas buscam: "distribuição Linux", "baseada em Debian", "integração hardware e software"

---

## 3. Vitrines de distribuições Linux (grátis)

| Onde | Link | Observação |
|---|---|---|
| **DistroWatch** | https://distrowatch.com/dwres.php?resource=submit | Principal vitrine de distros do mundo. Distros novas entram na **fila de espera** (pode levar meses). Precisa ter ISO pública, site e versão estável. |
| **OSDN / SourceForge** | https://sourceforge.net | Além de hospedar a ISO de graça, o projeto ganha uma página pública e aparece nas buscas internas. |
| **AlternativeTo** | https://alternativeto.net | Cadastrar o LinkX como alternativa a outras distros e sistemas operacionais. |
| **Linux.org (fórum)** | https://www.linux.org | Seção de distribuições e anúncios. |

---

## 4. Comunidades brasileiras (grátis)

| Onde | Link | Dica |
|---|---|---|
| **Viva o Linux** | https://www.vivaolinux.com.br | Publicar um **artigo** ou **dica** apresentando a distro. É bem indexado no Google. |
| **Diolinux** | https://diolinux.com.br | Participar da comunidade e do fórum. Dá para sugerir a distro para análise. |
| **Grupos de Telegram** | Buscar "Linux Brasil", "Debian Brasil" | Apresentar com print e link, sem spam. |
| **Debian Brasil** | https://debianbrasil.org.br | Comunidade oficial. Bom lugar já que o LinkX é baseado no Debian 13. |
| **Discord** | Servidores de Linux em português | Canais de divulgação ou de projetos. |

---

## 5. Reddit (grátis)

| Subreddit | Observação |
|---|---|
| r/DistroHopping | Público que adora testar distros novas. Melhor lugar para começar. |
| r/linux | Grande, mas rígido com autopromoção. Leia as regras antes. |
| r/debian | Falar da base Debian e do que o LinkX traz de diferente. |
| r/linuxbrasil | Comunidade brasileira. |
| r/selfhosted e r/homelab | Se o foco em integração com hardware tiver uso em servidores ou automação. |

**Dica:** poste como "fiz uma distro baseada em Debian focada em X, quero feedback". Pedir opinião funciona muito melhor do que anunciar.

---

## 6. Redes sociais (grátis)

| Rede | Como usar |
|---|---|
| **YouTube** | Vídeo mostrando o download, a instalação e o sistema funcionando. É o conteúdo que mais gera confiança para uma distro nova. Shorts curtos também funcionam. |
| **LinkedIn** | Post contando a história do projeto e o foco em integração de hardware e software. Liga bem com o perfil profissional. |
| **Instagram e TikTok** | Vídeos curtos: boot, área de trabalho, antes e depois, "instalei em um PC antigo". |
| **Mastodon** | Instância https://fosstodon.org, com público forte de software livre. Use hashtags como #Linux, #Debian e #FOSS. |
| **X (Twitter)** | Marcar perfis de notícias Linux e usar #Linux e #OpenSource. |
| **Bluesky** | Comunidade de tecnologia crescendo. Mesmas hashtags. |

---

## 7. Lançamentos e comunidades de tecnologia (grátis)

| Onde | Link | Observação |
|---|---|---|
| **Hacker News (Show HN)** | https://news.ycombinator.com/submit | Título começando com "Show HN:". Público técnico e exigente. Poste em inglês. |
| **Product Hunt** | https://www.producthunt.com | Lançamento com data marcada. Prepare imagens e descrição antes. |
| **Dev.to** | https://dev.to | Artigo técnico: "Como criei uma distro baseada em Debian". |
| **Medium** | https://medium.com | Mesmo artigo, alcançando outro público. |
| **TabNews** | https://www.tabnews.com.br | Comunidade brasileira de devs. Ótimo para artigo técnico em português. |

---

## 8. GitHub como vitrine (grátis)

- README caprichado no repositório, com prints, link do site e link da ISO
- **Topics** no repositório: `linux`, `linux-distribution`, `debian`, `operating-system`
- **Releases** organizadas por versão, com changelog
- Ativar **Discussions** para a comunidade tirar dúvidas
- Link do site no campo **Website** do repositório (engrenagem ao lado de "About")

---

## 9. Divulgação a partir do seu próprio site

- Link para o LinkX Linux em **amaurydesenvolvedor.com.br** (portfólio ou projetos)
- Link do site na bio de todas as redes sociais
- Assinatura de e-mail com o link

---

## 10. Imprensa e blogs de tecnologia (grátis, por contato)

Mandar e-mail curto com o que é o projeto, o diferencial, o link da ISO e capturas de tela:

- Blogs brasileiros de Linux e tecnologia (Diolinux, Linux Descomplicado, SempreUpdate)
- Sites internacionais: OMG! Ubuntu, It's FOSS, 9to5Linux, Linuxiac
- Podcasts de software livre

> Esses sites recebem muitos pedidos. Tem mais chance quem já tem **ISO estável, site pronto e algum vídeo ou review**.

---

## 11. Opções pagas (para depois, se quiser acelerar)

| Opção | Observação |
|---|---|
| Google Ads | Anúncio em buscas como "distribuição Linux". Dá para começar com pouco. |
| Meta Ads (Instagram/Facebook) | Impulsionar um vídeo que já foi bem organicamente. |
| Patrocínio de vídeo | Pagar um canal de Linux no YouTube para fazer review. |
| Hospedagem com espelhos | Se os downloads crescerem muito, uma CDN própria para a ISO. |

---

## 12. Ordem recomendada

1. Ligar o domínio **linkxlinux.com** e ativar o HTTPS
2. Publicar a ISO no **GitHub Releases**, com checksum
3. Adicionar **Open Graph**, `sitemap.xml` e `robots.txt` no site
4. Cadastrar no **Google Search Console** e no **Bing Webmaster**
5. Gravar um **vídeo** de instalação e uso
6. Postar no **Viva o Linux**, no **TabNews** e no **r/DistroHopping** pedindo feedback
7. Divulgar no **LinkedIn**, no **YouTube** e no **Mastodon**
8. Enviar para o **DistroWatch**
9. Escrever artigo no **Dev.to** e mandar e-mail para blogs de Linux

---
By: Amaury
