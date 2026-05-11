# Plano de Testes de Software
Os testes funcionais a serem realizados na aplicação são descritos a seguir.

| **Caso de Teste** 	| **CT01 – Cadastro e Login de clientes e MEIs** 	|
|:---:	|:---:	|
| Requisito Associado 	| **RF-001** - Permitir que o usuário se cadastre como cliente na plataforma. <br> **RF-002** - Permitir que o usuário cadastre seu negócio como MEI/Autônomo. |
| Objetivo do Teste 	| Garantir que tanto clientes quanto prestadores consigam criar contas distintas e logar no sistema. |
| Passos 	| 1. Na tela de login, clique em "Cadastre-se" abaixo do botão de "Entrar" <br> 2. Realizar cadastro completo como Cliente ou Prestador de Serviços <br> 3. Realizar o login como Cliente ou Prestador de Serviços |
| Critério de Êxito | Os dados devem ser salvos e o acesso deve ser permitido via login e senha (conforme RNF-004). |
|  	|  	|
| **Caso de Teste** 	| **CT02 – Gestão de Portfólio de Serviços/Produtos** 	|
| Requisito Associado 	| **RF-003** - Permitir que o prestador de serviço cadastre um produto ou serviço prestado, indicando detalhes. |
| Objetivo do Teste 	| Validar a capacidade do prestador de popular seu catálogo. |
| Passos 	| 1. Faça login como Prestador de Serviços <br> 2. Na Home clique em "Cadastrar Serviço/Produto <br> 3. Preencha os dados do Serviço/Produto <br> 4. Clique em "Cadastrar" |
| Critério de Êxito | O serviço/produto deve aparecer na lista de gerenciamento do prestador. |
|  	|  	|
| **Caso de Teste** 	| **CT03 – Visualização de Serviços/Produtos** 	|
| Requisito Associado 	| **RF-004** - Permitir que os clientes visualizem os prestadores de serviço, assim como os produtos e serviços ofertados. <br> **RF-005** - Permitir que os clientes filtrem serviços e prestadores de serviço de acordo com suas preferências. |
| Objetivo do Teste 	| Verificar se o catálogo está visível e funcional para o cliente. |
| Passos 	| 1. Faça login como Cliente <br> 2. Navegue pelo marketplace procurando por serviços ou produtos <br> 3. Faça uma busca aplicando os filtros desejados |
| Critério de Êxito | A lista deve exibir prestadores reais e filtrar os resultados corretamente conforme a busca. |
|  	|  	|
| **Caso de Teste** 	| **CT04 – Solicitação de Orçamentos e Respostas** 	|
| Requisito Associado 	| **RF-006** - Permitir que o cliente faça uma solicitação de orçamento ou de compra para o prestador de serviços/vendedor. <br> **RF-007** - Permitir que o prestador de serviço consiga visualizar e responder à solicitação de orçamento e compra. |
| Objetivo do Teste 	| Validar o canal de comunicação comercial entre prestadores de serviços e clientes |
| Passos 	| 1. Faça login como Cliente e acesse algum produto ou serviço na página inicial <br> 2. Clique em "Comprar" ou em "Solicitar Orçamento do Serviço" <br> 3. Faça login como Prestador de Serviço <br> 4. Vá em "Solicitações" <br> 5. Selecione a solicitação de orçamento/compra e aceite/rejeite |
| Critério de Êxito | O status da solicitação deve ser atualizado para ambas as partes. |
|  	|  	|
| **Caso de Teste** 	| **CT05 – Histórico e Comprovantes de Pagamento** 	|
| Requisito Associado 	| **RF-008** - Permitir que tanto os clientes quanto os prestadores de serviço visualizem um histórico de vendas/serviços prestados. <br> **RF-009** - Permitir que os cliente anexem os recibos de pagamento ao histórico da venda/contrato. |
| Objetivo do Teste 	| Garantir a rastreabilidade das transações. |
| Passos 	| 1. Faça login como Cliente ou Prestador de Serviços <br> 2. Vá para o "Histórico de transações" e observe os itens <br> 3. Como cliente, selecione um dos itens e clique em "Fazer o upload de comprovante de pagamento" |
| Critério de Êxito | O histórico deve carregar todos os itens passados e o anexo deve ficar disponível para visualização. |
|  	|  	|
| **Caso de Teste** 	| **CT06 – Finalização e Emissão de Documentos PDF** 	|
| Requisito Associado 	| **RF-010** - Permitir que o prestador registre a forma de pagamento usada pelo cliente e emita um recibo por PDF para a finalização do serviço/venda. <br> **RF-020** - Permitir que o prestador de serviços emita os contratos de serviço via PDF. |
| Objetivo do Teste 	| Validar a formalização documental da prestação de serviço. |
| Passos 	| 1. Faça login como Prestador de Serviços <br> 2. Na área de financeiro selecione uma transação concluida, registre como foi pago e clique em "Gerar Recibo" <br> 3. Em "Solicitações de Serviços" selecione um item da lista <br> 4. Depois de analisar, clique em "Gerar Contrato" |
| Critério de Êxito | O sistema deve abrir o visualizador de PDF do celular com os documentos gerados. |
|  	|  	|
| **Caso de Teste** 	| **CT07 – Avaliação Mútua e CRM** 	|
| Requisito Associado 	| **RF-011** - Permitir que tanto os clientes quanto os prestadores de serviço se avaliem após serviços e/ou vendas realizadas. <br> **RF-012** - Permitir que o prestador de serviço classifique seus clientes com etiquetas que auxiliem na gerência do negócio. |
| Objetivo do Teste 	| Testar o sistema de reputação e organização de carteira de clientes. |
| Passos 	| 1. Faça login como Cliente ou Prestador de Serviços <br> 2. Vá para o historico de transações <br> 3. Clique em "Avaliar Serviço/Produto/Cliente" <br> 4. Como Prestador de Serviços, clique em "Adicionar Etiqueta" e selecione uma das opções|
| Critério de Êxito | As notas devem atualizar a média dos perfis e as etiquetas devem ser visíveis na gestão do prestador. |
|  	|  	|
| **Caso de Teste** 	| **CT08 – Gestão de Estoque** 	|
| Requisito Associado 	| **RF-013** - Permitir que o prestador de serviço cadastre o estoque de seu negócio. <br> **RF-014** - Permitir que o prestador de serviço parametrize os alertas de estoque. <br> **RF-015** - Emitir ao prestador de serviço alertas sobre o estoque. <br> **RF-016** - Atualizar automaticamente o estoque do negócio a partir das vendas e serviços realizados. |
| Objetivo do Teste 	| Validar o ciclo completo de controle de insumos. |
| Passos 	| 1. Faça login como Prestador de Serviços <br> 2. Vá em "Negócio" e depois em "Estoque" e "Gerenciar Estoque" <br> 3. Cadastre itens no estoque com quantidade mínima para alerta <br> 4. Realize uma venda de algum item <br> 5. Verifique se o produto saiu do estoque e se atingiu ao minimo selecionado, se o aplicativo disparou o alerta|
| Critério de Êxito | A quantidade deve diminuir sozinha e o alerta deve ser exibido se atingir o limite configurado. |
|  	|  	|
| **Caso de Teste** 	| **CT09 – Gestão Financeira, Relatórios e Investimentos** 	|
| Requisito Associado 	| **RF-017** - Permitir que o prestador gerencie os pagamentos efetuados e recebidos. <br> **RF-018** - Permitir que o prestador insira os dados de investimento e despesas do negócio. <br> **RF-019** - Permitir que o prestador de serviços visualize gráficos de finanças e relatórios do negócio. |
| Objetivo do Teste 	| Validar a saúde financeira e ferramentas de análise do prestador. |
| Passos 	| 1. Faça login como Prestador de Serviços <br> 2. Clique em "Gerenciar" <br> 3. Adicione pagamentos para receber ou despesas |
| Critério de Êxito | Os lançamentos devem ser listados corretamente e o gráfico deve refletir o saldo real (receitas - despesas). |
|  	|  	|
| **Caso de Teste** 	| **CT10 – Logística: Mapa de Atendimento** 	|
| Requisito Associado 	| **RF-021** - Permitir que o prestador de serviços a domicílio visualize um mapa dos clientes com serviços agendados para um sugestão de rota a seguir no atendimento. |
| Objetivo do Teste 	| Validar a integração com geolocalização para prestadores de serviços |
| Passos 	| 1. Faça login como Prestador de Serviços <br> 2. Vá para "Serviços Agendados" e selecione um <br> 3. Clicar na opção "Ver rota de atendimento" |
| Critério de Êxito | O aplicativo deve renderizar um mapa com pinos nos endereços dos clientes agendados. |
