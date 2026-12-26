const liga = 'https://uniligas.com.br/times/375?campeonato_id=37'
const instagram = 'https://www.instagram.com/cafezal1987/'
const redes = [
  ['Facebook', 'f39e'],
  ['Instagram', 'f16d', instagram],
  ['YouTube', 'f167'],
  ['TikTok', 'e07b'],
  ['X', 'e61b']
]

// Centros dos logos no cartaz de 9 de julho (1080 × 1350).
const patrocinadores = [
  ['Trato Fino', 888, 77], ['Manoel Bar', 1012, 78],
  ['You Care', 890, 213], ['Fisioterapia Jardim', 1012, 213],
  ['Arcon Climatização', 892, 356], ['Haras Coração de Cavalo', 1015, 353],
  ['SC Garage', 888, 493], ['Fabricando Sonhos', 1015, 493],
  ['Varejão Selecta', 878, 664], ['Lava-Rápido Família', 1013, 674],
  ['RC Performance', 886, 810], ['Cafezais Pães Congelados', 1009, 817],
  ['V.J. Parafusos', 1006, 925], ['Bione Som', 1001, 1019],
  ['Maracenaria', 993, 1124], ['ILEK Materiais para Construção', 993, 1239]
]

// Resultados da Liga de Futebol de São Bernardo do Campo, em ordem de jogo.
const jogos = [
  ['30/08', 'Quartas de final', 'Rua da Bica', 3, 1, 'Cafezal FC', 'Arena Vila São Pedro'],
  ['23/08', 'Oitavas de final', 'Orquídeas', 2, 3, 'Cafezal FC', 'Arena Orquídeas'],
  ['16/08', '11ª rodada · W.O.', 'Juventus', 0, 3, 'Cafezal FC', 'Arena Orquídeas'],
  ['09/08', '10ª rodada', 'Cafezal FC', 1, 2, 'Rua da Bica', 'Arena Cafezal / Selecta'],
  ['02/08', '9ª rodada', 'Lavinia', 4, 3, 'Cafezal FC', 'Arena Lavinia'],
  ['12/07', '7ª rodada', 'Cafezal FC', 1, 0, 'Parque Esmeralda', 'Arena Cafezal / Selecta'],
  ['05/07', '6ª rodada', 'Palestrinha', 1, 1, 'Cafezal FC', 'Arena Nova Petrópolis'],
  ['28/06', '5ª rodada', 'Cafezal FC', 2, 0, 'Batistini', 'Arena Cafezal / Selecta'],
  ['21/06', '4ª rodada', 'Vila Pelé', 3, 2, 'Cafezal FC', 'Estádio Riacho Grande'],
  ['14/06', '3ª rodada', 'Cafezal FC', 6, 1, 'Olaria', 'Arena Cafezal / Selecta'],
  ['07/06', '2ª rodada', 'Palmeirinha', 2, 2, 'Cafezal FC', 'Arena Palmeirinha Tanque'],
  ['31/05', '1ª rodada', 'Cafezal FC', 2, 0, 'Parque Havaí', 'Arena Cafezal / Selecta']
]

const fotos = {
  campo: ['Jogador do Cafezal em campo com o uniforme branco', 'Cafezal FC', instagram + 'p/DcOPib6lvia/'],
  camisa: ['Escudo do Cafezal bordado na camisa branca', 'Cafezal FC', instagram + 'p/Dbx7sXslhdE/'],
  acesso: ['Elenco e torcida no cartaz do jogo do acesso', 'Cafezal FC', instagram + 'p/Dcl3vQOOcV0/'],
  oitavas: ['Torcedores no cartaz das oitavas contra o Orquídeas', 'Cafezal FC', instagram + 'p/DcSP14QNRmK/'],
  resultado: ['Placar das oitavas, Orquídeas 2 a 3 Cafezal', 'Liga de Futebol de SBC', 'https://www.instagram.com/ligadefutebolsbc/p/DcZd-HSBvM2/'],
  jogo: ['Atleta do Cafezal com a camisa vermelha', 'PV Mídia', 'https://www.instagram.com/pedrovieiraft/p/DcZ67WYjBco/'],
  torcida: ['Torcida do Cafezal junto ao campo', 'Arquibancados', 'https://www.instagram.com/arquibancados1/reel/Dcq6j_JuDv9/'],
  vestiario: ['Jogadores reunidos no vestiário', 'Arquibancados', 'https://www.instagram.com/arquibancados1/reel/DcrBXE9p7hv/']
}

const noticias = [
  ['quartas', 'acesso', '30/08', 'Cafezal vence o Rua da Bica por 3 a 1 nas quartas', 'A vitória na Arena Vila São Pedro encerrou a campanha do Cafezal na Primeira Divisão de 2026.', 'O Cafezal chegou às quartas depois de superar o Orquídeas por 3 a 2. Na manhã de 30 de agosto, a equipe voltou a marcar três gols, desta vez contra o Rua da Bica.'],
  ['oitavas', 'resultado', '23/08', 'Vitória por 3 a 2 leva o Cafezal às quartas', 'O Cafezal venceu o Orquídeas fora de casa no primeiro mata-mata da temporada.', 'A partida começou às 9h, na Arena Orquídeas. A vitória garantiu o confronto com o Rua da Bica no domingo seguinte, na Arena Vila São Pedro.'],
  ['camisa', 'camisa', '08/08', 'O escudo do Cafezal na camisa branca', 'As iniciais CFC e o ano de fundação do clube aparecem no emblema azul, branco e vermelho.', 'O registro publicado pelo clube em agosto mostra o detalhe do escudo na camisa branca. A sigla SBC identifica São Bernardo do Campo, cidade do Cafezal.']
]

const albuns = [
  ['Em campo', 'campo', 'jogo', 'camisa'],
  ['Torcida e bastidores', 'torcida', 'vestiario'],
  ['Primeira Divisão 2026', 'acesso', 'oitavas', 'resultado']
]

// Nomes esportivos, posições e identificadores das fotos publicadas pela Liga em 2026.
const elenco = [
  ['Dijogue','Goleiro',9095], ['Grego','Goleiro',156], ['Maykão','Goleiro',9219],
  ['Amorim','Lateral direito',2106], ['Batata','Lateral esquerdo',5841], ['Jean','Lateral esquerdo',2278],
  ['Robinho','Lateral esquerdo',8892], ['Nery','Zagueiro',2258], ['Renanzão','Zagueiro',2403],
  ['Ricardo','Zagueiro',92], ['Rincon','Zagueiro',1516], ['Sivi','Zagueiro',1446],
  ['Ronaldinho','Meio-campo',8888], ['Danilo','Meio-campo',8891], ['Guga','Meio-campo',311],
  ['Jhonatan Russo','Meio-campo',641], ['Kuka','Meio-campo',1478], ['Mazinho','Meio-campo',1932],
  ['Meireles','Meio-campo',8546], ['Soneca','Meio-campo',2865], ['Alinho','Atacante',6885],
  ['Bolt','Atacante',121], ['Capetinha','Atacante',1487], ['Rego','Atacante',2494], ['Robinho','Atacante',3003]
]
