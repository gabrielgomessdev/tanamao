
CREATE TABLE Usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150),
    email VARCHAR(150),
    senha VARCHAR(255),
    telefone VARCHAR(20),
    foto_perfil TEXT,
    avaliacao_media FLOAT,
    data_cadastro TIMESTAMP,
    ativo BOOLEAN
);


CREATE TABLE Cliente (
    id_cliente INT PRIMARY KEY,
    cpf VARCHAR(14),
    cidade VARCHAR(150),
    estado CHAR(2),
    FOREIGN KEY (id_cliente) REFERENCES Usuario(id)
);

CREATE TABLE Prestador (
    id_prestador INT PRIMARY KEY,
    ramo VARCHAR(100),
    descricao TEXT,
    FOREIGN KEY (id_prestador) REFERENCES Usuario(id)
);

CREATE TABLE PrestadorPF (
    id_autonomo INT PRIMARY KEY,
    cpf VARCHAR(14),
    nome_exibicao VARCHAR(150),
    FOREIGN KEY (id_autonomo) REFERENCES Prestador(id_prestador)
);

CREATE TABLE PrestadorPJ (
    id_empresario INT PRIMARY KEY,
    cnpj VARCHAR(18),
    nome_fantasia VARCHAR(150),
    nome_responsavel VARCHAR(150),
    FOREIGN KEY (id_empresario) REFERENCES Prestador(id_prestador)
);


CREATE TABLE RelacaoUsuarios (
    id_cliente INT,
    id_prestador INT,
    PRIMARY KEY (id_cliente, id_prestador),
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente),
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador)
);


CREATE TABLE Notificacao (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lida BOOLEAN,
    titulo VARCHAR(150),
    corpo TEXT,
    id_cliente INT,
    id_prestador INT,
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente),
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador)
);

CREATE TABLE Servico (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150),
    descricao TEXT,
    preco_base FLOAT,
    id_prestador INT,
    prazo_alteracao INT,
    disponivel BOOLEAN,
    duracao_atendimento INT,
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador)
);


CREATE TABLE Produto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150),
    descricao TEXT,
    quantidade INT,
    preco FLOAT,
    estoque INT,
    id_prestador INT,
    imagem TEXT,
    disponivel BOOLEAN,
    prazo_alteracao INT,
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador)
); 


CREATE TABLE Fornecedor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150),
    empresa VARCHAR(150),
    observacao TEXT,
    telefone VARCHAR(20)
);

CREATE TABLE UnidadeMedida (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50),
    sigla VARCHAR(10),
    limite_minimo INT,
    tipo VARCHAR(50)
);


CREATE TABLE Material (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150),
    quantidade_estoque INT,
    limite_minimo INT,
    custo_unitario FLOAT,
    id_unidade_medida INT,
    id_prestador INT,
    id_produto INT,
    id_fornecedor INT,
    FOREIGN KEY (id_unidade_medida) REFERENCES UnidadeMedida(id),
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador),
    FOREIGN KEY (id_produto) REFERENCES Produto(id),
    FOREIGN KEY (id_fornecedor) REFERENCES Fornecedor(id)
);


CREATE TABLE SolicitacaoServico (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo VARCHAR(50),
    data_solicitacao TIMESTAMP,
    data_atendimento TIMESTAMP,
    horario_saida TIMESTAMP,
    status VARCHAR(50),
    justificativa_recusa_cancelamento TEXT,
    observacao TEXT,
    preco_final FLOAT,
    id_cliente INT,
    contato VARCHAR(50),
    modalidade VARCHAR(50),
    endereco_completo TEXT,
    taxa_entrega_visita FLOAT,
    status_pagamento VARCHAR(50),
    forma_pagamento VARCHAR(50),
    id_prestador INT,
    id_servico INT,
    avaliacao_cliente FLOAT,
    comentario_cliente TEXT,
    avaliacao_prestador FLOAT,
    comentario_prestador TEXT,
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente),
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador),
    FOREIGN KEY (id_servico) REFERENCES Servico(id)
);

