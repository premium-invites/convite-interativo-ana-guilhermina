/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.8.5 — EDITOR + PREVIEW + RSVP SUPABASE
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: troque assets/preview-whatsapp.jpg (JPEG 1200x630).
      Publicando por GitHub Pages (Deploy from a branch), as tags são geradas pelo Jekyll.
      O endereço do repositório é detectado automaticamente; não edite o index.html.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Ana Guilhermina",
  idade: "XV",
  dataEvento: "2027-02-19T21:00:00-04:00", // ISO com fuso do local do evento
  local: "STELATA — Buffet Leila Malouf",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "", // DDI + DDD + número, APENAS DÍGITOS, ex.: 5588999999999
    mensagem: "Olá! Gostaria de confirmar minha presença no aniversario da Ana Guilhermina."
  },
  mapa: "https://www.google.com/maps/place/Buffet+Leila+Malouf/@-15.5457742,-56.0987377,21z/data=!4m6!3m5!1s0x939db1a0e5133bbd:0x2a68108dcc9bd22f!8m2!3d-15.545846!4d-56.0985605!16s%2Fg%2F1tgwb_74?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D", // URL completa do Google Maps
  contatoStudio: {
    numero: "5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá, vim pelo convite da Ana Guilhermina e gostaria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. RSVP: alterne sem editar o index.html
  // false = confirmação tradicional por WhatsApp; true = formulário e lista Supabase.
  // Os dados do banco e a autorização da cliente são configurados separadamente
  // no Supabase (consulte o README.md do repositório (fora do site)).
  // Navegação v1.8.2: opções independentes, sem alterar RSVP ou álbum.
  navegacao: {
    abrirLinksNaMesmaAba: true,
    pausarMusicaEmSegundoPlano: true,
    retomarMusicaAoVoltar: true,
    preservarEstadoDoConvite: true,
    repetirAnimacaoAoVoltar: false
  },

  confirmacao: {
    usarListaSupabase: true,  // TROQUE APENAS ESTE true/false PARA ALTERNAR O MODO
    eventoId: "ana-guilhermina-19-02-2027",  // deve corresponder a rsvp_eventos.evento_id
    supabaseUrl: "https://fzmwqtfcjxqmblraoxoc.supabase.co",  // MESMO PROJETO do Premium Invites
    supabasePublishableKey: "sb_publishable_jahCYyiTSKOCXw9vhEwfkA_oizjGWw5", // publicável; nunca chave secreta
    funcao: "rsvp-v18",             // nome da Edge Function publicada no Supabase
    painel: "painel-confirmacoes.html", // acesso direto via link secreto gerado em SQL 04
    reconhecerNavegador: true, // FIXO nesta versão: token local por navegador/evento
    bloquearNovoCadastro: true, // FIXO nesta versão: bloqueio de novo nome
    permitirAlterarResposta: true,
    permitirEditarNome: false, // FIXO nesta versão: nome imutável após confirmação
    permitirAcompanhantes: true,
    coletarFaixaEtaria: true, // premium: deve coincidir com SQL; false + funcao rsvp para legado
    semLimiteAcompanhantes: false, // true = livre; false = usar maxAcompanhantes (0–20)
    maxAcompanhantes: 3,       // adicionais ao titular; 0 a 20, replicar no SQL
    exigirNomeAcompanhantes: true,
    exigirParentescoAcompanhantes: true
  },

  // E-MAIL: no arquivo 02-CONFIGURAR-NO-SUPABASE/03-configurar-notificacoes-email.sql,
  // edite v_ativo := true/false e o destinatario. Isso NÃO vai no config.js público.

  // 4. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.m4a ou MP3 real (ver README.md)
    confirmar: true,
    localizacao: true,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 5. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    presentes02: "assets/presentes-02.webp",
    presentes03: "assets/presentes-03.webp",
    localizacao: "assets/localizacao.webp",
    info: "assets/info.webp",
    // IMPORTANTE iPhone: o formato do arquivo deve corresponder à extensão.
    // Padrão recomendado: AAC-LC em contêiner M4A. MP3 real também funciona.
    // NUNCA renomear um M4A para .mp3 nem o contrário sem verificar o formato.
    musica: "assets/musica.mp3", // use MP3 verdadeiro, nunca M4A renomeado
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // PRÉVIA DO WHATSAPP: o Jekyll do GitHub Pages prepara as metatags
  // no HTML publicado, sem Actions ou configurações extras por cliente.
  // Nome técnico da imagem: assets/preview-whatsapp.jpg (1200x630 JPEG).
  // O título da prévia usa o NOME DO REPOSITÓRIO e a descrição é padronizada.
  // Nome, WhatsApp e links do convite continuam neste config.js.

  // 6. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#071738",
    corDestaque: "#9ed5ff",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 7. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 8. PIX (botão em tela de presentes ou na página principal)
  pix: {
  chave: "65984511112",
  tela: "presentes",
  texto: "Copiar chave Pix"
},
  // 9. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,  // recomendado: a trilha é a música acima, não o áudio do vídeo
    mostrarPularVideo: true
  },

  // 10. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  // Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
