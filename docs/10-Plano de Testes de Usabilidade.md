# Plano de Testes de Usabilidade

Testes de usabilidade possuem relação com a experiência do usuário em utilizar a aplicação "Tá na mão!", visando verificar o seu funcionamento por meio da observação de profissionais autônomos e clientes. Com esta técnica é possível controlar se a aplicação atende aos requisitos de gestão e marketplace, certificando a qualidade da interface.

Através da observação dos testes realizados é possível identificar diferentes comportamentos e reações dos participantes (MEIs e Clientes) diante das diferentes telas navegadas da aplicação. Mediante dados coletados e métricas é feito uma análise dos resultados com o intuito de identificar melhorias na gestão de estoque, finanças e contratação de serviços.

Para este projeto será realizado o modelo de testes remoto e moderado com observação da execução das tarefas realizadas pelos participantes por meio da ferramenta Lookback ou Google Meet.

# 1. Objetivos

Os seguintes objetivos foram definidos com a finalidade de possibilitar uma experiência positiva do usuário:

> - A aplicação deve possibilitar que o MEI gerencie seu negócio (estoque e finanças) de maneira intuitiva;
> - As telas de marketplace devem permitir que o cliente encontre e solicite serviços de modo prático;
> - A aplicação deve disponibilizar meios para que a formalização (PDFs e Recibos) seja factível e rápida.

Questionamentos a serem respondidos:

> - Prestadores com baixa afinidade tecnológica conseguem cadastrar produtos e gerenciar estoque sem auxílio?
> - Clientes conseguem filtrar e solicitar orçamentos em menos de 3 minutos?
> - Os usuários compreendem a diferença entre os perfis de "Cliente" e "MEI/Autônomo" no cadastro?
> - Existem obstáculos na visualização de relatórios financeiros em telas menores?

# 2. Método e modelo utilizado

Foi definido para aplicação dos testes o modelo remoto e moderado. Os usuários devem acessar a aplicação de seus próprios dispositivos móveis, simulando o uso cotidiano em seus locais de trabalho ou residências.

Este modelo proporciona testar a aplicação em um ambiente natural para o autônomo, não interfere na velocidade do desenvolvimento e valida a responsividade (RNF-001) em diversos modelos de smartphones.

# 3. Participantes

Serão selecionados usuários para os testes de acordo com os perfis de público-alvo estabelecidos para a aplicação:

> - **Perfil 1 (Prestador com baixa afinidade tecnológica)**: Focado em organização de agenda e estoque, habituado a controles manuais ou em papel.
> - **Perfil 2 (Prestador em campo)**: Atua com serviços externos e necessita de mobilidade para consulta de rotas e emissão de documentos no local do atendimento.
> - **Perfil 3 (Profissional Freelancer)**: Usuário com maior afinidade tecnológica que busca ferramentas de gestão financeira e administrativa robustas.
> - **Perfil 4 (Cliente Contratante)**: Usuário final habituado ao uso de aplicativos para busca, comparação e contratação de serviços.

Características gerais:
> - Pessoas entre 18 e 70 anos;
> - Profissionais autônomos e consumidores de serviços;
> - Possuem smartphone Android ou iOS com conexão estável à internet;
> - Possuem e-mail válido.

# 4. Procedimento

## Métodos de coleta de dados
> - Envio dos links de acesso (Expo Go) e orientações aos participantes;
> - Inicialização das ferramentas de gravação;
> - Recepção e esclarecimentos sobre a LGPD e privacidade;
> - Execução das Tarefas Testes (Etapa 1 - Funcionalidades essenciais);
> - Execução dos Cenários Testes (Etapa 2 - Simulação de rotina);
> - Debriefing: Entrevista final sobre percepção de navegação da aplicação e facilidade.

# 5. Tarefas Testes

| **Caso de Teste** 	| **CTU-01 – Cadastro de Usuário (Cliente/MEI)** 	|
|:---:	|:---:	|
|	Perfil 	| Todos |
| Objetivo do Teste 	| Verificar se o fluxo de escolha de perfil é claro |
| Ações necessárias 	| - Abrir o app <br> - Clicar em "Cadastre-se" <br> - Preencher dados e selecionar tipo de conta <br> - Clicar em "Cadastrar" |

| **Caso de Teste** 	| **CTU-02 – Cadastro de Produtos e/ou Serviços (MEI)** 	|
|:---:	|:---:	|
|	Perfil 	| Usuário MEI |
| Objetivo do Teste 	| Validar a facilidade de popular o catálogo de serviços |
| Ações necessárias 	| - Fazer Login como MEI <br> - Acessar "Gerenciamento" <br> - Clicar em "Cadastrar Serviço/Produto" <br> - Preencher detalhes e valor |

