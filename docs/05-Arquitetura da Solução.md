# Arquitetura da Solução

## Diagrama de Classes

O Diagrama de Classes referente ao Software "Tá na mão!" pode ser visualizado abaixo:

![Diagrama de Classes](img/Diagrama%20de%20Classes%20-%20T%C3%A1%20na%20M%C3%A3o!.png)


## Modelo ER

![Modelo de Entidade de Relacionamento](img/Modelo%20Entidade-Relacionamento%20-%20T%C3%A1%20na%20M%C3%A3o!.drawio.png)


## Esquema Relacional

![Esquema Relacional](img/Esquema%20Relacional%20-%20T%C3%A1%20na%20M%C3%A3o!.png)


## Modelo Físico

[Banco de Dados](src/bd/bd_tanamao.sql)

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

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
