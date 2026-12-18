/* Estoque. Para tirar um modelo do ar, mude `unidades` para 0.
   null = informação que a Rio Negro ainda não confirmou (a página mostra "a confirmar").
   planilha = nome do modelo na aba Listas da planilha de leads (coluna Modelo).
   km aceita um número (média) ou uma faixa: [350000, 400000].
   Fora da página por falta de dados (preço, ano, lugares, km e fotos): LO-916 2013/14, LO-916 2014 e Agrale MA 9.2 2015. */
window.RN_VEICULOS = [
  { id: "campione", planilha: "Campione 2018/19 com AR", nome: "Comil Campione 3.25", chassi: "Volkswagen", carroceria: "Comil", tipo: "onibus",
    ano: "2018/19", anoNum: 2019, lugares: 49, ar: true, km: [350000, 400000], unidades: 5, preco: 550000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["fretamento"], fotos: 8, recorte: [900, 631],
    resumo: "O ônibus grande mais novo da lista, com ar-condicionado e cinco unidades." },

  { id: "volare-2021", planilha: "Volare Off Road 2021", nome: "Volare Off Road 4x4", chassi: "Volare", carroceria: "Volare", tipo: "micro",
    ano: "2021", anoNum: 2021, lugares: 21, ar: null, km: 20000, unidades: 4, preco: 480000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["fretamento", "escolar", "turismo", "motorhome", "agro"], fotos: 8, recorte: [900, 390],
    resumo: "Tração 4x4 para estrada de terra, mina e zona rural." },

  { id: "volare-2019", planilha: "Volare Off Road 2018/19", nome: "Volare Off Road 4x4", chassi: "Volare", carroceria: "Volare", tipo: "micro",
    ano: "2018/19", anoNum: 2019, lugares: 21, ar: null, km: 285000, unidades: 1, preco: 350000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["fretamento", "escolar", "turismo", "motorhome", "agro"], fotos: 8, video: "assets/video/volare-2019.mp4", recorte: [701, 342],
    resumo: "O mesmo 4x4, por um valor de entrada menor. Unidade única." },

  { id: "agrale-newroad", planilha: "Neobus New Road 2015 com AR", nome: "Neobus New Road", chassi: "Agrale", carroceria: "Neobus", tipo: "micro",
    ano: "2015", anoNum: 2015, lugares: 22, ar: true, km: 500000, unidades: 8, preco: 230000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["escolar", "turismo"], fotos: 8, recorte: [900, 589],
    resumo: "Micro com ar-condicionado e oito unidades iguais, o que ajuda a padronizar a frota." },

  { id: "iveco-newroad", planilha: "New Road 340 2014/15 sem AR", nome: "Neobus New Road 340", chassi: "Iveco", carroceria: "Neobus", tipo: "onibus",
    ano: "2014/15", anoNum: 2015, lugares: 50, ar: false, km: 500000, unidades: 3, preco: 240000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["fretamento", "agro"], fotos: 8, recorte: [837, 525],
    resumo: "A maior lotação da lista: 50 lugares em chassi Iveco." },

  { id: "viaggio", planilha: "Viaggio G7 2014 sem AR", nome: "Marcopolo Viaggio G7", chassi: "Mercedes-Benz OF-1721", carroceria: "Marcopolo", tipo: "onibus",
    ano: "2014", anoNum: 2014, lugares: 49, ar: false, km: 500000, unidades: 4, preco: 299000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["fretamento"], fotos: 7, recorte: [743, 594],
    resumo: "Carroceria G7 em chassi Mercedes-Benz, com 49 lugares." },

  { id: "senior-vw", planilha: "Senior VW 2011 com AR", nome: "Marcopolo Senior", chassi: "Volkswagen 9.150", carroceria: "Marcopolo", tipo: "micro",
    ano: "2011/12", anoNum: 2012, lugares: 28, ar: true, km: 500000, unidades: 7, preco: 210000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["escolar", "turismo"], fotos: 0,
    resumo: "Micro de 28 lugares com ar-condicionado, em sete unidades." },

  { id: "senior-ar", planilha: "Senior Agrale 2011 com AR", nome: "Marcopolo Senior", chassi: "Agrale", carroceria: "Marcopolo", tipo: "micro",
    ano: "2011", anoNum: 2011, lugares: 24, ar: true, km: 500000, unidades: 1, preco: 160000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["turismo"], fotos: 7, recorte: [799, 503],
    resumo: "O ônibus com ar-condicionado de menor preço da lista. Unidade única." },

  { id: "senior-sem-ar", planilha: "Senior Agrale 2011 sem AR", nome: "Marcopolo Senior", chassi: "Agrale", carroceria: "Marcopolo", tipo: "micro",
    ano: "2011", anoNum: 2011, lugares: 28, ar: false, km: 500000, unidades: 1, preco: 140000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["motorhome"], fotos: 8, recorte: [847, 546],
    resumo: "Boa base para começar um motor home. Unidade única." },

  { id: "ideale", planilha: "Ideale 2010/11 com AR", nome: "Marcopolo Ideale", chassi: "Mercedes-Benz OF-1722", carroceria: "Marcopolo", tipo: "onibus",
    ano: "2010/11", anoNum: 2011, lugares: 45, ar: true, km: 500000, unidades: 5, preco: 215000,
    operacao: "Fretamento", frota: "Rio Negro", usos: ["fretamento"], fotos: 7, recorte: [900, 594],
    resumo: "45 lugares com ar-condicionado em chassi Mercedes-Benz." },

  { id: "torino", planilha: "Torino 2011/12", nome: "Marcopolo Torino", chassi: "Mercedes-Benz OF-1722", carroceria: "Marcopolo", tipo: "urbano",
    ano: "2011/12", anoNum: 2012, lugares: 38, ar: null, km: 800000, unidades: 10, preco: 105000,
    operacao: "Urbano", frota: "Transmoreira, do mesmo grupo", usos: ["motorhome"], fotos: 6, recorte: [900, 486],
    resumo: "Ônibus urbano em dez unidades. Pode servir de base para motor home." },

  { id: "torino-2008", planilha: "Torino 2008", nome: "Marcopolo Torino", chassi: "Mercedes-Benz OF-1722", carroceria: "Marcopolo", tipo: "urbano",
    ano: "2008", anoNum: 2008, lugares: 38, ar: null, km: 800000, unidades: 1, preco: 90000,
    operacao: "Urbano", frota: "Transmoreira, do mesmo grupo", usos: ["motorhome"], fotos: 0,
    resumo: "O menor preço da lista. Unidade única, boa base para motor home." },

  { id: "paradiso", planilha: "Paradiso R 2006", nome: "Marcopolo Paradiso R", chassi: "Mercedes-Benz O-500 RSD", carroceria: "Marcopolo", tipo: "onibus",
    ano: "2006", anoNum: 2006, lugares: 46, ar: null, km: 900000, unidades: 1, preco: 250000,
    operacao: "Rodoviário", frota: "Transmoreira, do mesmo grupo", usos: ["motorhome"], fotos: 7, recorte: [797, 466],
    resumo: "Rodoviário de três eixos com motor traseiro. Unidade única." }
];

window.RN_USOS = [
  { id: "fretamento", nome: "Fretamento", frase: "Para começar ou ampliar a frota", img: "campione" },
  { id: "escolar", nome: "Escolar e rural", frase: "Para o ano letivo de 2027", img: "agrale-newroad" },
  { id: "turismo", nome: "Turismo e excursões", frase: "Para viagens e contratos de férias", img: "senior-ar" },
  { id: "motorhome", nome: "Motor home", frase: "Para montar sua casa na estrada", img: "paradiso" },
  { id: "agro", nome: "Agro, mineração e obras", frase: "Para levar equipes em estrada de terra", img: "volare-2021" }
];