hotspots: {
  "voltarPresentes03": {"left": 17.5, "top": 77.66, "width": 65.0, "height": 5.31},
  "anteriorPresentes03": {"left": 30.0, "top": 71.56, "width": 10.0, "height": 5.62},
  "proximoPresentes02": {"left": 60.0, "top": 71.41, "width": 9.72, "height": 5.62},
  "confirm": {"left": 12.78, "top": 42.81, "width": 24.44, "height": 13.75},
  "map": {"left": 37.78, "top": 42.81, "width": 24.17, "height": 13.75},
  "gift": {"left": 62.22, "top": 42.81, "width": 24.44, "height": 13.75},
  "dress": {"left": 22.78, "top": 56.41, "width": 24.17, "height": 13.75},
  "manual": {"left": 51.94, "top": 56.41, "width": 24.44, "height": 13.75},
  "info": {"left": 45.0, "top": 78.44, "width": 9.72, "height": 5.47},
  "album": {
    "left": 38,
    "top": 80,
    "width": 24,
    "height": 13.5
  },
  "pix": {"left": 18.06, "top": 69.06, "width": 63.61, "height": 5.47},
  "voltarManual": {
    "left": 26.02,
    "top": 79.06,
    "width": 48.33,
    "height": 6.88
  },
  "voltarDress": {
    "left": 23.61,
    "top": 77.71,
    "width": 52.41,
    "height": 7.29
  },
  "voltarPresentes": {"left": 17.78, "top": 81.25, "width": 64.44, "height": 5.16},
  "contatoInfo": {
    "left": 37.69,
    "top": 63.47,
    "width": 55,
    "height": 9.03
  },
  "fecharInfo": {
    "left": 87.04,
    "top": 0.97,
    "width": 10.93,
    "height": 8.54
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  },
  "proximoPresentes": {"left": 60.0, "top": 75.16, "width": 9.72, "height": 5.47},
  "anteriorPresentes": {"left": 30.0, "top": 71.41, "width": 10.0, "height": 5.62},
  "voltarPresentes02": {"left": 17.5, "top": 77.5, "width": 65.0, "height": 5.31},
  "abrirMapa": {
    "left": 19.54,
    "top": 70.57,
    "width": 60.93,
    "height": 6.35
  },
  "voltarLocalizacao": {
    "left": 23.61,
    "top": 79.43,
    "width": 52.41,
    "height": 6.72
  }
},

  // 11. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 12. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.
  aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass",
  "proximoPresentes02": "invisivel",
  "anteriorPresentes03": "invisivel",
  "voltarPresentes03": "invisivel",
  "proximoPresentes": "invisivel",
  "anteriorPresentes": "invisivel",
  "voltarPresentes02": "invisivel",
  "abrirMapa": "invisivel",
  "voltarLocalizacao": "invisivel"
},

  // 13. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};
