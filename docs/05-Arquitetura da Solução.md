# Arquitetura da Solução

## Diagrama de Classes

O Diagrama de Classes referente ao Software "Tá na mão!" pode ser visualizado abaixo:

![Diagrama de Classes](img/Diagrama%20de%20Classes%20-%20T%C3%A1%20na%20M%C3%A3o!.png)


## Modelo ER

![Modelo de Entidade de Relacionamento](img/Modelo%20Entidade-Relacionamento%20-%20T%C3%A1%20na%20M%C3%A3o!.drawio.png)


## Esquema Relacional

![Esquema Relacional](img/Esquema%20Relacional%20-%20T%C3%A1%20na%20M%C3%A3o!.png)


## Modelo Físico

[Banco de Dados](../src/aplicativo/backend/bd_tanamao.sql)

Arquivo .sql contendo os scripts de criação das tabelas do banco de dados da aplicação "Tá na Mão!". O arquivo pode ser localizado dentro da pasta src/bd.

## Tecnologias Utilizadas

Para o desenvolvimento da solução proposta, serão utilizadas tecnologias voltadas para aplicações móveis, desenvolvimento web e hospedagem de serviços. A interface do aplicativo será desenvolvida utilizando **React Native**, permitindo a criação de um aplicativo multiplataforma compatível com dispositivos Android e iOS. 

Durante a fase de prototipação e testes rápidos, será utilizada a plataforma **Expo Snack**, que permite executar e compartilhar aplicações React Native diretamente pelo navegador. O ambiente de desenvolvimento adotado será o **Visual Studio Code**, devido à sua ampla compatibilidade com extensões e ferramentas voltadas ao desenvolvimento de software.

Para a construção da interface serão utilizadas bibliotecas do ecossistema React Native, responsáveis por fornecer componentes visuais, navegação entre telas e recursos auxiliares para a aplicação. Já o backend será hospedado na plataforma **Render**, responsável por disponibilizar os serviços web e realizar o processamento das informações da aplicação.

### Principais Tecnologias

- React Native
- TypeScript
- Expo Snack
- Visual Studio Code
- Bibliotecas do ecossistema React Native
- Backend hospedado no Render
- APIs Web para comunicação entre aplicativo e servidor

```
┌─────────────┐
│   Usuário   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Aplicativo  │
│ React Native│
└──────┬──────┘
       │ Requisições HTTP
       ▼
┌─────────────┐
│ API Backend │
│   (Render)  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Banco/Dados │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ API Backend │
└──────┬──────┘
       │ Resposta
       ▼
┌─────────────┐
│ Aplicativo  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Usuário   │
└─────────────┘

```

## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software

Para garantir a qualidade do sistema desenvolvido, a equipe adotará como referência algumas subcaracterísticas da norma ISO/IEC 25010, selecionadas de acordo com os objetivos e necessidades do projeto.

### 1. Adequação Funcional – Completude Funcional

O sistema deve disponibilizar todas as funcionalidades necessárias para o gerenciamento de clientes, fornecedores, estoque, ordens de serviço e demais processos do negócio.

**Justificativa:** As funcionalidades implementadas devem atender integralmente aos requisitos definidos para o sistema.

**Métricas:**
- Percentual de requisitos implementados.
- Número de funcionalidades concluídas em relação ao planejamento.
- Quantidade de requisitos pendentes.

### 2. Usabilidade – Operabilidade

A interface deve ser intuitiva e permitir que os usuários realizem suas tarefas de forma simples e eficiente.

**Justificativa:** O sistema será utilizado diariamente para operações administrativas e de controle, exigindo facilidade de uso.

**Métricas:**
- Tempo médio para executar tarefas comuns.
- Quantidade de erros de utilização relatados.
- Índice de satisfação dos usuários durante testes.

### 3. Eficiência de Desempenho – Tempo de Resposta

As telas e operações do sistema devem responder rapidamente às ações dos usuários.

**Justificativa:** A lentidão pode impactar a produtividade e a experiência de uso.

**Métricas:**
- Tempo médio de carregamento das telas.
- Tempo médio de resposta das APIs.
- Quantidade de operações processadas por minuto.

### 4. Confiabilidade – Disponibilidade

O sistema deve permanecer disponível e funcionar corretamente durante sua utilização.

**Justificativa:** A indisponibilidade do sistema pode prejudicar o controle de estoque, atendimento de clientes e gerenciamento dos serviços.

**Métricas:**
- Percentual de disponibilidade do sistema.
- Número de falhas registradas por mês.
- Tempo médio de recuperação após falhas.

### 5. Segurança – Confidencialidade

As informações dos usuários e dos negócios cadastrados devem ser protegidas contra acessos não autorizados.

**Justificativa:** O sistema armazena dados de clientes, prestadores e informações operacionais que exigem proteção.

**Métricas:**
- Quantidade de tentativas de acesso não autorizado detectadas.
- Número de vulnerabilidades identificadas em testes.
- Percentual de usuários autenticados corretamente.

### 6. Manutenibilidade – Modificabilidade

O sistema deve permitir correções e evoluções futuras sem comprometer seu funcionamento.

**Justificativa:** Novas funcionalidades poderão ser adicionadas ao longo do desenvolvimento e após a implantação.

**Métricas:**
- Tempo médio para correção de defeitos.
- Tempo médio para implementação de melhorias.
- Quantidade de erros encontrados após atualizações.