CREATE TABLE ProblemasRelatados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    data_relato TIMESTAMP,
    id_autor_relato INT,
    id_solicitacao INT,
    id_prestador INT,
    id_cliente INT,
    descricao TEXT,
    FOREIGN KEY (id_solicitacao) REFERENCES SolicitacaoServico(id),
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador),
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente)
)

CREATE TABLE OrdemServico (
    id INT AUTO_INCREMENT PRIMARY KEY,
    forma_pagamento VARCHAR(50),
    status VARCHAR(50),
    id_solicitacao INT,
    FOREIGN KEY (id_solicitacao) REFERENCES SolicitacaoServico(id)
);


CREATE TABLE ItemSolicitacao (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quantidade INT,
    observacao TEXT,
    preco_unitario FLOAT,
    id_solicitacao INT,
    id_produto INT,
    id_servico INT,
    id_ordem_servico INT,
    avaliacao_item FLOAT,
    FOREIGN KEY (id_solicitacao) REFERENCES SolicitacaoServico(id),
    FOREIGN KEY (id_produto) REFERENCES Produto(id),
    FOREIGN KEY (id_servico) REFERENCES Servico(id),
    FOREIGN KEY (id_ordem_servico) REFERENCES OrdemServico(id)
);


CREATE TABLE AvaliacaoServico (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_ordem_servico INT,
    id_prestador INT,
    id_cliente INT,
    avaliacao_cliente FLOAT,
    avaliacao_prestador FLOAT,
    FOREIGN KEY (id_ordem_servico) REFERENCES OrdemServico(id),
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador),
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente)
);


CREATE TABLE LocalEstoque (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150),
    endereco TEXT,
    observacao TEXT
);

CREATE TABLE Estoque (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_produto INT,
    quantidade_atual INT,
    id_localestoque INT,
    FOREIGN KEY (id_produto) REFERENCES Produto(id),
    FOREIGN KEY (id_localestoque) REFERENCES LocalEstoque(id)
);

CREATE TABLE MovimentacaoEstoque (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_produto INT,
    tipo_movimentacao VARCHAR(50),
    quantidade INT,
    data_movimentacao TIMESTAMP,
    observacao TEXT,
    FOREIGN KEY (id_produto) REFERENCES Produto(id)
);


CREATE TABLE Contas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150),
    valor FLOAT,
    descricao TEXT,
    data_vencimento TIMESTAMP,
    data_origem TIMESTAMP,
    data_pagamento TIMESTAMP,
    metodo_pagamento VARCHAR(50),
    status VARCHAR(50)
);

CREATE TABLE ContasReceber (
    id INT PRIMARY KEY,
    id_cliente INT,
    id_ordem_servico INT,
    nome_cliente VARCHAR(150),
    categoria VARCHAR(100),
    FOREIGN KEY (id) REFERENCES Contas(id),
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente),
    FOREIGN KEY (id_ordem_servico) REFERENCES OrdemServico(id)
);

CREATE TABLE ContasPagar (
    id INT PRIMARY KEY,
    id_fornecedor INT,
    nome_fornecedor VARCHAR(150),
    categoria VARCHAR(100),
    FOREIGN KEY (id) REFERENCES Contas(id),
    FOREIGN KEY (id_fornecedor) REFERENCES Fornecedor(id)
);


CREATE TABLE DiasTrabalho (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dia_semana INT,
    id_prestador INT,
    FOREIGN KEY (id_prestador) REFERENCES Prestador(id_prestador)
);

CREATE TABLE HorarioTrabalho (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_dia_trabalho INT,
    horario_inicio TIMESTAMP,
    horario_fim TIMESTAMP,
    FOREIGN KEY (id_dia_trabalho) REFERENCES DiasTrabalho(id)
);


CREATE TABLE SolicitacaoAlteracaoEscopo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_solicitacao INT,
    prazo_alteracao INT,
    status VARCHAR(50),
    observacao TEXT,
    preco_final FLOAT,
    FOREIGN KEY (id_solicitacao) REFERENCES SolicitacaoServico(id)
);