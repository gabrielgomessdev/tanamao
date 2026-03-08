# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas

Aqui estão as personas para o projeto:
<br/>

**1. Ana Souza, 34 anos — Manicure e designer de unhas**
Ana é autônoma há 6 anos, atende em casa e faz visitas a domicílio. Tem o ensino médio completo e aprendeu a profissão em cursos técnicos. Usa o WhatsApp para agendar clientes e um caderno para anotar pagamentos, mas frequentemente perde o controle de quem está devendo. Seu maior desafio é organizar a agenda, evitar furos de horário e saber no fim do mês quanto realmente lucrou. Quer crescer, mas sente que a bagunça administrativa a impede.

<br/>

**2. Carlos Mendes, 28 anos — Desenvolvedor freelancer**
Carlos é formado em Sistemas de Informação e trabalha remotamente para múltiplos clientes simultaneamente. É organizado com código, mas tem dificuldade em gerir contratos, prazos e cobranças. Já perdeu dinheiro por esquecer de faturar horas trabalhadas e tem receio de situações de inadimplência. Busca uma solução que centralize seus clientes, contratos e financeiro sem precisar de várias ferramentas diferentes.

<br/>

**3. Márcia Oliveira, 45 anos — Doceira e confeiteira**
Márcia tem um pequeno negócio de doces e bolos sob encomenda, registrado como MEI. Compra insumos semanalmente e tem dificuldade em controlar o estoque, o que frequentemente resulta em compras desnecessárias ou falta de ingredientes na hora errada. Usa planilhas básicas, mas não tem familiaridade com tecnologia. Precisa de algo simples, visual e que a avise quando os ingredientes estiverem acabando.

<br/>

**4. Rafael Torres, 38 anos — Eletricista**
Rafael é MEI há 5 anos e presta serviços residenciais e comerciais. Boa parte dos seus clientes está espalhada pela cidade, e ele perde tempo planejando rotas de atendimento. Tem dificuldade em emitir recibos e contratos no local do serviço e já teve problemas com clientes que negaram ter contratado determinado serviço. Quer poder fechar contratos, assinar digitalmente e emitir recibos diretamente pelo celular, além de otimizar seu deslocamento.

<br/>

**5. Juliana Castro, 22 anos — Usuária contratante de serviços**
 Juliana é estudante universitária e mora sozinha pela primeira vez. Frequentemente precisa contratar serviços como diaristas, encanadores e eletricistas, mas não sabe em quem confiar e tem medo de ser cobrada de forma abusiva. Prefere resolver tudo pelo celular, valoriza avaliações de outros usuários e quer transparência no preço antes de fechar qualquer serviço. Representa o lado consumidor do marketplace da plataforma.

<br/>

## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|Profissional autônomo | Cadastrar clientes e visualizar seu histórico de serviços | Ter controle do relacionamento e facilitar atendimentos futuros |
|Profissional autônomo | Classificar clientes por perfil (inadimplente, frequente, rentável) | Priorizar atendimentos e tomar decisões estratégicas |
|Profissional autônomo | Registrar e gerenciar minha agenda de serviços | Não perder compromissos e organizar minha rotina |
|Profissional autônomo | Configurar agendamentos recorrentes | Evitar reagendamentos manuais de serviços fixos |
|Profissional autônomo | Registrar pagamentos e inadimplências | Saber exatamente quanto tenho a receber |
|Profissional autônomo | Emitir recibos e contratos com assinatura digital | Formalizar cobranças e acordos de forma prática |
|Profissional autônomo | Controlar despesas, investimentos e visualizar relatórios financeiros | Entender minha margem de lucro e planejar melhor |
|Profissional autônomo | Gerenciar meu estoque e receber alertas de reposição | Evitar falta de insumos durante os atendimentos |
|Profissional autônomo | Visualizar relatórios de rentabilidade e horários mais lucrativos | Focar esforços onde o retorno é maior |
|Profissional autônomo | Cadastrar meus serviços no marketplace da plataforma | Atrair novos clientes além da minha rede atual |
|Profissional autônomo | Criar programas de pontos e cupons para clientes | Fidelizar e reativar clientes inativos |
|Profissional autônomo | Visualizar no mapa a localização dos meus clientes | Planejar a rota mais econômica para atendimentos a domicílio |
|Cliente contratante	  | Buscar e contratar profissionais disponíveis na minha região | Encontrar serviços de confiança de forma rápida |
|Cliente contratante	  | Visualizar avaliações e preços antes de contratar | Tomar decisões seguras e sem surpresas na cobrança |
|Cliente contratante	  | Acumular pontos a cada serviço contratado | Obter descontos em contratações futuras |


