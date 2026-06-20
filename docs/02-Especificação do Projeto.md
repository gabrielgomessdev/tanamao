# Especificações do Projeto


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
|Pessoa interessada em contratar serviços | Me cadastrar na plataforma como cliente | Acessar prestadores disponíveis e solicitar serviços de forma prática e segura |
|Profissional autônomo | Cadastrar meu negócio na plataforma como MEI/Autônomo | Divulgar meus serviços e gerenciar minha operação em um único ambiente digital |
|Profissional autônomo | Cadastrar clientes e visualizar seu histórico de serviços | Ter controle do relacionamento e facilitar atendimentos futuros |
|Profissional autônomo | Classificar clientes por perfil (inadimplente, frequente, rentável) | Priorizar atendimentos e tomar decisões estratégicas |
|Profissional autônomo | Registrar e gerenciar minha agenda de serviços | Não perder compromissos e organizar minha rotina |
|Profissional autônomo | Configurar agendamentos recorrentes | Evitar reagendamentos manuais de serviços fixos |
|Profissional autônomo | Registrar pagamentos e inadimplências | Saber exatamente quanto tenho a receber |
|Profissional autônomo | Emitir recibos e contratos com assinatura digital | Formalizar cobranças e acordos de forma prática |
|Profissional autônomo | Controlar despesas, investimentos e visualizar relatórios financeiros | Entender minha margem de lucro e planejar melhor |
|Profissional autônomo | Gerenciar meu estoque e receber alertas de reposição | Evitar falta de insumos durante os atendimentos |
|Profissional autônomo | Ter o estoque atualizado automaticamente a cada venda ou serviço concluído | Evitar retrabalho e manter o controle de insumos em tempo real |
|Profissional autônomo | Visualizar o histórico completo de serviços e vendas realizados | Acompanhar meu desempenho e ter registro organizado das transações |
|Profissional autônomo | Visualizar relatórios de rentabilidade e horários mais lucrativos | Focar esforços onde o retorno é maior |
|Profissional autônomo | Cadastrar meus serviços no marketplace da plataforma | Atrair novos clientes além da minha rede atual |
|Profissional autônomo | Criar programas de pontos e cupons para clientes | Fidelizar e reativar clientes inativos |
|Profissional autônomo | Visualizar no mapa a localização dos meus clientes | Planejar a rota mais econômica para atendimentos a domicílio |
|Cliente contratante | Buscar e contratar profissionais disponíveis na minha região | Encontrar serviços de confiança de forma rápida |
|Cliente contratante | Visualizar avaliações e preços antes de contratar | Tomar decisões seguras e sem surpresas na cobrança |
|Cliente contratante | Anexar o comprovante de pagamento ao histórico do pedido | Ter registro organizado das minhas contratações |
|Cliente contratante | Acumular pontos a cada serviço contratado | Obter descontos em contratações futuras |

<br>

## Modelagem do Processo de Negócio 

### Análise da Situação Atual

Atualmente, a contratação de serviços e a venda de produtos por pequenos negócios e profissionais autônomos são realizadas, em grande parte, de forma manual e descentralizada. Clientes utilizam aplicativos de mensagens ou redes sociais para encontrar prestadores ou comprar produtos, enquanto os responsáveis pelos negócios organizam suas atividades por meio de anotações, cadernos ou planilhas simples.

Muitas pequenas lojas não utilizam sistemas para registrar vendas, controlar estoque ou gerenciar o financeiro, o que gera diversos problemas, como:

- Falta de controle sobre vendas realizadas;
- Desorganização no estoque de produtos;
- Comunicação ineficiente com clientes;
- Ausência de registro formal de serviços e pagamentos;
- Falta de controle financeiro do negócio;
- Perda de informações importantes e retrabalho.

Nesse cenário, os processos ocorrem de forma informal: o cliente entra em contato, negocia diretamente, realiza a compra ou solicita o serviço, e o registro dessas atividades muitas vezes não é feito ou é feito de forma manual, dificultando o controle e a gestão do negócio.


