# PGATS - Desafio Aula 06

## Descrição do Projeto

Este projeto implementa um sistema de autenticação de usuários em Node.js com funcionalidades de validação de login e gerenciamento de credenciais expiradas. O projeto utiliza o framework de testes **Mocha** para garantir a qualidade do código através de testes automatizados.

## Estrutura do Projeto

```
├── src/
│   ├── login.js          # Função principal de autenticação
│   └── usuarios.js       # Base de dados de usuários
├── test/
│   └── login.test.js     # Testes unitários
├── package.json          # Dependências do projeto
└── README.MD            # Este arquivo
```

## Funcionalidades

### 🔐 Autenticação (login.js)

A função `fazerLogin(email, senha)` realiza a validação de credenciais de usuários com as seguintes verificações:

- ✅ Valida se o usuário existe no sistema
- ✅ Verifica se a senha está correta
- ✅ Valida se as credenciais não estão expiradas
- ❌ Lança erros apropriados em caso de falha

```javascript
const fazerLogin = require('./login');

// Exemplo de uso bem-sucedido
const resultado = fazerLogin('bruno@email.com', 'senha123');
// Retorna: 'Login realizado com sucesso'
```

### 👥 Base de Dados de Usuários (usuarios.js)

Contém um array de objetos com as informações dos usuários:

| ID | Nome | Email | Senha | Status |
|---|---|---|---|---|
| 1 | Bruno | bruno@email.com | senha123 | Ativo |
| 2 | Usuário Expirado | expirado@email.com | senha123 | Expirado |
| 3 | Maria | maria@email.com | abc123 | Ativo |

## Tratamento de Erros

A função `fazerLogin` lança os seguintes erros:

1. **Credenciais Incorretas**: Quando o usuário não existe ou a senha está incorreta
   ```javascript
   throw new Error('Credenciais incorretas');
   ```

2. **Credenciais Expiradas**: Quando as credenciais do usuário estão vencidas
   ```javascript
   throw new Error('Renove suas credenciais');
   ```

## Testes

O projeto utiliza **Mocha** como framework de testes com **Assert** para validações. Os testes cobrem os seguintes cenários:

### Casos de Teste Implementados

1. ✅ **Login bem-sucedido**: Valida login com credenciais corretas
2. ✅ **Credenciais expiradas**: Verifica se lança erro quando as credenciais estão vencidas
3. ✅ **Usuário não existe**: Valida erro quando o email não é encontrado
4. ✅ **Senha incorreta**: Verifica erro quando a senha está errada

## Como Executar

### Pré-requisitos

- Node.js (v12 ou superior)
- npm (gerenciador de pacotes do Node.js)

### Instalação de Dependências

```bash
npm install
```

### Executar Testes

```bash
npm run test
```

Ou diretamente com Mocha:

```bash
mocha
```

## Dependências

- **mocha** (^11.7.5): Framework de testes para JavaScript
- **assert**: Módulo nativo do Node.js para validações

## Exemplos de Uso

### ✅ Sucesso - Login Válido

```javascript
const fazerLogin = require('./src/login');

try {
    const resultado = fazerLogin('bruno@email.com', 'senha123');
    console.log(resultado);
    // Saída: Login realizado com sucesso
} catch (erro) {
    console.error('Erro:', erro.message);
}
```

### ❌ Erro - Usuário Não Existe

```javascript
try {
    fazerLogin('naoexiste@email.com', 'senha123');
} catch (erro) {
    console.error(erro.message);
    // Saída: Credenciais incorretas
}
```

### ❌ Erro - Credenciais Expiradas

```javascript
try {
    fazerLogin('expirado@email.com', 'senha123');
} catch (erro) {
    console.error(erro.message);
    // Saída: Renove suas credenciais
}
```

## Resultado dos Testes

Ao executar `npm run test`, você verá um relatório com todos os testes passando:

```
Função fazerLogin
  ✓ deve realizar login com sucesso
  ✓ deve lançar erro quando a credencial estiver expirada
  ✓ deve lançar erro quando o usuário não existir
  ✓ deve lançar erro quando a senha estiver incorreta

4 passing
```


## Autor

Criado como parte do desafio da Aula 06 do PGATS.

### Desafio


Orientações: Pré-requisitos:
Declare um vetor contendo informações sobre usuários de um site, contendo as propriedades: id, nome, email, senha e expirado (boleano, pode ser true ou false). Adicione ao menos um dos usuarios como expirado sendo true.

Desafio:
Construa uma função de para realizar login. Quem usar a função deverá receber uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados. A função deve dizer que as credenciais expiraram caso expirado for true. A função também tem que dizer que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele email.

Testes:
Escreva 4 testes: 1) Sucesso, 2) Credencial expirada, 3) Usuario não encontrado e 4) Senha incorreta para o usuário encontrado.

Exemplo:
fazerLogin('email@existente.com', 'senhaCerta123'); -> 'Login realizado com sucesso'
fazerLogin('credencial@expirada.com', 'senhaCerta123'); -> Renove suas credenciais