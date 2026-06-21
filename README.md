# 🎓 AUTOTUTOR - Seu Agente Tutor Inteligente

Olá! Este é o código-fonte do **TUTORIA**, um aplicativo incrível que usa Inteligência Artificial para te ensinar qualquer coisa! 🚀

## 🌟 O que o AUTOTUTOR faz?
- **Cria aulas personalizadas:** Você diz o que quer aprender e a IA monta um tutorial passo a passo.
- **Busca imagens e vídeos:** Ele encontra fotos e vídeos no YouTube automaticamente para te ajudar.
- **Funciona sem internet:** Você pode salvar suas aulas favoritas para estudar até no meio do mato! 🌿
- **Modo PRO:** Tem joguinhos (quizzes) e listas de tarefas para quem quer aprender de verdade.

---

## 🛠️ Como preparar o ambiente (Passo a Passo)

Imagine que estamos montando um brinquedo novo. Precisamos das ferramentas certas!

### 1. Instalar o Node.js
O Node.js é o "motor" que faz o código rodar no seu computador.
- Baixe em: [nodejs.org](https://nodejs.org/) (escolha a versão **LTS**).

### 2. Instalar o Expo
O Expo é como uma "varinha mágica" que transforma nosso código em um aplicativo de celular.
No seu terminal (aquela telinha preta), digite:
```bash
npm install -g expo-cli
```

### 3. Configurar o Firebase
O Firebase é a "nuvem" onde guardamos os usuários e os tutoriais.
1. Vá ao [Console do Firebase](https://console.firebase.google.com/).
2. Crie um projeto chamado "Tutoria".
3. Ative o **Authentication** (Email e Google).
4. Crie um banco de dados **Firestore**.
5. Pegue as "chaves" (configurações) e coloque no arquivo `.env`.

---

## 🚀 Como rodar o aplicativo

1. **Baixe as dependências:** (É como comprar as peças do brinquedo)
   ```bash
   npm install
   ```

2. **Inicie o projeto:**
   ```bash
   npx expo start
   ```

3. **Abra no celular:**
   - Baixe o app **Expo Go** na Play Store.
   - Aponte a câmera para o QR Code que apareceu na tela do computador.

---

## 📦 Como gerar o APK (Para instalar no Android)

Quando o app estiver pronto, você pode gerar um arquivo `.apk` para mandar para os amigos:

1. Instale o EAS CLI: `npm install -g eas-cli`
2. Faça login: `eas login`
3. Configure o projeto: `eas build:configure`
4. Gere o APK:
   ```bash
   eas build --platform android --profile preview
   ```

---

## 🔑 Variáveis de Ambiente (.env)

Você precisa criar um arquivo chamado `.env` na pasta raiz e colocar suas chaves assim:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=sua_chave_aqui
EXPO_PUBLIC_GEMINI_API_KEY=sua_chave_da_ia
# ... e assim por diante
```

---

## 🆘 Guia de Troubleshooting (Socorro!)

**"O app não abre!"**
- Verifique se o Node.js está instalado.
- Tente apagar a pasta `node_modules` e rodar `npm install` de novo.

**"A IA não responde!"**
- Verifique se sua chave da API (Gemini/Groq) está correta e tem créditos gratuitos.

**"O Firebase deu erro!"**
- Verifique se você ativou as permissões de "Leitura/Escrita" nas Regras do Firestore.

---

Feito com ❤️ por Manus AI para você! Bons estudos! 📚✨
