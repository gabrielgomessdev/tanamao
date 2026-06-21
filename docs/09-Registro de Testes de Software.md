# Registro de Testes de Software

Registro dos casos de teste de Software da aplicação Ta na Mão!

| **Caso de Teste** 	| **CT01 – Cadastro e Login de clientes e MEIs** 	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-001** - Permitir que o usuário se cadastre como cliente na plataforma. <br> **RF-002** - Permitir que o usuário cadastre seu negócio como MEI/Autônomo. |
|Registro de evidência | Cadastro de Clientes: https://github.com/user-attachments/assets/f4efeafc-4a1a-45e2-9b07-8e9baa3d491c<br>Cadastro de Prestador: https://github.com/user-attachments/assets/fab8d2df-1b87-4292-9a41-8fde8e02e3f0|


| **Caso de Teste** 	| **CT02 – Gestão de Portfólio de Serviços/Produtos**	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-003** - Permitir que o prestador de serviço cadastre um produto ou serviço prestado, indicando detalhes. |
|Registro de evidência | Cadastro de Serviço como Prestador: https://github.com/user-attachments/assets/e605b19d-2683-4c64-87d8-9a9f20ed2503|

| **Caso de Teste** 	| **CT03 – Visualização de Serviços/Produtos**	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-004** - Permitir que os clientes visualizem os prestadores de serviço, assim como os produtos e serviços ofertados. <br> **RF-005** - Permitir que os clientes filtrem serviços e prestadores de serviço de acordo com suas preferências.|
|Registro de evidência | Visualização de Serviços e Produtos: https://github.com/user-attachments/assets/073ed392-c315-41b9-9021-bc97214043de|

| **Caso de Teste** 	| **CT04 – Solicitação de Orçamentos e Respostas**	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-006** - Permitir que o cliente faça uma solicitação de orçamento ou de compra para o prestador de serviços/vendedor. <br> **RF-007** - Permitir que o prestador de serviço consiga visualizar e responder à solicitação de orçamento e compra.|
|Registro de evidência | Solicitação de Orçamento: https://github.com/user-attachments/assets/c9b52173-9188-4b5d-8759-0ac3fafbaefb|

| **Caso de Teste** 	| **CT05 – Histórico e Comprovantes de Pagamento**	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-008** - Permitir que tanto os clientes quanto os prestadores de serviço visualizem um histórico de vendas/serviços prestados. <br> **RF-009** - Permitir que os cliente anexem os recibos de pagamento ao histórico da venda/contrato.|
|Registro de evidência | https://github.com/user-attachments/assets/4d0fe3e4-e575-405a-b671-2d69270163b4|

| **Caso de Teste** 	| **CT06 – Finalização e Emissão de Documentos PDF**	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-010** - Permitir que o prestador registre a forma de pagamento usada pelo cliente e emita um recibo por PDF para a finalização do serviço/venda. <br> **RF-020** - Permitir que o prestador de serviços emita os contratos de serviço via PDF.|
|Registro de evidência | https://github.com/user-attachments/assets/699cd73a-97dc-40bf-b976-f664172cec0d<br> https://github.com/user-attachments/assets/6376c8e0-0241-4352-bb36-aa95715d0ab5|


| **Caso de Teste** 	| **CT08 – Gestão de Estoque**	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-013** - Permitir que o prestador de serviço cadastre o estoque de seu negócio. <br> **RF-014** - Permitir que o prestador de serviço parametrize os alertas de estoque.<br> **RF-015** - Emitir ao prestador de serviço alertas sobre o estoque.<br> **RF-016** - Atualizar automaticamente o estoque do negócio a partir das vendas e serviços realizados. |
|Registro de evidência | https://github.com/user-attachments/assets/abbb8c83-874b-48c1-8599-ce4773324ddc|

| **Caso de Teste** 	| **CT09 – Gestão Financeira, Relatórios e Investimentos**	|
|:---:	|:---:	|
|	Requisito Associado 	| **RF-017** - Permitir que o prestador gerencie os pagamentos efetuados e recebidos. <br> **RF-018** - Permitir que o prestador insira os dados de investimento e despesas do negócio.<br> **RF-019** - Permitir que o prestador de serviços visualize gráficos de finanças e relatórios do negócio.|
|Registro de evidência | https://github.com/user-attachments/assets/381edf92-ef32-4e91-bc7e-0729788813dd|




## Relatório de testes de software

Os casos de testes apresentaram 100% de sucesso, demonstrando que as funcionalidades implementadas satisfizeram os requisitos funcionais e não funcionais estabelecidos para a aplicação. O grupo se preocupou durante todo o processo de desenvolvimento com a entrega de uma aplicação funcional e de fácil uso para todo o tipo de público.

### Possíveis melhorias

Ao longo do desenvolvimento da solução, o grupo discutiu possíveis melhorias que poderiam ser implementadas futuramente com a intenção de deixar a aplicação melhor adequada para o dia a dia e para a realidade do mercado dos microempreendedores e trabalhadores autônomos. As melhorias levantadas foram:

- A adição de um carrinho para que os clientes além de poder favoritar os itens/serviços, possam fazer a compra de mais de um item ou serviço de uma vez
- Implementação de um módulo de pagamento integrado à aplicação (via Pix ou Cartão de Crédito), substituindo a necessidade de registrar as cobranças apenas manualmente;
- Possibilidade de exportar os gráficos e relatórios financeiros em formato de planilha (Excel/CSV) para facilitar o envio dos dados do MEI para a contabilidade;
- Integração com a API do WhatsApp, permitindo que o envio de orçamentos e a comunicação entre prestador e cliente ocorram de forma mais instantânea;


### Conclusão

Conforme apresentado acima, a aplicação demonstrou estabilidade durante a execução dos testes de software, sem presença de erros em funcionalidades críticas para o negócio. No entanto, a equipe levantou possíveis melhorias a serem implementadas na aplicação futuramente para garantir um melhor desempenho, maior automação e retenção de usuários da solução no mercado.