### Descrição Geral da Proposta

A proposta consiste no desenvolvimento de um sistema que tem como objetivo conectar clientes a prestadores de serviços e também permitir que pequenos negócios gerenciem a venda de produtos e suas operações em uma plataforma digital integrada.

O sistema permitirá:

- Busca de prestadores de serviços e produtos disponíveis;
- Solicitação e acompanhamento de serviços;
- Registro e controle de vendas de produtos;
- Controle de estoque;
- Gestão financeira do negócio;
- Emissão de recibos;
- Avaliação entre clientes e prestadores/vendedores.

A solução busca melhorar a organização, aumentar a eficiência e proporcionar maior controle sobre as atividades, contribuindo para a profissionalização de serviços e pequenos comércios.

**Limites da proposta:**
- Dependência do uso correto da plataforma pelos usuários;
- Não substitui sistemas contábeis formais;
- Foco em pequenos negócios e prestadores locais.

**Oportunidades de melhoria:**
- Centralização das informações em um único sistema;
- Melhor controle de vendas e estoque;
- Redução de erros e falhas de comunicação;
- Maior controle financeiro;
- Melhoria na experiência do cliente;
- Apoio na tomada de decisões com base em dados.


## Processo 1 – Venda, solicitação e atendimento de serviço

### Oportunidades de melhoria

O processo de solicitação e atendimento de serviços apresenta pontos que podem ser aprimorados para aumentar a eficiência e a experiência do usuário:

- Automatização do fluxo de solicitação e resposta entre cliente e prestador;
- Melhoria na comunicação;
- Controle mais eficiente do andamento da solicitação;
- Registro estruturado de pagamentos e emissão de recibos;
- Maior transparência no status do atendimento.


### Modelo do Processo 1 

O processo se inicia com a necessidade do cliente e percorre todo o ciclo até a finalização do atendimento:

1. **Evento de início**: Cliente identifica a necessidade de um serviço;
2. **Atividade**: Acessar a aplicação;
3. **Gateway**: Já é usuário?  
   - **Não** → Realizar cadastro;  
   - **Sim** → Acessar com credenciais;

4. **Atividade**: Buscar prestador de serviço disponível;
5. **Atividade**: Solicitar uma compra ou orçamento;

**Interação com o prestador:**

6. **Atividade (prestador)**: Visualizar solicitação;
7. **Gateway**: Solicitação será atendida?  
   - **Não** → Sistema envia notificação de recusa ao cliente → Encerramento;  
   - **Sim** → Enviar notificação de aceite;

8. **Evento intermediário**: Tempo de atendimento da demanda;
9. **Atividade**: Confirmar conclusão da solicitação;
10. **Atividade**: Confirmar pagamento;
11. **Atividade**: Confirmar recebimento do pagamento;

**Pós-pagamento:**

12. **Atividade**: Emissão de recibo;
13. **Atividade**: Disponibilização do recibo ao cliente;

**Avaliações:**

14. **Gateway**: Avaliar prestador?  
   - **Sim** → Cliente avalia prestador;

15. **Gateway**: Avaliar cliente?  
   - **Sim** → Prestador avalia cliente;

16. **Evento de fim**: Atendimento finalizado.

![Processo 1](img/Processo1.svg)


##  Processo 2 – Gerenciamento de negócio

### Oportunidades de melhoria

O processo de gereciamento do negócio na plataforma pode ser aprimorado com:

- Maior flexibilidade no preenchimento das informações do negócio;
- Possibilidade de atualização contínua dos dados;
- Interface intuitiva para facilitar o cadastro;
- Redução de erros por meio de validação de dados;
- Centralização das informações do negócio em um único sistema;
- Agilidade na preparação do ambiente para uso da plataforma.


### Modelo do Processo 2 

O processo representa a preparação do prestador para utilizar o sistema:

