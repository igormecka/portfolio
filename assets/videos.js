// Lista de vídeos do portfólio, na ordem que o Igor escolheu (24/12/2026).
// arq = nome em assets/video (.mp4, .jpg de capa e -p.mp4 de prévia). insta = usa o Reels publicado.
const grupos = [
  { nome: "Imóveis", cor: "azul", col: 4, texto: "Thiago, da Vaz Mendes: edição. Cecília: produção, gravação e edição.", videos: [
    { arq: "ouro-verde", titulo: "Casa Ouro Verde, Betim", tipo: "Thiago", grande: true },
    { arq: "cecilia-aluguel", titulo: "Preso no aluguel?", tipo: "Cecília" },
    { arq: "carmo", titulo: "Apartamento 200 m², Carmo", tipo: "Thiago" },
    { arq: "cecilia-casados", titulo: "O erro dos recém-casados", tipo: "Cecília" },
    { arq: "gutierrez", titulo: "Cobertura, Gutierrez", tipo: "Thiago" },
    { arq: "cecilia-eldorado", titulo: "Últimas unidades no Eldorado", tipo: "Cecília" },
    { arq: "gutierrez-tipo", titulo: "Apartamento tipo, Gutierrez", tipo: "Thiago" },
    { arq: "buritis", titulo: "Cashback, Buritis", tipo: "Thiago", grande: true } ] },
  { nome: "Eventos", cor: "amarelo", texto: "Gravação e edição para a CDL FM.", videos: [
    { arq: "uaiktoberfest", titulo: "Uaiktoberfest 2026", tipo: "Cobertura" },
    { arq: "conecta-mente", titulo: "Conecta Mente 2026", tipo: "Cobertura", insta: "DfiQ7Irucip" },
    { arq: "giovanna", titulo: "Giovanna Antonelli", tipo: "Conecta Mente, stories" },
    { arq: "concer", titulo: "Thiago Concer", tipo: "Conecta Mente, stories" },
    { arq: "raissa", titulo: "Raissa Soares", tipo: "Conecta Mente, stories" },
    { arq: "luauzinho", titulo: "Luauzinho Black November", tipo: "Cobertura" } ] },
  { nome: "Resenha de Craques", texto: "Reels do futebol da Rede 98.", lado: true, videos: [
    { arq: "chegada", titulo: "Chegada dos craques", tipo: "Rede 98", grande: true },
    { arq: "e-campeao", titulo: "É campeão", tipo: "Rede 98" },
    { arq: "rei-da-resenha", titulo: "Rei da Resenha", tipo: "Rede 98" } ] }
];