## Modelagem do Processo de Negócio 

### Análise da Situação Atual

Apresente aqui os problemas existentes que viabilizam sua proposta. Apresente o modelo do sistema como ele funciona hoje. Caso sua proposta seja inovadora e não existam processos claramente definidos, apresente como as tarefas que o seu sistema pretende implementar são executadas atualmente, mesmo que não se utilize tecnologia computacional. 

### Descrição Geral da Proposta

Apresente aqui uma descrição da sua proposta abordando seus limites e suas ligações com as estratégias e objetivos do negócio. Apresente aqui as oportunidades de melhorias.

### Processo 1 – NOME DO PROCESSO

Apresente aqui o nome e as oportunidades de melhorias para o processo 1. Em seguida, apresente o modelo do processo 1, descrito no padrão BPMN. 

![Processo 1](img/02-bpmn-proc1.png)

### Processo 2 – NOME DO PROCESSO

Apresente aqui o nome e as oportunidades de melhorias para o processo 2. Em seguida, apresente o modelo do processo 2, descrito no padrão BPMN.

![Processo 2](img/02-bpmn-proc2.png)

## Indicadores de Desempenho

Apresente aqui os principais indicadores de desempenho e algumas metas para o processo. Atenção: as informações necessárias para gerar os indicadores devem estar contempladas no diagrama de classe. Colocar no mínimo 5 indicadores. 

Usar o seguinte modelo: 

![Indicadores de Desempenho](img/02-indic-desemp.png)
Obs.: todas as informações para gerar os indicadores devem estar no diagrama de classe a ser apresentado a posteriori. 

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001| Permitir que o usuário se cadastre como cliente na plataforma | ALTA | 
|RF-002| Permitir que o usuário cadastre seu negócio como MEI/Autônomo | ALTA |
|RF-003| Permitir que o prestador de serviço cadastre um produto ou serviço prestado, indicando detalhes | ALTA |
|RF-004| Permitir que os clientes visualizem os prestadores de serviço, assim como os produtos e serviços ofertados | ALTA |
|RF-005| Permitir que os clientes filtrem serviços e prestadores de serviço de acordo com suas preferências | MÉDIA |
|RF-006| Permitir que o cliente faça uma solicitação de orçamento ou de compra para o prestador de serviços/vendedor | ALTA |
|RF-007| Permitir que o prestador de serviço consiga visualizar e responder à solicitação de orçamento e compra | ALTA |
|RF-008| Permitir que tanto os clientes quanto os prestadores de serviço visualizem um histórico de vendas/serviços prestados | MÉDIA |
|RF-009| Permitir que os cliente anexem os recibos de pagamento ao histórico da venda/contrato | BAIXA |
|RF-010| Permitir que o prestador registre a forma de pagamento usada pelo cliente e emita um recibo por PDF para a finalização do serviço/venda | ALTA |
|RF-011| Permitir que tanto os clientes quanto os prestadores de serviço se avaliem após serviços e/ou vendas realizadas | BAIXA |
|RF-012| Permitir que o prestador de serviço classifique seus clientes com etiquetas que auxiliem na gerência do negócio | BAIXA |
|RF-013| Permitir que o prestador de serviço cadastre o estoque de seu negócio | ALTA |
|RF-014| Permitir que o prestador de serviço parametrize os alertas de estoque | MÉDIA |
|RF-015| Emitir ao prestador de serviço alertas sobre o estoque | MÉDIA |
|RF-016| Atualizar automaticamente o estoque do negócio a partir das vendas e serviços realizados | ALTA |
|RF-017| Permitir que o prestador gerencie os pagamentos efetuados e recebidos | ALTA |
|RF-018| Permitir que o prestador insira os dados de investimento e despesas do negócio | MÉDIA |
|RF-019| Permitir que o prestador de serviços visualize gráficos de finanças e relatórios do negócio | BAIXO |
|RF-020| Permitir que o prestador de serviços emita os contratos de serviço via PDF | MÉDIA |
|RF-021| Permitir que o prestador de serviços a domicílio visualize um mapa dos clientes com serviços agendados para um sugestão de rota a seguir no atendimento | BAIXA |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001| O sistema deve ser responsivo para rodar em diferentes telas de dispositivos móveis | MÉDIA | 
|RNF-002| O sistema deve processar requisições do usuário em no máximo 3s, em condições normais de uso |  BAIXA |
|RNF-003| O sistema deve armazenar dados pessoais e empresariais de forma segura, adotando criptografia e seguindo as diretrizes da LGPD | ALTA |
|RNF-004| O sistema deve exigir autenticação por meio de login e senha para acesso às funcionalidades que não sejam de cadastro de usuário | ALTA |
|RNF-005| A interface do sistema deve ser intuitiva e permitir que usuários realizem as operações sem dificuldades e sem a ajuda de terceiros | ALTA |
|RNF-006| O sistema deve estar disponível 99% do tempo | ALTA |
|RNF-007| O sistema deve seguir boas práticas de acessibilidade | ALTA |
|RNF-008| O sistema deve exibir mensagens de erro claras e amigáveis ao usuário | ALTA |


## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |
|03| A solução deve ser desenvolvida em React Native       |
|04| O sistema deve atender às regras definidas no documento de requisitos |
|05| O desenvolvimento será realizado com as ferramentas indicadas pela instituição |


## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Casos de Uso”.

> **Links Úteis**:
> - [Criando Casos de Uso](https://www.ibm.com/docs/pt-br/elm/6.0?topic=requirements-creating-use-cases)
> - [Como Criar Diagrama de Caso de Uso: Tutorial Passo a Passo](https://gitmind.com/pt/fazer-diagrama-de-caso-uso.html/)
> - [Lucidchart](https://www.lucidchart.com/)
> - [Astah](https://astah.net/)
> - [Diagrams](https://app.diagrams.net/)

# Matriz de Rastreabilidade

A matriz de rastreabilidade é uma ferramenta usada para facilitar a visualização dos relacionamento entre requisitos e outros artefatos ou objetos, permitindo a rastreabilidade entre os requisitos e os objetivos de negócio. 

A matriz deve contemplar todos os elementos relevantes que fazem parte do sistema, conforme a figura meramente ilustrativa apresentada a seguir.

![Exemplo de matriz de rastreabilidade](img/02-matriz-rastreabilidade.png)

> **Links Úteis**:
> - [Artigo Engenharia de Software 13 - Rastreabilidade](https://www.devmedia.com.br/artigo-engenharia-de-software-13-rastreabilidade/12822/)
> - [Verificação da rastreabilidade de requisitos usando a integração do IBM Rational RequisitePro e do IBM ClearQuest Test Manager](https://developer.ibm.com/br/tutorials/requirementstraceabilityverificationusingrrpandcctm/)
> - [IBM Engineering Lifecycle Optimization – Publishing](https://www.ibm.com/br-pt/products/engineering-lifecycle-optimization/publishing/)


# Gerenciamento de Projeto

O gerenciamento do projeto foi organizado em três aspectos principais: gerenciamento de tempo, gerenciamento de equipe e gestão de orçamento, apresentados a seguir.

## Gerenciamento de Tempo

Para o gerenciamento de tempo do projeto, foi realizada a definição das tarefas, suas dependências e o período estimado para a execução de cada atividade.

Inicialmente, as atividades foram estruturadas e organizadas em etapas, permitindo visualizar a sequência lógica de execução do projeto. Em seguida, foi elaborado o cronograma utilizando o Gráfico de Gantt, que apresenta visualmente as atividades planejadas, suas datas de início e término e a duração estimada de cada tarefa.

A figura a seguir apresenta o diagrama de atividades do projeto e o cronograma planejado.

![Gráfico de Gantt](img/02-grafico-gantt.jpg)

## Gerenciamento de Equipe

![Simple Project Timeline](img/CronogramaGerenciamentoEquipe.jpg)
## Gestão de Orçamento

### Custos de Recursos Humanos (Auxílios/Bolsas)

![Custos de Recursos Humanos](img/RecursosHumanos.png)

*Observação: Os valores representam possíveis bolsas de estudo/iniciação científica ou auxílio para os estudantes envolvidos no projeto.*

### Infraestrutura Tecnológica (Serviços em Nuvem e Ferramentas)

![Infraestrutura Tecnológica](img/InfraestruturaTecnologica.png)

### Equipamentos

![Equipamentos](img/Equipamentos.png)

*Observação: Considera-se que os alunos utilizarão seus próprios notebooks/computadores para desenvolvimento.*

### Software e Licenças

![Infraestrutura Tecnológica](img/SoftwareElicenças.png)

### Software e Licenças

![Infraestrutura Tecnológica](img/OutrosCustos.png)

### Resumo de Custos

![Infraestrutura Tecnológica](img/ResumoDeCustos.png)

## Observações Importantes

- O projeto prevê o desenvolvimento para aplicações móveis (Android e iOS).
- O prazo estimado para conclusão do projeto é de **5 meses**.
- Será considerado o uso de **serviços em nuvem com planos gratuitos**, sempre que possível.
- O projeto será realizado **de forma remota**, sem necessidade de encontros presenciais.