1. **Evento de início**: Prestador identifica a necessidade de gerenciar a gestão do negócio;
2. **Atividade**: Acessar a aplicação;
3. **Gateway**: Já é usuário?  
   - **Não** → Realizar cadastro;  
   - **Sim** → Acessar com credenciais válidas;

4. **Atividade**: Acessar o sistema;

**Configuração do negócio:**

Após o acesso, o prestador pode realizar diferentes ações em qualquer ordem e a qualquer momento:

- Inserir dados financeiros do negócio;
- Inserir dados de estoque;
- Cadastrar produtos e serviços;

5. **Evento de fim**: Negócio pronto para ser gerenciado pelo aplicativo.

![Processo 2](img/Processo2.svg)


## Indicadores de Desempenho

Os indicadores de desempenho a seguir foram definidos com base nos processos de negócio mapeados para a aplicação e estão diretamente relacionados às entidades e atributos presentes no modelo de dados do sistema. As perspectivas adotadas seguem a abordagem do Balanced Scorecard (BSC), que avalia o desempenho sob quatro dimensões: Financeira, Clientes, Processos Internos e Aprendizado e Crescimento.

| Indicador | Objetivos | Descrição | Cálculo | Fonte de dados | Perspectiva |
|-----------|-----------|-----------|---------|----------------|-------------|
| Taxa de conversão de solicitações | Avaliar a efetividade do prestador em aceitar e atender as demandas recebidas pelos clientes | Mede o percentual de solicitações recebidas que evoluem para os status "em atendimento" ou "finalizado" | (solicitações aceitas / total de solicitações recebidas) × 100 | Tabela Solicitacao (campo: status) | Processos Internos |
| Tempo médio de resposta ao cliente | Melhorar a agilidade no atendimento e a experiência do cliente na plataforma | Mede o intervalo médio de tempo entre o registro da solicitação pelo cliente e a primeira resposta do prestador | Σ (data de resposta − data do pedido) / total de solicitações respondidas | Tabela Solicitacao (campos: datapedido, dataentrega, status) | Clientes |
| Índice de inadimplência | Monitorar a saúde financeira do negócio e a eficácia do controle de cobranças | Mede o percentual de serviços e vendas finalizados em que o pagamento não foi confirmado | (serviços finalizados com pagamento pendente / total de serviços finalizados) × 100 | Tabela Solicitacao (status) e Tabela Pagamento (status_pagamento) | Financeira |
| Avaliação média do prestador | Acompanhar o nível de satisfação dos clientes e a reputação do profissional no marketplace | Mede a nota média atribuída pelos clientes ao prestador após cada serviço ou venda concluídos | Σ (notas recebidas) / total de avaliações registradas | Tabela Avaliacao (campo: nota) | Clientes |
| Giro de estoque | Manter controle sobre os insumos cadastrados e evitar rupturas ou excessos no estoque | Mede a frequência com que os itens do estoque são renovados no período | quantidade de itens com movimentação de saída no período / estoque médio do período | Tabela ItemEstoque (campos: quantidade_atual, quantidade_minima) e registros de movimentação | Processos Internos |
| Margem de lucro operacional | Oferecer ao prestador uma visão clara da rentabilidade do negócio com base nos dados registrados | Mede o percentual de lucro obtido após a dedução das despesas e investimentos registrados na plataforma | ((total de receitas − total de despesas) / total de receitas) × 100 | Tabela Financeiro (campos: valor_receita, valor_despesa, tipo_lancamento) | Financeira |
| Taxa de retenção de clientes | Avaliar o nível de fidelização dos clientes e a recorrência de contratações na plataforma | Mede o percentual de clientes que retornam para realizar novas solicitações ao mesmo prestador | (clientes com mais de 1 solicitação no período / total de clientes únicos no período) × 100 | Tabela Solicitacao (campos: id_cliente, datapedido) | Aprendizado e Crescimento |

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade | Implementação |
|------|-----------------------------------------|----|-------|
|RF-001| Permitir que o usuário se cadastre como cliente na plataforma | ALTA | Implementado |
|RF-002| Permitir que o usuário cadastre seu negócio como MEI/Autônomo | ALTA | Implementado |
|RF-003| Permitir que o prestador de serviço cadastre um produto ou serviço prestado, indicando detalhes | ALTA | Implementado |
|RF-004| Permitir que os clientes visualizem os prestadores de serviço, assim como os produtos e serviços ofertados | ALTA | Implementado |
|RF-005| Permitir que os clientes filtrem serviços e prestadores de serviço de acordo com suas preferências | BAIXA | Implementado |
|RF-006| Permitir que o cliente faça uma solicitação de orçamento ou de compra para o prestador de serviços/vendedor | ALTA | Implementado |
|RF-007| Permitir que o prestador de serviço consiga visualizar e responder à solicitação de orçamento e compra | ALTA | Implementado |
|RF-008| Permitir que tanto os clientes quanto os prestadores de serviço visualizem um histórico de vendas/serviços prestados | MÉDIA | Implementado |
|RF-009| Permitir que os cliente anexem os recibos de pagamento ao histórico da venda/contrato | BAIXA | Versão futura |
|RF-010| Permitir que o prestador registre a forma de pagamento usada pelo cliente e emita um recibo por PDF para a finalização do serviço/venda | ALTA | Implementado |
|RF-011| Permitir que tanto os clientes quanto os prestadores de serviço se avaliem após serviços e/ou vendas realizadas | BAIXA | Implementado |
|RF-012| Permitir que o prestador de serviço classifique seus clientes com etiquetas que auxiliem na gerência do negócio | BAIXA | Implementado |
|RF-013| Permitir que o prestador de serviço cadastre o estoque de seu negócio | ALTA | Implementado |
|RF-014| Permitir que o prestador de serviço parametrize os alertas de estoque | MÉDIA | Versão futura |
|RF-015| Emitir ao prestador de serviço alertas sobre o estoque | MÉDIA | Versão futura |
|RF-016| Atualizar automaticamente o estoque do negócio a partir das vendas e serviços realizados | MÉDIA | Implementado |
|RF-017| Permitir que o prestador gerencie os pagamentos efetuados e recebidos | MÉDIA | Implementado |
|RF-018| Permitir que o prestador insira os dados de investimento e despesas do negócio | MÉDIA | Implementado |
|RF-019| Permitir que o prestador de serviços visualize gráficos de finanças e relatórios do negócio | MÉDIA | Implementado |
|RF-020| Permitir que o prestador de serviços emita os contratos de serviço via PDF | MÉDIA | Versão futura |
|RF-021| Permitir que o prestador de serviços a domicílio visualize um mapa dos clientes com serviços agendados para um sugestão de rota a seguir no atendimento | BAIXA | Versão futura |

#### Priorização de Requisitos
A definição da priorização de requisitos foi realizada com toda a equipe através da abordagem da escala de três niveis. Com a montagem do diagrama abaixo, foi possível perceber os requisitos que caracterizam o sistema, classificados com alta prioridade, as funcionalidades complementares que são desejáveis e as funcionalidades de último grau de urgência na implementação.

<img src="img/Priorização - Escala de Três Níveis.png">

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

### Fluxo 1 - Processo de Venda
<img src="img/DiagramaCasodeUso1.png" width="80%">

### Fluxo 2 - Gerenciamento do Negócio
<img src="img/DiagramaCasodeUso2.png">


# Matriz de Rastreabilidade
![Matriz de Rastreabilidade](img/MATRIZ_pages-to-jpg-0001.png)
Observação: Visando a redução da tabela para facilitar a leitura, os requisitos não funcionais foram selecionados pelo time de analistas responsável de acordo com sua relevância para as relações estabelecidas.

#### Legenda da Matriz de Rastreabilidade

| Sigla | Significado |
|------|-------------|
| **RF** | Requisito Funcional |
| **RNF** | Requisito Não Funcional |
| **DCU** | Diagrama de Caso de Uso |
| **Stakeholders** | Partes interessadas no sistema |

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
