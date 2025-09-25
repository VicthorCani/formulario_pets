# 🐾 Formulário de Adoção de Pets

## 📌 Objetivo
Este projeto consiste na construção de um **formulário dividido em duas seções** (dados do adotante e preferências do pet), implementando:
- ✅ Validação de dados  
- ✅ Máscaras de input (telefone, data de nascimento)  
- ✅ Gerenciamento de foco  
- ✅ Componentes de seleção customizados (botões de escolha)  

O formulário permite que o usuário crie uma conta e informe o perfil do pet que deseja adotar.  

---

## 📝 Estrutura do Formulário

### **1. Seus Dados**
Onde o usuário criará uma conta:  
- Nome Completo  
- E-mail (com verificação assíncrona simulada)  
- Celular (com máscara)  
- Data de Nascimento (máscara: DD/MM/AAAA)  
- Senha e Confirmação de Senha  

### **2. Preferências para Adoção**
Onde o usuário informará o perfil do pet desejado:  
- Espécie: **Cachorro** 🐶 ou **Gato** 🐱  
- Sexo: **Macho** ♂ ou **Fêmea** ♀  
- Idade: **Filhote**, **Adulto** ou **Idoso**  
- Porte: **Pequeno**, **Médio** ou **Grande**  

🔒 O botão **"Quero Adotar!"** só será habilitado quando **todos os campos obrigatórios forem preenchidos corretamente**.

---

## 🚀 Tecnologias Utilizadas
- [React Native](https://reactnative.dev/)  
- [Expo](https://expo.dev/)  
- [react-native-mask-text](https://github.com/benhurott/react-native-masked-text) → para máscaras  
- [@expo/vector-icons](https://docs.expo.dev/guides/icons/) → para ícones  

---

## ⚙️ Instalação

Clone o repositório:

git clone https://github.com/seuusuario/nome-do-repo.git
cd nome-do-repo

Instale as dependências:
npm install

Instale as bibliotecas adicionais:
npx expo install react-native-mask-text @expo/vector-icons

Inicie o projeto:
npx expo start


📸 Funcionalidades

Formulário dividido em seções claras e objetivas

Inputs com máscaras para celular e data

Validação de campos antes de habilitar o envio

Botões de seleção customizados para as preferências

👨‍💻 Autor
Projeto desenvolvido por Victhor Cani como prática de React Native + Expo.

<img width="379" height="809" alt="image" src="https://github.com/user-attachments/assets/c22a49fb-bd63-473d-910c-fbfbd562f166" />
<img width="376" height="804" alt="image" src="https://github.com/user-attachments/assets/5d1d39ec-75b1-494a-ad44-bb8c5b38edb8" />
