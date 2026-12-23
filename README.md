# CandiTrack

> Organizador de candidaturas de emprego: saiba onde se inscreveu, em que etapa está cada processo e qual é o próximo passo.

![Status](https://img.shields.io/badge/status-Criando%20Componentes-yellow)
![React](https://img.shields.io/badge/React-TypeScript-blue)
![Vite](https://img.shields.io/badge/build-Vite-646CFF)
![Firebase](https://img.shields.io/badge/Backend-Firebase-FFCA28)

## Sobre o projeto

O CandiTrack é um projeto pessoal em desenvolvimento, criado para ajudar quem procura emprego a manter o controle das candidaturas em um só lugar. Ele também é um exercício prático de engenharia de software: o projeto começa pelo entendimento do problema do usuário e só depois passa para o código, com as decisões, os erros e as soluções documentados ao longo do caminho.

## O problema

Quem se candidata a várias vagas costuma enfrentar estas dificuldades:

1. **Perda de controle.** As candidaturas ficam espalhadas entre sites, e-mails, planilhas e anotações, e é difícil saber onde cada pessoa já se inscreveu.
2. **Falta de visibilidade da etapa.** Sem um registro claro, não fica evidente em que fase está cada processo (aplicada, entrevista, proposta, encerrada).
3. **Retornos esquecidos.** Datas de entrevistas, prazos de testes e momentos de cobrar resposta se perdem.
4. **Candidaturas paradas.** Vagas sem resposta por semanas passam despercebidas, e a pessoa não decide se insiste ou segue em frente.
5. **Cadastro trabalhoso.** Quando registrar uma vaga dá trabalho, a pessoa desiste da ferramenta e volta para a memória.
6. **Informações dispersas.** Contato do recrutador, perguntas da entrevista e combinados ficam em lugares diferentes.

## A solução

O CandiTrack busca resolver esses problemas com as funcionalidades abaixo.

| Problema | Como o projeto responde |
|---|---|
| Perda de controle | Lista central de vagas com busca e filtros |
| Falta de visibilidade da etapa | Status por candidatura, alterado de forma rápida |
| Retornos esquecidos | Calendário com eventos (envio, entrevista, proposta, outros) e notificações |
| Candidaturas paradas | Destaque para vagas sem resposta há muito tempo |
| Cadastro trabalhoso | Poucos campos obrigatórios e formulário rápido |
| Informações dispersas | Notas e histórico dentro de cada candidatura |
| Perda de dados | Armazenamento em nuvem associado à conta do usuário |

### Funcionalidades planejadas

**Versão 1**

- [ ] Cadastro e login de usuários.
- [ ] Autenticação e gerenciamento de sessões.
- [ ] Cadastro, edição e exclusão de vagas (empresa, cargo, link, data, status e anotações).
- [ ] Persistência das candidaturas na nuvem.
- [ ] Lista de vagas com busca e filtros.
- [ ] Calendário de eventos por vaga, com mini cards por dia.
- [ ] Marcar uma data arrastando a vaga para o dia ou clicando no dia.
- [ ] Alternativa por teclado e por botão ao arrastar e soltar.
- [ ] Avisos dentro do sistema para eventos próximos.
- [ ] Painel simples com indicadores.
- [ ] Histórico e notas associados a cada candidatura.

**Futuro**

- [ ] Versão PWA, instalável no celular.
- [ ] Notificações fora do navegador.
- [ ] Busca de vagas com API e IA em fontes selecionadas, com filtros definidos pelo usuário.

## Princípios do projeto

- **Simplicidade:** registrar uma vaga deve levar menos de um minuto.
- **Acessibilidade:** uso completo por teclado, contraste adequado e semântica correta.
- **Responsividade:** layout adaptável para computadores, tablets e celulares desde o início.
- **Privacidade:** cada pessoa acessa apenas os próprios dados.
- **Desempenho:** priorizar uma aplicação rápida, leve e com poucas dependências desnecessárias.
- **Manutenibilidade:** código organizado, componentes reutilizáveis e responsabilidades bem definidas.

## Tecnologias

**Em uso**

- [React](https://react.dev/) com [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [styled-components](https://styled-components.com/)
- [Storybook](https://storybook.js.org/)
- [Font Awesome](https://fontawesome.com/)
- [ESLint](https://eslint.org/)

**Planejadas**

- [Firebase Authentication](https://firebase.google.com/docs/auth): autenticação e gerenciamento de usuários.
- [Cloud Firestore](https://firebase.google.com/docs/firestore): banco de dados NoSQL em nuvem para armazenamento e sincronização das candidaturas, eventos, notas e informações dos usuários.
- Firebase Security Rules: regras de segurança para controlar o acesso aos dados e garantir o isolamento entre usuários.
- Roteamento e gerenciamento de navegação.
- Formulários com validação.
- Testes automatizados.
- Integração contínua (CI/CD).

As escolhas e os motivos ficam registrados em `docs/decisoes.md`.

## Arquitetura e dados

O Firebase será utilizado como infraestrutura de backend, evitando a necessidade inicial de desenvolver e manter um servidor próprio.

A arquitetura planejada contempla:

- **Firebase Authentication:** identificação e autenticação dos usuários.
- **Cloud Firestore:** armazenamento das candidaturas e demais informações do sistema.
- **Firebase Security Rules:** proteção dos dados, garantindo que cada usuário tenha acesso somente às informações autorizadas.

Os dados deverão ser associados à identificação única do usuário autenticado, respeitando as regras de segurança definidas no Firestore.

A integração será implementada posteriormente, após a consolidação da estrutura visual e dos componentes fundamentais.

## Como executar

Pré-requisitos: [Node.js](https://nodejs.org/) e npm instalados.

```bash
# clonar o repositório
git clone https://github.com/SamuelPereira2008/CandiTrack.git

# entrar na pasta
cd CandiTrack/CandiTrack

# instalar as dependências
npm install

# iniciar em modo de desenvolvimento
npm run dev
```

O sistema abrirá em `http://localhost:5173`.

### Executar o Storybook

```bash
npm run storybook
```

O Storybook abrirá em `http://localhost:6006`, permitindo visualizar, desenvolver e validar os componentes isoladamente antes de integrá-los às páginas.

## Documentação

- `docs/decisoes.md`: decisões técnicas e de produto, com o motivo de cada uma.
- `docs/erros.md`: problemas encontrados, causas e soluções.
- `src/theme/`: sistema de temas e tokens utilizados pela interface.
- `.storybook/`: configurações e ambiente de visualização dos componentes.

## Roadmap

- [x] Definição do problema e do público.
- [x] Criação do projeto com Vite, React e TypeScript.
- [x] Levantamento de requisitos e histórias de usuário.
- [x] Rascunho das telas e do visual.
- [x] Definição inicial do Design System e dos tokens visuais.
- [x] Configuração inicial do sistema de temas.
- [x] Configuração inicial do Storybook.
- [ ] Biblioteca de componentes base acessíveis.
- [ ] Integração com Firebase Authentication.
- [ ] Estrutura do Cloud Firestore e regras de segurança.
- [ ] Funcionalidades da versão 1.
- [ ] Testes e publicação.
- [ ] PWA.

## Autor

**Samuel Pereira**

[LinkedIn](https://www.linkedin.com/in/samuel-pereira-42532b364/) · [GitHub](https://github.com/SamuelPereira2008)

## Licença

Este projeto está licenciado sob a licença MIT.

Consulte o arquivo [LICENSE](./LICENSE) para mais informações.