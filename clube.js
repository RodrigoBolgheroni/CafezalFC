const jogos = [
  ['Atlético do Vale', 'AVA', '10/01', '18h', true],
  ['União Serrana', 'UNI', '13/01', '20h', false],
  ['Porto Real', 'POR', '17/01', '16h', true],
  ['Estrela do Sul', 'EST', '20/01', '19h', false],
  ['Vila Nova', 'VIL', '24/01', '17h', true],
  ['Operário', 'OPE', '31/01', '18h', false]
]

const noticias = [
  ['estreia', 'players', '04/01', 'Costa Azul se prepara para a estreia no Paulista', 'O elenco voltou ao campo nesta segunda-feira para a primeira semana de trabalho de 2027. A estreia será no domingo, dia 10, contra o Atlético do Vale, na Arena Costa Azul.', 'O treino começou com exercícios de posse de bola. Na segunda parte da manhã, a comissão técnica trabalhou as saídas pelos lados e a pressão após a perda da bola. O grupo volta a treinar na terça-feira.'],
  ['arena', 'fans', '03/01', 'Arena Costa Azul recebe a torcida no domingo', 'Os portões da Arena Costa Azul abrem às 16h para a primeira rodada do Campeonato Paulista. A partida começa às 18h.', 'A entrada para a arquibancada fica na Avenida da Praia, 200. A torcida visitante terá acesso pela Rua do Farol.'],
  ['treino', '6077808', '02/01', 'Comissão técnica define a programação da semana', 'O grupo se apresenta no centro de treinamento na manhã de segunda-feira para iniciar os trabalhos de campo.', 'Na quarta-feira, o elenco treina em dois períodos. O último treino antes da estreia está marcado para sábado, na Arena Costa Azul.'],
  ['base', '274506', '29/12/2026', 'Atletas da base ganham espaço no profissional', 'Três jogadores do sub-20 vão integrar o elenco principal na pré-temporada.', 'O lateral Pedro Lima, o volante Lucas Pires e o atacante João Dias se apresentam com o grupo no dia 4 de janeiro.'],
  ['goleiros', 'stadium', '22/12/2026', 'Goleiros fecham o ano com treino de reflexo', 'O último trabalho do ano reuniu os goleiros da base e do profissional no campo principal.', 'A sessão teve exercícios de defesa em curta distância e reposição rápida. Os atletas retornam em janeiro.'],
  ['temporada-feminina', '3621107', '05/01', 'Equipe feminina inicia a temporada no CT', 'O elenco feminino se reuniu nesta terça-feira no centro de treinamento para iniciar a preparação para o estadual.', 'A primeira atividade reuniu as atletas em pequenos grupos. A comissão técnica acompanha o trabalho de adaptação ao longo da semana.', true],
  ['amistoso', '3621104', '03/01', 'Feminino terá amistoso de pré-temporada', 'O Costa Azul enfrenta o Porto Real no dia 23 de janeiro, às 10h, no centro de treinamento.', 'A partida será aberta ao público. A entrada será pelo portão lateral do CT, a partir das 9h.', true],
  ['torcida', '1884574', '21/12/2026', 'Torcida acompanha o último jogo do ano', 'A arquibancada recebeu as famílias das atletas na despedida da temporada.', 'Depois do apito final, as jogadoras ficaram no gramado para conversar com os torcedores e tirar fotos.', true]
]

// Número, nome, posição, altura em cm, idade e cidade natal.
const elencos = {
  masculino: [
    [1, 'Gabriel Melo', 'Goleiro', 191, 26, 'Santos, SP'],
    [12, 'André Silva', 'Goleiro', 187, 24, 'Curitiba, PR'],
    [2, 'Pedro Lima', 'Lateral', 178, 20, 'Guarujá, SP'],
    [3, 'Rafael Souza', 'Zagueiro', 186, 27, 'Campinas, SP'],
    [4, 'Vitor Leal', 'Zagueiro', 188, 29, 'São Paulo, SP'],
    [6, 'Bruno Alves', 'Lateral', 176, 22, 'Niterói, RJ'],
    [14, 'Daniel Reis', 'Zagueiro', 184, 23, 'Santos, SP'],
    [5, 'Lucas Pires', 'Volante', 180, 19, 'Praia Grande, SP'],
    [8, 'Caio Mendes', 'Meio-campista', 177, 25, 'Salvador, BA'],
    [10, 'Renan Dias', 'Meio-campista', 172, 28, 'Recife, PE'],
    [15, 'Miguel Costa', 'Volante', 182, 24, 'Bauru, SP'],
    [7, 'João Dias', 'Atacante', 174, 20, 'Santos, SP'],
    [9, 'Matheus Paz', 'Atacante', 183, 25, 'Goiânia, GO'],
    [11, 'Thiago Santos', 'Atacante', 179, 26, 'Fortaleza, CE'],
    [17, 'Leo Nunes', 'Atacante', 175, 21, 'São Vicente, SP']
  ],
  feminino: [
    [1, 'Ana Silva', 'Goleira', 178, 25, 'Santos, SP'],
    [12, 'Lívia Alves', 'Goleira', 174, 21, 'São Paulo, SP'],
    [2, 'Bia Oliveira', 'Lateral', 165, 24, 'Guarujá, SP'],
    [3, 'Clara Lopes', 'Zagueira', 173, 23, 'Natal, RN'],
    [4, 'Letícia Reis', 'Zagueira', 175, 26, 'Santos, SP'],
    [6, 'Helena Souza', 'Lateral', 162, 20, 'Campinas, SP'],
    [14, 'Maria Dias', 'Zagueira', 171, 25, 'Curitiba, PR'],
    [5, 'Amanda Lima', 'Volante', 168, 24, 'Santos, SP'],
    [8, 'Luiza Ramos', 'Meio-campista', 164, 22, 'São Vicente, SP'],
    [10, 'Julia Santos', 'Meio-campista', 166, 27, 'Maceió, AL'],
    [15, 'Carol Lima', 'Volante', 170, 23, 'Rio de Janeiro, RJ'],
    [7, 'Laura Mendes', 'Atacante', 163, 21, 'Sorocaba, SP'],
    [9, 'Daniela Costa', 'Atacante', 174, 28, 'Santos, SP'],
    [11, 'Giovana Paz', 'Atacante', 169, 23, 'Florianópolis, SC'],
    [17, 'Isa Leal', 'Atacante', 165, 20, 'Praia Grande, SP']
  ]
}

const albuns = [
  ['Treino no CT', '6077808', 'match', 'stadium', '274506'],
  ['Dia de jogo', 'players', 'fans', '1884574'],
  ['Futebol feminino', '3621107', '3621104', '274506']
]

const documentos = [
  ['resultado-2026', 'Demonstração do resultado do exercício de 2026', '05/01'],
  ['balanco-2026', 'Balanço patrimonial de 2026', '05/01']
]
