
# Metodologia

Para o desenvolvimento do sistema, adotaremos a metodologia ágil SCRUM como base do nosso processo de trabalho. O projeto será organizado em sprints - ciclos curtos e iterativos - que permitirão entregas incrementais e revisões periódicas por parte da equipe. Nosso compromisso é garantir que todas as funcionalidades sejam implementadas com qualidade, dentro dos prazos estabelecidos, mantendo flexibilidade para responder a mudanças nos requisitos ou na direção do projeto.

## Relação de Ambientes de Trabalho

Os artefatos do projeto são desenvolvidos a partir de diversas plataformas e a relação dos ambientes com seu respectivo propósito é apresentada na tabela que se segue.

|Ambiente| Plataforma  | Link de Acesso|
|------|--------------------|----|
|Repositório do projeto e código fonte|Github | https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t1-t1grupo4 | 
|Framework| React Native | https://reactnative.dev/ |
|Ambiente de Desenvolvimento| Visual Studio Code e Expo Dev (React Native) | https://code.visualstudio.com/, https://expo.dev/ |
|Gerenciamento do Projeto| Github Projects | https://github.com/orgs/ICEI-PUC-Minas-PMV-ADS/projects/2595/views/1 |

## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o
[Git](https://git-scm.com/), sendo que o [Github](https://github.com)
foi utilizado para hospedagem do repositório.

### Estratégia de Branches

A configuração do versionamento foi baseada em uma estratégia de múltiplas branches, organizada de acordo com os níveis de estabilidade e progresso do software. As branches seguem a seguinte convenção:

- `main`: contém a versão estável do sistema, já testada e pronta para uso ou entrega;
- `testing`: utilizada para validação de novas funcionalidades e correções antes de serem disponibilizadas;
- `dev`: destinada ao desenvolvimento ativo, onde novas funcionalidades são implementadas.

O fluxo de trabalho segue uma progressão entre essas branches, onde as alterações são inicialmente desenvolvidas na **dev**, passam por validação na **testing**,  e por fim são integradas à **main** após estabilização.

### Gerência de Commits

A gerência de **commits** é feita de forma descritiva e objetiva, buscando registrar claramente as alterações realizadas, facilitando o rastreamento e entendimento do histórico do projeto. Sempre que possível, os commits são pequenos e focados em uma única mudança.

### Gerência de Merges

Os **merges** são realizados de forma controlada entre as branches, respeitando o fluxo definido. Antes de qualquer merge para branches mais estáveis, são realizados testes para garantir a integridade do sistema. Quando necessário, são utilizados *pull requests* para revisão de código, promovendo maior qualidade e colaboração.

### Gerência de Tags

A utilização de **tags** é aplicada para marcar versões importantes do sistema, como *releases* ou marcos relevantes do desenvolvimento, permitindo fácil identificação e recuperação de versões específicas.

### Gerência de Issues

Quanto à gerência de **issues**, o projeto adota um sistema de categorização por meio de etiquetas (*labels*), facilitando a organização e priorização das demandas. As etiquetas utilizadas são:

- `documentation`: melhorias ou acréscimos à documentação;
- `bug`: identificação de falhas ou comportamentos incorretos;
- `enhancement`: melhorias em funcionalidades existentes;
- `feature`: desenvolvimento de novas funcionalidades.

As issues são utilizadas para registrar tarefas, problemas e sugestões, permitindo o acompanhamento do progresso e a distribuição de responsabilidades entre os membros da equipe. Esse processo contribui para uma gestão mais eficiente do projeto e maior transparência no desenvolvimento.


## Gerenciamento de Projeto

### Divisão de Papéis

Apresente a divisão de papéis entre os membros do grupo.

Exemplificação: A equipe utiliza metodologias ágeis, tendo escolhido o Scrum como base para definição do processo de desenvolvimento. A equipe está organizada da seguinte maneira:
- Scrum Master: Gabriel Gomes;
- Product Owner: Ana Gabriela;
- Equipe de Desenvolvimento: Gabriel Eduardo, Henrique Santos, Karolainy Gomes e Wesley Rodrigues;
- Equipe de Design: Suellen da Silva.

### Processo

Na organização e na distribuição das tarefas do projeto, o grupo utiliza o aplicativo de gerenciamento de projetos GitHub Projects, onde o mesmo está estruturado com as seguintes listas:

Backlog: local onde são adicionadas as tarefas a serem trabalhadas pela equipe, assim como as tarefas que forem identificadas no andamento do projeto. Este item ainda não foi iniciado.

Ready: representa o Sprint Backlog atual, contendo as tarefas que estão prontas para serem iniciadas pela equipe.

In Progress: tarefas que foram iniciadas são adicionadas nessa lista, indicando que estão sendo ativamente trabalhadas.

In Review: lista das tarefas que foram concluídas e estão em processo de revisão, cabendo uma verificação de qualidade antes de sua finalização.

Done: nesta lista são adicionadas as tarefas que passaram pela revisão, estando prontas para serem entregues.

O quadro gerenciado pelo grupo no GitHub Projects está disponível através da URL https://github.com/orgs/ICEI-PUC-Minas-PMV-ADS/projects/2595. A caracterização da estrutura montada se fundamentou no artigo escrito por Littlefield (2016), assim como nos conceitos de Scrum de Schwaber e Sutherland (2020).

<img src="./img/kanban.png">

> **Links Úteis**:
> - [Planejamento e Gestáo Ágil de Projetos](https://pucminas.instructure.com/courses/87878/pages/unidade-2-tema-2-utilizacao-de-ferramentas-para-controle-de-versoes-de-software)
> - [Sobre quadros de projeto](https://docs.github.com/pt/issues/organizing-your-work-with-project-boards/managing-project-boards/about-project-boards)
> - [Project management, made simple](https://github.com/features/project-management/)
> - [Sobre quadros de projeto](https://docs.github.com/pt/github/managing-your-work-on-github/about-project-boards)
> - [Como criar Backlogs no Github](https://www.youtube.com/watch?v=RXEy6CFu9Hk)
> - [Tutorial Slack](https://slack.com/intl/en-br/)

### Ferramentas

As ferramentas empregadas no projeto são:

- Editor de código: **Expo Dev (React Native) e Visual Studio Code**
- Ferramentas de comunicação: **Microsoft Teams** e **WhatsApp**
- Ferramentas de desenho de tela (_wireframe_): **Figma**
- Ferramentas de modelagem e diagramas: **draw.io (diagrams.net) e Lucid**

O editor de código foi escolhido porque permite o desenvolvimento rápido de aplicações mobile, com atualização em tempo real e fácil integração com diversas bibliotecas, além de facilitar os testes diretamente no dispositivo.

As ferramentas de comunicação foram selecionadas por possibilitarem uma interação eficiente entre os membros da equipe. O Microsoft Teams permite reuniões, organização e compartilhamento de arquivos, enquanto o WhatsApp oferece uma comunicação rápida e prática no dia a dia.

Para o desenho de telas, foi utilizado o Figma, pois é uma ferramenta colaborativa, de fácil uso e que permite representar visualmente as interfaces do sistema, facilitando o entendimento e validação da solução proposta.

Já para a criação de diagramas, foi utilizado o draw.io (diagrams.net), por ser uma ferramenta prática, gratuita e amplamente utilizada para modelagem de sistemas, permitindo a construção de diferentes tipos de diagramas de forma simples e organizada.

 Já para a construção dos fluxogramas, foi utilizado o Lucid, por ser uma ferramenta intuitiva e colaborativa, voltada especificamente para a criação de diagramas de fluxo, facilitando a visualização dos processos do sistema de forma clara e organizada.