| **Caso de Teste** 	| **CTU-03 – Busca e Filtro no Marketplace (Cliente)** 	|
|:---:	|:---:	|
|	Perfil 	| Usuário Cliente |
| Objetivo do Teste 	| Testar a eficiência da busca por profissionais |
| Ações necessárias 	| - Login como Cliente <br> - Na Home, usar a barra de busca por uma categoria <br> - Aplicar um filtro de preço ou avaliação |

| **Caso de Teste** 	| **CTU-04 – Gestão de Estoque e Alertas** 	|
|:---:	|:---:	|
|	Perfil 	| Usuário MEI |
| Objetivo do Teste 	| Verificar parametrização de avisos de insumos |
| Ações necessárias 	| - Acessar "Estoque" Logado como Prestador de Serviços <br> - Clicar em "Gerenciar Estoque" <br> - Adicionar item <br> - Definir quantidade mínima para alerta e salvar |

| **Caso de Teste** 	| **CTU-05 – Registro Financeiro** 	|
|:---:	|:---:	|
|	Perfil 	| Usuário MEI |
| Objetivo do Teste 	| Validar inclusão de despesas/investimentos |
| Ações necessárias 	| - Acessar "Financeiro" <br> - Clicar em "Nova Movimentação" <br> - Registrar uma despesa e verificar o saldo |

# 6. Cenários Testes

| **Cenário de Teste** 	| **CTU-06 – A "Doceira" Organizando Insumos** 	|
|:---:	|:---:	|
|	Perfil 	| Prestador de Serviço (MEI) |
| Objetivo do Teste 	| Validar fluxo completo de estoque e alertas |
| Cenário	| Você é uma doceira e acabou de comprar 10kg de farinha. Você precisa registrar essa entrada no app e configurar para que o sistema te avise quando restar apenas 2kg, evitando que você fique sem material para as encomendas. |

| **Cenário de Teste** 	| **CTU-07 – Contratação de Eletricista de Emergência** 	|
|:---:	|:---:	|
|	Perfil 	| Cliente |
| Objetivo do Teste 	| Analisar marketplace e solicitação de orçamento |
| Cenário 	| Houve um curto-circuito na sua casa. Você precisa encontrar um eletricista bem avaliado próximo à sua região, verificar o preço médio do serviço dele e enviar uma solicitação de orçamento urgente pelo aplicativo. |

| **Cenário de Teste** 	| **CTU-08 – Formalização de Atendimento e Recibo** 	|
|:---:	|:---:	|
|	Perfil 	| Prestador de Serviço (MEI) |
| Objetivo do Teste 	| Testar geração de PDF e conclusão de serviço |
| Cenário 	| Você acabou de finalizar um reparo elétrico. O cliente pagou via PIX. Você deve marcar o serviço como concluído no app, registrar o pagamento e gerar um recibo em PDF para enviar ao cliente via WhatsApp. |

| **Cenário de Teste** 	| **CTU-09 – Análise de Lucratividade Mensal** 	|
|:---:	|:---:	|
|	Perfil 	| Prestador de Serviço (Freelancer) |
| Objetivo do Teste 	| Validar relatórios e gráficos financeiros |
| Cenário 	| É fim de mês e você quer saber se seus projetos de software deram lucro após descontar as licenças de ferramentas pagas. Você deve acessar a área financeira, filtrar o período do mês atual e analisar o gráfico de receitas vs despesas. |

# 7. Análise dos dados

| **Usuário**   | **Resposta emocional**   | **Execução**  | **Tempo (seg)**  |  **Ações/Cliques**  | **Cometeu erro?** | **Se recuperou?**  | **Observações** | 
| :--------: | :--------: |  :--------: |  :--------: | :--------: | :--------: | :--------: | :--------: |
| Usuario01  | -------- |  -------- |  -------- | -------- | -------- | -------- | -------- |
| Usuario02  | -------- |  -------- |  -------- | -------- | -------- | -------- | -------- |
| Usuario03  | -------- |  -------- |  -------- | -------- | -------- | -------- | -------- |
| Usuario04  | -------- |  -------- |  -------- | -------- | -------- | -------- | -------- |

**Legenda de preenchimento:**
> - **Resposta emocional**: confuso, confiante, neutro, satisfeito, insatisfeito ou estressado;
> - **Execução**: concluiu ou não concluiu a tarefa;
> - **Tempo**: segundos utilizados;
> - **Ações**: contagem de cliques/interações;
> - **Cometeu erro?**: sim ou não;
> - **Se recuperou?**: sim, não ou n/a.
