# Notes API

## Sobre o projeto

A Notes API é uma API HTTP para registrar e consultar anotações por meio de requisições JSON. Cada anotação contém um identificador numérico, um título e uma descrição. O projeto integra um portfólio de desenvolvimento back-end e demonstra a implementação do fluxo de requisição e resposta com Express e TypeScript.

## Funcionalidades

- **Listagem e consulta por ID.** A API retorna a coleção de anotações ou busca um item pelo identificador informado na URL. Se a busca não encontrar um item, retorna `404`.
- **Criação.** A API exige que `title` e `description` sejam strings com pelo menos um caractere diferente de espaço em branco. Se a validação falhar, retorna `400` com uma mensagem. Se passar, atribui um ID sequencial e insere a anotação na coleção.
- **Armazenamento em memória.** O servidor inicia com três anotações de exemplo. As novas anotações ficam disponíveis durante a execução do processo. Ao reiniciar, a coleção volta aos dados iniciais.

## Tecnologias utilizadas

| Tecnologia | Responsabilidade |
| --- | --- |
| Node.js | Executa o servidor e oferece o modo de observação de arquivos usado no desenvolvimento. |
| Express | Registra as rotas, interpreta corpos JSON e envia respostas HTTP. |
| TypeScript | Define o tipo das anotações e permite a verificação estática do código. |
| `@types/express` e `@types/node` | Fornecem declarações de tipos para as APIs do Express e do Node.js. |
| npm | Instala as dependências e executa o script de desenvolvimento. |

## Conceitos aplicados

- **API REST orientada a recursos.** A coleção `/notes` e os itens `/notes/:id` têm URLs próprias. O método `GET` consulta dados e o `POST` cria uma anotação na coleção.
- **Tipagem e validação em tempo de execução.** A interface `Note` define a estrutura dos dados no código. O corpo recebido pela API é validado no manipulador de criação.
- **Tratamento de erros com status HTTP.** Os manipuladores usam códigos distintos para indicar dados inválidos e anotações ausentes, com mensagens JSON para esses casos.

## Arquitetura e organização

| Caminho | Responsabilidade |
| --- | --- |
| `src/server.ts` | Configura o Express, mantém a coleção em memória, implementa as rotas e inicia o servidor na porta 3000. |
| `package.json` | Define o projeto como módulo ES e declara dependências e scripts. |
| `package-lock.json` | Registra as versões resolvidas das dependências. |
| `tsconfig.json` | Define as opções de verificação e compilação do TypeScript, com modo estrito habilitado. |

Em uma requisição com corpo JSON, o middleware `express.json()` interpreta o conteúdo antes do manipulador da rota. O Express seleciona o manipulador pelo método e pelo caminho. O manipulador consulta a coleção ou valida e insere os dados, então envia a resposta.

## Endpoints da API

URL base local `http://localhost:3000`.

| Método HTTP | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/notes` | Lista as anotações disponíveis em memória. |
| `GET` | `/notes/:id` | Busca uma anotação pelo ID. |
| `POST` | `/notes` | Cria uma anotação a partir de um corpo JSON. |

### Listar anotações

```http
GET /notes
```

Resposta `200 OK` logo após iniciar o servidor.

```json
[
  { "id": 1, "title": "Apologia de Socrates", "description": "Defesa de socrates" },
  { "id": 2, "title": "O Hobbit", "description": "Aventuras de um Hobbit" },
  { "id": 3, "title": "Confissões", "description": "Um pecador arrependido de seus pecados" }
]
```

### Consultar uma anotação

```http
GET /notes/2
```

Resposta `200 OK`.

```json
{ "id": 2, "title": "O Hobbit", "description": "Aventuras de um Hobbit" }
```

Uma consulta a um ID ausente, como `GET /notes/999` logo após iniciar o servidor, retorna `404 Not Found`.

```json
{ "message": "Produto não encontrado" }
```

### Criar uma anotação

```http
POST /notes
Content-Type: application/json

{
  "title": "Estudar HTTP",
  "description": "Revisar os status de resposta"
}
```

A API insere a anotação durante a requisição e retorna `202 Accepted` com uma mensagem de confirmação.

```json
{ "message": "Anotação criada!" }
```

| Exemplo de corpo inválido | Status | Campo `message` da resposta |
| --- | --- | --- |
| `{"title":42,"description":"Texto"}` | `400 Bad Request` | `Title e Description tem que ser texto` |
| `{"title":" ","description":"Texto"}` | `400 Bad Request` | `Não é possível criar um anotação sem title ou description` |

## Instalação e execução

Use Node.js 24 com npm. O servidor foi verificado com Node.js 24.12.0.

Na raiz do projeto, instale as dependências e inicie o servidor.

```sh
npm ci
npm run dev
```

A API usa a porta 3000 e o script reinicia o servidor quando os arquivos observados são alterados. O projeto roda com a configuração do repositório, sem variáveis de ambiente.
