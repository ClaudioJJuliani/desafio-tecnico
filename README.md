# Desafio Técnico X2D

Este repositório contém o desafio técnico para candidatos a desenvolvedor(a) júnior na X2D.

O objetivo deste desafio não é avaliar domínio de framework específico ou memorização de sintaxe. Queremos avaliar fundamentos de engenharia, qualidade de raciocínio, decisões de arquitetura em pequena escala e capacidade de transformar um problema de negócio em uma solução técnica coerente.

O uso de IA generativa, Copilot, ChatGPT e agentes de código está permitido. Isso faz parte do contexto real de trabalho. O que será avaliado é sua capacidade de tomar boas decisões, revisar criticamente o que foi gerado e justificar tradeoffs.

## Fluxo de Entrega

1. Faça um fork deste repositório público.
2. Crie uma branch para sua solução.
3. Desenvolva sua solução no seu ambiente.
4. Crie um repositório **privado** no seu GitHub para a entrega final.
5. Suba sua solução nesse repositório privado.
6. Compartilhe acesso de leitura com a equipe avaliadora da X2D.
7. Abra um Pull Request no seu repositório privado usando o template fornecido neste projeto.

## Tempo Sugerido

Reserve entre 3 e 4 horas.

Você não precisa entregar tudo perfeito nem completo. Preferimos uma solução pequena, consistente e bem explicada do que uma solução grande e mal resolvida.

## Cenário

A X2D quer lançar um módulo simples de atendimento para uso interno por pequenas equipes.

Cada cliente possui tickets de suporte. Um ticket representa uma solicitação aberta por um usuário e possui, no mínimo:

- identificador
- nome do cliente
- título
- descrição
- status (`open`, `in_progress`, `closed`)
- prioridade (`low`, `medium`, `high`)
- resumo de resolução (obrigatório apenas quando o ticket é fechado)
- data de criação
- data de atualização

Queremos uma solução fullstack mínima que permita:

- criar um ticket
- listar tickets com paginação e filtro por status
- visualizar o detalhe de um ticket
- atualizar o status de um ticket

## O Que Esperamos Que Você Pense

Mesmo sendo um recorte pequeno, queremos observar como você toma decisões sobre:

- modelagem dos recursos
- desenho de endpoints HTTP/REST
- request e response
- modelagem de dados e persistência
- separação de responsabilidades
- tratamento de erro
- clareza de código
- organização da entrega
- uso responsável de IA

## Regras de Negócio

Estas regras precisam ser respeitadas pela solução:

1. Um ticket nasce com status `open`.
2. As transições de status permitidas são: `open` → `in_progress`, `open` → `closed`, `in_progress` → `closed`.
3. Nenhuma outra transição é permitida. Tentar uma transição inválida deve retornar erro.
4. Para fechar um ticket (`closed`), o campo `resolution_summary` é obrigatório.
5. `created_at` e `updated_at` são gerados pelo servidor, nunca enviados pelo cliente.
6. `status` e `prioridade` devem ser valores controlados (enum ou equivalente).

## Requisitos Funcionais

Sua solução deve permitir:

1. Criar um ticket com os campos necessários.
2. Listar tickets com paginação e filtro por status.
3. Buscar o detalhe de um ticket pelo identificador.
4. Atualizar o status de um ticket, respeitando as regras de transição.
5. Exibir essas informações em uma interface simples.

## Requisitos Técnicos

Você pode escolher a stack que quiser.

Ainda assim, esperamos ver fundamentos sólidos:

- API HTTP coerente
- uso apropriado de verbos e status codes
- payloads consistentes
- envelope de erro padronizado (estrutura fixa para todos os erros da API)
- validação de entrada
- persistência relacional ou outra modelagem que você consiga justificar
- organização mínima entre camadas
- pelo menos 3 testes automatizados cobrindo:
  - criação de ticket com sucesso
  - erro de validação (ex: campo obrigatório ausente)
  - regra de negócio (ex: transição de status inválida)
- instruções claras para rodar

## Restrições Intencionais

Nem tudo está definido de propósito. Parte da avaliação é observar:

- quais perguntas você faria
- quais suposições você decidiu assumir
- como você documenta essas decisões

Se algo estiver ambíguo, registre a decisão tomada no Pull Request da entrega.

## Entregáveis

Sua entrega deve conter:

- código-fonte da solução
- instruções de execução
- Pull Request com o template deste repositório

Após a entrega, haverá uma conversa técnica curta para discutir as decisões da solução.

## O Que Registrar no Pull Request

Seu Pull Request deve explicar, de forma objetiva:

- resumo da solução
- premissas assumidas
- principais decisões técnicas
- endpoints, verbos HTTP, payloads e status codes
- modelagem de dados
- instruções de execução e validação
- limitações conhecidas
- próximos passos
- uso de IA e como você revisou o resultado

## O Que Será Avaliado

### 1. Entendimento do problema

- Você modelou bem os recursos?
- As regras de negócio foram implementadas corretamente?
- Sua solução resolve o problema principal sem desviar para complexidade desnecessária?

### 2. Fundamentos HTTP/REST

- Os endpoints fazem sentido?
- Os verbos HTTP foram bem usados?
- Os status codes são coerentes?
- O contrato request/response é consistente?
- O envelope de erro é padronizado e útil para o consumidor?

### 3. Modelagem de dados

- A estrutura de persistência faz sentido?
- Existem constraints, enumerações ou decisões que melhoram consistência?
- As regras de transição de status estão refletidas no modelo?
- Houve simplicidade sem empobrecimento?

### 4. Organização da solução

- Há uma separação razoável entre interface, regra e persistência?
- O código é legível?
- O projeto é fácil de entender e rodar?

### 5. Testes

- Os cenários escolhidos fazem sentido?
- Cobrem happy path, validação e regra de negócio?
- Os testes são claros e fáceis de entender?

### 6. Qualidade de decisão

- As decisões estão justificadas?
- Você reconhece limitações?
- Você sabe o que deixaria para uma próxima iteração?

### 7. Fluxo de trabalho

- Branch organizada
- Commits compreensíveis
- Pull Request claro
- Comunicação técnica objetiva

### 8. Defesa técnica da solução

- Clareza ao explicar decisões
- Consistência entre o que foi implementado e o que foi justificado
- Capacidade de identificar limitações e melhorias

## Uso de IA

O uso é permitido, mas seja transparente no Pull Request:

- em que partes você usou IA
- como validou o que foi sugerido
- o que você ajustou manualmente

Queremos entender seu julgamento, não penalizar o uso da ferramenta.

## O Que Não Esperamos

Você **não** precisa:

- criar autenticação completa
- fazer deploy
- criar uma arquitetura distribuída
- implementar notificações
- fazer uma UI sofisticada
- cobrir todos os casos de borda possíveis

## Critérios de Simplicidade

Uma boa entrega pode ser pequena.

Exemplo de recorte aceitável:

- backend com 4 endpoints principais
- banco com 1 tabela principal
- frontend com 2 a 3 telas simples
- regras de transição implementadas
- envelope de erro padronizado
- 3 testes automatizados
- documentação objetiva

## Estrutura Inicial Sugerida

Este repositório inclui uma pasta `starter/` apenas como referência de organização. Você pode usá-la, adaptar ou ignorar, desde que explique sua escolha.

Você também pode adicionar documentação extra na sua entrega se isso ajudar a explicar a solução, mas isso não é obrigatório.

## Observações Finais

Se você tivesse mais tempo, queremos saber como evoluiria a solução. Registre isso no Pull Request.

Boa sorte.
