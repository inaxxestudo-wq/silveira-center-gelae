/*
  Tudo o que ainda falta confirmar fica aqui.
  Campo vazio ("") ou lista vazia ([]) não aparece para o visitante.
  Depois de mudar, salve e recarregue a página com Ctrl+Shift+R.
*/
window.SITE = {
  whatsapp: '5585999243456', // 55 + DDD + número, só algarismos

  // Endereço e mapa: preenchidos, aparecem a seção "Como chegar" e o botão na barra do celular.
  endereco: 'Rua Júlio Pereira, 356, Centro, Aratuba, CE',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Rua%20J%C3%BAlio%20Pereira%2C%20356%2C%20Centro%2C%20Aratuba%2C%20CE',
  horario: ['Segunda a sábado, das 7h às 20h', 'Domingo, fechado'],

  // Lojas confirmadas. Só o nome é obrigatório; o que ficar vazio não aparece.
  // Com foto, a loja entra na vitrine; sem foto, entra na lista "Também estão aqui". Vale a ordem daqui.
  // foto: deitada, 960 x 640, salva em img/. whatsapp: 55 + DDD + número.
  // vende: com mais de 6 itens, aparecem os 4 primeiros e um botão abre os outros.
  lojas: [
    {
      nome: 'MP Perfumaria', foto: 'loja-mp-perfumaria.webp', andar: '2º andar', box: '17', frase: '',
      vende: ['O Boticário', 'Natura', 'Eudora', 'perfumes árabes masculinos e femininos', 'body splash e perfume da WePink'],
      instagram: 'https://www.instagram.com/_mpperfumaria_/', whatsapp: '5585988046943'
    },
    {
      nome: 'LD Elétrica & Iluminação', foto: 'loja-ld-eletrica.webp', andar: '1º andar', box: '07', frase: '',
      vende: ['lustres', 'pendentes', 'lâmpadas', 'extensões', 'abajur', 'fitas de LED', 'refletores', 'luminárias de emergência', 'arandelas', 'iluminação para jardim', 'painéis de LED de embutir e sobrepor'],
      instagram: 'https://www.instagram.com/ldeletricailuminacao26/', whatsapp: '5585999323329' // a placa tem outro: 5585996456382
    },
    {
      nome: 'Leninha', foto: 'loja-leninha.webp', andar: '1º andar', box: '08', frase: '',
      vende: ['cama, mesa e banho'],
      instagram: 'https://www.instagram.com/leninharedesaratuba/', whatsapp: ''
    },
    {
      nome: 'ALB Variedades', foto: 'loja-alb-variedades.webp', andar: '2º andar', box: '13', frase: '',
      vende: ['roupas adultas e infantis', 'moda íntima e fitness', 'joias, semijoias e folheados', 'Tupperware', 'produtos Natura, Eudora e O Boticário', 'joias Rommanel e Roma', 'roupas Rihomo, Dina, Selene, Blinclass, MR2, D’Jollê e Kiquitaluki'],
      instagram: 'https://www.instagram.com/albvariedades_oficial6/', whatsapp: '5585997018643'
    },
    {
      nome: 'Madame Biju', foto: 'loja-madame-biju.webp', andar: '2º andar', box: '19', frase: '',
      vende: ['bolsas', 'maquiagem', 'relógios', 'semijoias', 'acessórios'],
      instagram: 'https://www.instagram.com/madame._bijuu/', whatsapp: '5585998248825'
    },
    {
      nome: 'Guilherme Andrade', foto: 'loja-guilherme-andrade.webp', andar: '1º andar', box: '09', frase: 'Personal hair stylist',
      vende: ['espaço de beleza e loja de cosméticos'],
      instagram: 'https://www.instagram.com/gui_and_87/', whatsapp: '5585981323073'
    }
  ],

  gelae: {
    situacao: 'em-breve',  // 'em-breve' ou 'aberto'
    whatsapp: '',          // WhatsApp próprio do Gelaê, se houver
    instagram: 'https://www.instagram.com/gelaesorvete/',
    cardapio: {
      mostrarPrecos: true,   // false esconde todos os preços
      // desenho: tradicional, trufada, recheada, cascao, cestinha ou sundae. Vazio fica sem desenho.
      itens: [
        { nome: 'Casquinha tradicional', desenho: 'tradicional', tamanho: '', preco: 5, detalhes: {
          'Sabores': ['baunilha', 'chocolate', 'misto']
        } },
        { nome: 'Casquinha trufada', desenho: 'trufada', tamanho: '', preco: 7, detalhes: {
          'Creme': ['avelã'],
          'Acompanhamentos': ['Chocoball', 'granulado', 'amendoim']
        } },
        { nome: 'Casquinha recheada', desenho: 'recheada', tamanho: '', preco: 8, detalhes: {
          'Recheios': ['chocolate', 'Ninho', 'doce de leite']
        } },
        { nome: 'Cascão', desenho: 'cascao', tamanho: '', preco: 9, detalhes: {
          'Sabores': ['chocolate', 'misto', 'baunilha'],
          'Coberturas': ['chocolate', 'morango', 'caramelo'],
          'Acompanhamentos': ['Chocoball', 'granulado', 'confete', 'amendoim']
        } },
        { nome: 'Cestinha', desenho: 'cestinha', tamanho: '', preco: 10, detalhes: {
          'Escolha dois sabores': ['chocolate', 'baunilha', 'misto'],
          'Coberturas': ['chocolate', 'morango', 'caramelo'],
          'Acompanhamentos': ['Chocoball', 'amendoim', 'granulado', 'confete', 'jujuba']
        } },
        { nome: 'Sundae tradicional', desenho: 'sundae', tamanho: '180 ml', preco: 8, detalhes: {
          'Sabores': ['chocolate', 'morango', 'caramelo']
        } }
      ],
      milkshake: {
        tamanhos: [
          { nome: '300 ml', preco: 14 },
          { nome: '400 ml', preco: 16 },
          { nome: '500 ml', preco: 18 }
        ],
        // cor: a bebida. calda: os fios. São cores de desenho, não fotos do produto.
        sabores: [
          { nome: 'Chocolate', cor: '#6B3A24', calda: '#34180D' },
          { nome: 'Uva', cor: '#B79BD6', calda: '#4B2370' },
          { nome: 'Morango', cor: '#F2A3B1', calda: '#B01B38' },
          { nome: 'Ovomaltine', cor: '#BE9674', calda: '#5A3422' },
          { nome: 'Maracujá', cor: '#F4C452', calda: '#C9780A' },
          { nome: 'Abacaxi', cor: '#F9E68C', calda: '#DDA91C' },
          { nome: 'Ninho', cor: '#FBF1D5', calda: '#DDB765' },
          { nome: 'Oreo', cor: '#CDC2BB', calda: '#2B2321' },
          { nome: 'Torta de limão', cor: '#CFE8A0', calda: '#7FAE3C' },
          { nome: 'Leite condensado', cor: '#F3DDB2', calda: '#CE9647' }
        ]
      }
    }
  },

  // Fotos: coloque o arquivo em img/ e escreva o nome aqui.
  // Vazio: "fachada" mostra a foto atual do prédio, "lojaGelae" mostra o projeto em 3D e as outras mostram o desenho.
  // "celular" é o recorte vertical; se ficar vazio, usa o mesmo arquivo nos dois.
  fotos: {
    fachada:   { arquivo: '', celular: '', descricao: 'Fachada do Silveira Center' },
    lojas:     { arquivo: '', celular: '', descricao: 'Corredor de lojas do Silveira Center' },
    diversao:  { arquivo: '', celular: '', descricao: 'Fliperama e mesa de aero hockey' },
    eventos:   { arquivo: '', celular: '', descricao: 'Salão de eventos arrumado para uma festa' },
    gelae:     { arquivo: '', celular: '', descricao: 'Casquinha do Gelaê' },
    lojaGelae: { arquivo: '', celular: '', descricao: 'Balcão do Gelaê' }
  }
};
