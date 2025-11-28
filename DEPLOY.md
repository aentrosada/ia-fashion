# 🚀 Deploy do AI Fashion Stylist na Vercel

Este guia mostra como fazer deploy da aplicação na Vercel.

## 📋 Pré-requisitos

1. **Conta na Vercel**: [vercel.com](https://vercel.com)
2. **Conta no GitHub**: Seu projeto precisa estar em um repositório GitHub
3. **Chave API do Gemini**: [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

---

## 🔧 Passo 1: Preparar o Repositório GitHub

### Inicializar Git (se ainda não fez)

```bash
cd ai-fashion-stylist
git init
git add .
git commit -m "Initial commit: AI Fashion Stylist"
```

### Criar Repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Nome do repositório: `ai-fashion-stylist`
3. Deixe como **privado** (se quiser)
4. NÃO adicione README, .gitignore ou licença
5. Clique em **Create repository**

### Push para o GitHub

```bash
git remote add origin https://github.com/SEU_USUARIO/ai-fashion-stylist.git
git branch -M main
git push -u origin main
```

> 💡 **Substitua** `SEU_USUARIO` pelo seu nome de usuário do GitHub

---

## 🌐 Passo 2: Deploy na Vercel

### Opção A: Deploy via Website (Recomendado)

1. **Acesse** [vercel.com](https://vercel.com) e faça login
2. Clique em **Add New...** → **Project**
3. **Import Git Repository**:
   - Conecte sua conta do GitHub se necessário
   - Selecione o repositório `ai-fashion-stylist`
4. **Configure o Projeto**:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (já configurado)
   - **Output Directory**: `dist` (já configurado)
5. **Variáveis de Ambiente**:
   - Clique em **Environment Variables**
   - Adicione:
     - **Name**: `VITE_GEMINI_API_KEY`
     - **Value**: `SUA_CHAVE_API_AQUI`
   - Selecione todos os ambientes (Production, Preview, Development)
6. Clique em **Deploy**

### Opção B: Deploy via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Adicionar variável de ambiente
vercel env add VITE_GEMINI_API_KEY
# Cole sua chave API quando solicitado
# Selecione: Production, Preview, Development

# Deploy para produção
vercel --prod
```

---

## ✅ Passo 3: Verificar Deploy

1. Aguarde o build completar (1-3 minutos)
2. Acesse a URL fornecida pela Vercel (ex: `https://ai-fashion-stylist.vercel.app`)
3. Teste a aplicação:
   - Upload de imagens
   - Geração do guarda-roupa
   - Verificar se as categorias estão retráteis

---

## 🔄 Atualizações Futuras

Após o primeiro deploy, **toda vez que você fizer push no GitHub**, a Vercel automaticamente:
- Detecta as mudanças
- Faz o build
- Faz o deploy automático

```bash
# Fazer mudanças no código
git add .
git commit -m "Descrição das mudanças"
git push

# Vercel faz deploy automático! 🎉
```

---

## 🔑 Configurar Variável de Ambiente (Depois do Deploy)

Se precisar adicionar ou alterar a chave API depois:

1. Acesse [vercel.com/dashboard](https://vercel.com/dashboard)
2. Selecione seu projeto `ai-fashion-stylist`
3. Vá em **Settings** → **Environment Variables**
4. Adicione ou edite `VITE_GEMINI_API_KEY`
5. Clique em **Save**
6. Faça um **Redeploy** em **Deployments** → **...** → **Redeploy**

---

## 🐛 Troubleshooting

### Build Falha

**Erro**: `VITE_GEMINI_API_KEY is not defined`
- **Solução**: Adicione a variável de ambiente nas configurações da Vercel

**Erro**: `Failed to build`
- **Solução**: Verifique se o `package.json` está correto
- Execute `npm run build` localmente para testar

### Aplicação Não Carrega

- Verifique o console do navegador (F12)
- Verifique os logs na Vercel Dashboard
- Confirme que a chave API do Gemini está válida

### Imagens Não Fazem Upload

- Verifique o tamanho das imagens (limite de 10MB recomendado)
- Verifique a conexão com a internet

---

## 📱 URL Personalizada (Opcional)

Para adicionar um domínio personalizado:

1. Vá em **Settings** → **Domains**
2. Adicione seu domínio
3. Configure os DNS conforme instruções da Vercel

---

## 🎉 Pronto!

Sua aplicação **AI Fashion Stylist** está no ar! 🚀

**URL**: Será fornecida pela Vercel após deploy
**Tecnologias**: React + Vite + TypeScript + Gemini AI
**Hospedagem**: Vercel (CDN Global)

---

## 📞 Suporte

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Gemini API**: [ai.google.dev](https://ai.google.dev)
- **Issues**: Reporte problemas no GitHub do projeto
