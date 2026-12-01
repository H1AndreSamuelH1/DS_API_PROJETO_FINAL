const imoveis = [
    {
        id: 1,
        titulo: 'Apartamento 8 andar, Proximo ao Park Shopphing',
        tipo_do_imovel: 'Apartamento',
        numero_ap: 801,
        bairro: 'Moinhos de Vento',
        endereco: 'Av, Sezefredo de Azambuja, 5000',
        cidade: 'Canoas',
        quartos: 1,
        suites: 1,
        valorAluguel: 1800,
        valorCondominio: 300,
        modalidade: 'mensal',
        disponibildiade: true
    },
    {
        id: 2,
        titulo: 'Apartamento 3 andar, Próximo ao Zafarri',
        tipo_do_imovel: 'Apartamento',
        numero_ap: 305,
        bairro: 'Petrópolis',
        endereco: "Vicente da Fontoura, 2050",
        cidade: 'Porto Alegre',
        quartos: 2,
        suites: 1,
        valorAluguel: 3600,
        valorCondominio: 550,
        modalidade: 'mensal',
        disponibildiade: true
    },
    {id: 3,
        titulo: 'Apartamento 5 andar, Próximo a Estação Farrapos',
        tipo_do_imovel: 'Apartamento',
        numero_ap: 503,
        bairro: 'Floresta',
        endereco: "Av Farrrapos, 3369",
        cidade: 'Porto Alegre',
        quartos: 2,
        suites: 1,
        valorAluguel: 2900,
        valorCondominio: 450,
        modalidade: 'mensal',
        disponibildiade: true
    },   
    {id: 4,
        titulo: 'Apartamento térreo, Próximo ao Centro',
        tipo_do_imovel: 'Apartamento',
        numero_ap: 101,
        bairro: 'Centro',
        endereco: "Rua Domingos Martins, 600",
        cidade: 'Canoas',
        quartos: 3,
        suites: 1,
        valorAluguel: 4400,
        valorCondominio: 700,
        modalidade: 'mensal',
        disponibildiade: true
    },    
    {
        id: 5,
        titulo: 'Casa térrea com pátio amplo e garagem',
        tipo_do_imovel: 'Casa',
        numero_ap: null,
        bairro: 'Niterói',
        endereco: 'Rua Venâncio Aires, 1420',
        cidade: 'Canoas',
        quartos: 2,
        suites: 0,
        valorAluguel: 1950,
        valorCondominio: 0,
        modalidade: 'mensal',
        disponibildiade: true
    },
    {
        id: 6,
        titulo: 'Casa sobrado próximo à Ulbra',
        tipo_do_imovel: 'Casa',
        numero_ap: null,
        bairro: 'São José',
        endereco: 'Av. Farroupilha, 7100',
        cidade: 'Canoas',
        quartos: 3,
        suites: 1,
        valorAluguel: 3200,
        valorCondominio: 0,
        modalidade: 'mensal',
        disponibildiade: true
    },
    {
        id: 7,
        titulo: 'Casa geminada reformada com churrasqueira',
        tipo_do_imovel: 'Casa',
        numero_ap: null,
        bairro: 'Menino Deus',
        endereco: 'Rua José de Alencar, 890',
        cidade: 'Porto Alegre',
        quartos: 2,
        suites: 1,
        valorAluguel: 3400,
        valorCondominio: 0,
        modalidade: 'mensal',
        disponibildiade: true
    },
    {
        id: 8,
        titulo: 'Casa ampla com jardim e edícula',
        tipo_do_imovel: 'Casa',
        numero_ap: null,
        bairro: 'Vila Ipiranga',
        endereco: 'Av. Protásio Alves, 4850',
        cidade: 'Porto Alegre',
        quartos: 4,
        suites: 2,
        valorAluguel: 5100,
        valorCondominio: 0,
        modalidade: 'mensal',
        disponibildiade: true
    }
];

const listarTodos = () => {
    return imoveis;
};

module.exports = {
    listarTodos
};