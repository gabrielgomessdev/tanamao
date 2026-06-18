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

Arquivo .sql contendo os scripts de criação das tabelas do banco de dados da aplicação "Tá na Mão!". O arquivo pode ser localizado dentro da pasta src/aplicativo/backend.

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

# Hospedagem

O projeto **Tá na Mão!** possui seu código-fonte armazenado e versionado em um repositório privado do GitHub, permitindo o desenvolvimento colaborativo, controle de versões e gerenciamento das alterações realizadas durante o projeto.

Por se tratar de uma aplicação móvel desenvolvida com React Native, não há hospedagem tradicional em servidor web. Durante o desenvolvimento e testes, a aplicação foi executada localmente utilizando o ambiente Expo, possibilitando a execução em dispositivos físicos e emuladores.

A infraestrutura de dados da aplicação utiliza serviços externos para armazenamento e comunicação com a API.

## Backend

A API da aplicação foi publicada na plataforma Render, responsável por disponibilizar os serviços utilizados pelo aplicativo móvel.

**API Render:** [Acessar API](https://pmv-ads-2026-1-e3-proj-mov-t1-t1grupo4.onrender.com/)

## Repositório

O código-fonte do projeto encontra-se armazenado no GitHub, permitindo:

- Controle de versão do software;
- Trabalho colaborativo entre os integrantes da equipe;
- Registro do histórico de alterações;
- Gerenciamento de issues e funcionalidades.

**Repositório GitHub:** [Acessar repositório](https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t1-t1grupo4)

## Execução da Aplicação

Para executar o projeto localmente, é necessário:

1. Clonar o repositório;
2. Instalar as dependências do projeto;
3. Executar o comando:

```bash
cd src/aplicativo
npx expo start
```

4. Abrir a aplicação utilizando o Expo Go ou um emulador Android/iOS.

# Qualidade de Software

Para garantir a qualidade do sistema desenvolvido, a equipe adotará como referência as características e subcaracterísticas da norma ISO/IEC 25010, selecionadas de acordo com os objetivos e necessidades do projeto.

| Característica | Subcaracterística | Justificativa | Métricas |
|---------------|-------------------|---------------|----------|
| Adequação Funcional | Completude Funcional | Garantir que todas as funcionalidades necessárias para gerenciamento de clientes, fornecedores, estoque, produtos e ordens de serviço sejam implementadas. | Percentual de requisitos implementados; quantidade de funcionalidades concluídas; número de requisitos pendentes. |
| Adequação Funcional | Correção Funcional | Garantir que as funcionalidades produzam resultados corretos e consistentes. | Quantidade de defeitos encontrados; taxa de sucesso nos testes funcionais; número de correções realizadas. |
| Usabilidade | Apropriabilidade Reconhecível | Permitir que os usuários compreendam facilmente a finalidade das funcionalidades disponíveis. | Percentual de usuários que identificam corretamente a função das telas; tempo para localizar funcionalidades. |
| Usabilidade | Operabilidade | Garantir facilidade de utilização do sistema durante as atividades diárias. | Tempo médio para executar tarefas; quantidade de erros de utilização; índice de satisfação dos usuários. |
| Usabilidade | Proteção contra Erros do Usuário | Reduzir a ocorrência de erros por meio de validações e mensagens informativas. | Quantidade de erros evitados por validações; número de formulários enviados com sucesso; quantidade de operações canceladas por erro do usuário. |
| Usabilidade | Acessibilidade | Possibilitar o uso do sistema por usuários com diferentes necessidades e perfis. | Conformidade com diretrizes de acessibilidade; disponibilidade de recursos de apoio; resultados de testes de acessibilidade. |
| Eficiência de Desempenho | Comportamento Temporal | Garantir respostas rápidas durante a utilização do sistema. | Tempo médio de carregamento das telas; tempo médio de resposta das APIs; tempo médio para salvar registros. |
| Eficiência de Desempenho | Utilização de Recursos | Assegurar o uso eficiente dos recursos do dispositivo e do servidor. | Consumo médio de memória; consumo médio de processamento; utilização de rede durante operações. |
| Confiabilidade | Disponibilidade | Garantir que o sistema permaneça acessível quando necessário. | Percentual de disponibilidade; número de interrupções; tempo total de indisponibilidade. |
| Confiabilidade | Recuperabilidade | Permitir a recuperação rápida após falhas ou interrupções. | Tempo médio de recuperação; quantidade de dados recuperados com sucesso; número de falhas recuperadas. |
| Segurança | Confidencialidade | Proteger informações de clientes, fornecedores e usuários contra acessos indevidos. | Número de tentativas de acesso não autorizado; quantidade de vulnerabilidades identificadas; percentual de acessos autenticados com sucesso. |
| Segurança | Integridade | Garantir que os dados armazenados não sejam alterados indevidamente. | Quantidade de inconsistências encontradas; número de falhas de validação; registros de alterações indevidas. |
| Segurança | Autenticidade | Assegurar que os usuários sejam devidamente identificados antes de acessar o sistema. | Taxa de autenticações bem-sucedidas; número de acessos bloqueados; quantidade de tentativas inválidas de login. |
| Manutenibilidade | Modificabilidade | Facilitar correções e evoluções futuras do sistema. | Tempo médio para implementação de melhorias; tempo médio para correção de defeitos; quantidade de erros após atualizações. |
| Manutenibilidade | Testabilidade | Permitir que as funcionalidades sejam verificadas de forma eficiente. | Cobertura de testes; quantidade de testes executados; taxa de aprovação dos testes. |

