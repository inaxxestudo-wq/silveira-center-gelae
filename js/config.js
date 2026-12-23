/*
  Tudo o que ainda falta confirmar fica aqui.
  Campo vazio ("") ou lista vazia ([]) não aparece para o visitante.
  Depois de mudar, salve e recarregue a página com Ctrl+Shift+R.
*/
window.SITE = {
  whatsapp: '5585999243456', // 55 + DDD + número, só algarismos

  // Endereço e mapa: preenchidos, aparecem a seção "Como chegar" e o botão na barra do celular.
  endereco: '',            // ex.: 'Rua Tal, 100, Centro, Aratuba - CE'
  mapa: '',                // link do Google Maps
  horario: [],             // ex.: ['Segunda a sábado, das 9h às 21h', 'Domingo, das 15h às 21h']

  // Lojas confirmadas. Para tirar ou pôr uma loja, edite esta lista.
  lojas: ['LB Variedades', 'Nice Óticas'],

  gelae: {
    situacao: 'em-breve',  // 'em-breve' ou 'aberto'
    whatsapp: '',          // WhatsApp próprio do Gelaê, se houver
    instagram: 'https://www.instagram.com/gelaesorvete/',
    cardapio: {
      sorvetes: ['Baunilha', 'Chocolate', 'Misto'],
      cestinha: ['Baunilha', 'Chocolate', 'Misto'],
      milkshakes: []       // sabores ainda não definidos
    }
  },

  // Fotos: coloque o arquivo em img/ e escreva o nome aqui.
  // "celular" é o recorte vertical; se ficar vazio, usa o mesmo arquivo nos dois.
  fotos: {
    fachada:   { arquivo: '', celular: '', descricao: 'Fachada do Silveira Center iluminada ao anoitecer' },
    lojas:     { arquivo: '', celular: '', descricao: 'Corredor de lojas do Silveira Center' },
    diversao:  { arquivo: '', celular: '', descricao: 'Fliperama e mesa de aero hockey' },
    eventos:   { arquivo: '', celular: '', descricao: 'Salão de eventos arrumado para uma festa' },
    gelae:     { arquivo: '', celular: '', descricao: 'Casquinha do Gelaê' },
    lojaGelae: { arquivo: '', celular: '', descricao: 'Balcão do Gelaê' }
  }
};
