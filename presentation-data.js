// SLIDES — sequenza finale (8 slide):
// visita installazione (fuori slide) -> titolo -> Arthur/pairs (collante) -> la linea
// (genealogia, chiusa dalla domanda di ricerca) -> tre livelli di mediazione -> Warburg (breve)
// -> catalogo -> panels -> conclusione
//
// PLACEHOLDER ancora da completare, cercare "TODO":
// - slide 2: video di Arthur (in arrivo)
// - slide 6: screenshot catalogo (bloccato da upload GitHub ancora incompleto)
// - slide 7: scansioni dei test dei pannelli (da ricevere)

const SLIDES = [
  {
    id: 1,
    kind: "title",
    title: "The Atlas of the Sound of the Body",
    body: "Ivan Liuzzo",
    image: null,
    notes: "Titolo. Respiro. Si parte subito dopo la visita all'installazione (4 min max, fuori da queste slide)."
  },
  {
    id: 2,
    kind: "image",
    title: "",
    body: "",
    image: "Data/6046586463077470350-8796.jpg",
    // TODO: sostituire con kind:"video" + campo "video" quando il file di Arthur è pronto
    notes: "Il suono in cuffia durante la visita è stato individuale: non tutti hanno sentito le stesse coppie. Questo è il primo momento condiviso da tutta la sala.\n\nLe coppie nascono da un'operazione visiva precisa: isolare due immagini e metterle in dialogo, spesso tramite un dettaglio ravvicinato ottenuto con zoom e upscaling — non allo stesso modo in ogni coppia. Cinque coppie, dieci pannelli, costruiti da due diversi livelli di mediazione messi in tensione tra loro.\n\nSu questa base visiva si innesta l'operazione sonora: i materiali vocali nascono da una sessione di registrazione con il cantante ed esperto di notazione neumatica Arthur Wilkens, che ha reinterpretato le linee in modo estemporaneo. Su questi materiali ho costruito la mia composizione, cercando una coerenza quantitativa con le immagini: tante voci quante linee sono presenti in ciascuna immagine."
  },
  {
    id: 3,
    kind: "carousel",
    title: "The line",
    body: "",
    images: [
      "Data/Screenshot 2026-08-13 at 08.50.02-8220.png",
      "Data/011b_NOT_ASI-nd_yangchen-wellcome42-8408.jpg",
      "Data/032a_NOT_OCC-XI-XV_bologna-antifonario-Q2-23-zenobi-8432.jpg"
    ],
    carouselInterval: 5,
    notes: "Nel 1857 Edouard-Léon Scott de Martinville realizza, con il fonoautografo, la prima iscrizione meccanica del suono della voce: per la prima volta il suono è tracciato da uno strumento e non dalla mano.\n\nPochi decenni prima, nel 1816, René Laennec inventa il primo modello di stetoscopio, un cilindro di legno che permette di creare una distanza fisica dal paziente e, soprattutto, di accedere a un mondo sonoro interno fino ad allora inudito.\n\nQuesti due eventi, uno legato all'ascolto dell'interno, l'altro alla visualizzazione meccanica del suono, costituiscono insieme una cerniera. Prima di Laennec il suono agisce sul corpo come forma di cura. Con Laennec il corpo diventa la risorsa che permette di analizzare un malessere come diagnosi.\n\nNella tradizione sacra tibetana e nella notazione neumatica adiastematica gregoriana, il suono viene fissato attraverso segni che indicano il movimento della voce, segni che agiscono per suscitare un sentimento spirituale in chi canta.\n\n— Da qui la domanda di ricerca: perché il suono del corpo, sia in campo medico che sacro, ha preso la forma della linea? E il nucleo falsificabile: se questa ricorrenza dipenda dal medium che la produce, oppure da un'omologia più profonda con la struttura temporale del suono stesso."
  },
  {
    id: 4,
    kind: "content",
    title: "Three levels of mediation",
    body: "Hand-tool &nbsp;·&nbsp; Machine &nbsp;·&nbsp; Algorithm",
    image: null,
    notes: "Ho scelto di classificare la produzione della linea secondo tre livelli di mediazione: hand-tool, machine, algorithm.\n\nNell'hand-tool l'autore è dentro il gesto, in tempo reale; la linea porta l'impronta dell'espressività individuale. Le linee tibetane, i neumi, il polso cinese appartengono a questo livello.\n\nNella machine l'autore si sposta nel design dello strumento, o ne dipende. Il chimografo, il fonoautografo, lo sfigmografo, l'elettrocardiografo di Einthoven: qui la linea guadagna la rigidità di un meccanismo calibrato una volta per tutte.\n\nNell'algorithm l'autore è definito dai dati e da chi programma il software. Il destinatario cambia: può essere un'altra macchina — il modello riceve un array di numeri, esegue operazioni matematiche che hanno poca somiglianza percettiva con la linea che quello stesso segnale avrebbe generato su un fonoautografo. Eppure, quando il modello genera comunque una linea, quella linea resta la forma scelta per mostrare qualcosa a un occhio umano."
  },
  {
    id: 5,
    kind: "content",
    title: "Warburg",
    body: "Aby Warburg's Atlas Mnemosyne — an epistemological method, not an archive",
    image: null,
    notes: "Il metodo scelto per costruire l'Atlas of the Sound of the Body è l'Atlas Mnemosyne di Aby Warburg: un dispositivo epistemologico in cui il montaggio, la giustapposizione di immagini eterogenee, produce conoscenza attraverso la prossimità delle immagini.\n\nHo scelto Warburg anche per una vicinanza di problema, prima ancora che di metodo: Warburg affronta un oggetto difficile da osservare direttamente, la sopravvivenza di forme espressive attraverso tempi, tecniche e contesti diversi. Il mio oggetto di ricerca condivide questa stessa difficoltà — il suono del corpo è effimero, invisibile, irripetibile.\n\n[Tenere breve: una riga sola in slide, il resto solo a voce se c'è tempo. Su richiesta esplicita: meno Warburg, più lavoro proprio.]"
  },
  {
    id: 6,
    kind: "content",
    title: "The catalogue",
    body: "34 entries &nbsp;·&nbsp; 207 images &nbsp;·&nbsp; 9th century – 2025<br><span class='sub-small'>MED · NOT · SAC · ISC — medical and sacred sources</span>",
    image: null,
    // TODO: sostituire con screenshot reale di schede.html non appena la pagina torna a funzionare
    notes: "Il catalogo è composto da 34 schede, per un totale di 207 immagini, ordinate per fonte. Le schede si classificano in quattro categorie — MED, diagnostica e fisiologia del suono del corpo; NOT, notazione del suono sacro o speculativo; SAC, incarnazione sacra del suono; ISC, iscrizione meccanica senza lettore — e per area geografica di provenienza. L'arco temporale va dal IX secolo al 2025.\n\n[Mostrare qui lo screenshot del sito schede.html, appena risolto il problema di caricamento.]"
  },
  {
    id: 7,
    kind: "carousel",
    title: "Panels",
    body: "",
    images: [
      "Data/8_S3_2026_06_warburg_layout_test_panel_A_detail_pulse_treatise_diagram.jpg",
      "Data/9_S3_2026_06_warburg_layout_test_panel_A_detail_eeg_multitrace.jpg",
      "Data/10_S3_2026_06_warburg_layout_test_panel_A_detail_neume_hemodynamic.jpg",
      "Data/11_S3_2026_06_warburg_layout_test_panel_A_wall_view_70x100.jpg",
      "Data/12_S3_2026_06_warburg_layout_test_panel_A_close_view_70x100.jpg",
      "Data/47_S10_2026_07_warburg_layout_execution_own_images.jpg",
      "Data/41_S8_2026_07_free_layout_test_01.jpg",
      "Data/42_S8_2026_07_free_layout_test_02.jpg",
      "Data/43_S8_2026_07_free_layout_test_03.jpg",
      "Data/44_S8_2026_07_free_layout_test_04.jpg",
      "Data/45_S8_2026_07_free_layout_test_05.jpg",
      "Data/1_S1_2026_03_digital_layout_test_v1_color_passepartout.jpg",
      "Data/2_S1_2026_03_digital_layout_test_v2_bw_leveled.jpg",
      "Data/3_S1_2026_03_digital_layout_test_v3_color_no_passepartout.jpg",
      "Data/4_S1_2026_03_digital_layout_test_v4_variation.jpg",
      "Data/5_S1_2026_03_digital_layout_test_v5_variation_format_color.jpg"
    ],
    // NOTA: queste sono le foto digitali dei test (nuclei S1, S6, S7, S10 del sito di
    // documentazione) — non ancora le scansioni delle stampe fisiche su carta nera che porti
    // domani. Se le scansioni sono pronte prima, sostituire questo array con quelle.
    carouselInterval: 3.5,
    notes: "La prima operazione sono i panels. Ho livellato ogni immagine in bianco e nero, sfondo nero, linea bianca — un'operazione epistemica che fa emergere la qualità morfologica della linea, la sua struttura, la sua relazione con i livelli di mediazione. Ho costruito sei pannelli seguendo il layout di Warburg, tratti dai suoi pannelli 1, B, 8, 24, 26, e cinque con un layout libero sviluppato personalmente.\n\nAll'interno dei pannelli ho lavorato anche su un asse che chiamo care/art, giustapponendo linee di agency opposta, liturgico-mnemonica da un lato, diagnostica dall'altro. La linea che prescrive un canto e la linea che registra un battito cardiaco possono risultare, sulla pagina, quasi indistinguibili."
  },
  {
    id: 8,
    kind: "content",
    title: "Conclusion",
    body: "The line does not contain the sound, just as sound does not contain an already-defined line.<br><span class='sub-small'>A relation of translation, not of equivalence.</span>",
    image: null,
    notes: "Le operazioni sviluppate nel progetto — panels e pairs — rappresentano due relazioni possibili tra linea e suono. I panels osservano la linea nella sua autonomia, attraverso il montaggio e la prossimità tra forme diverse. Le pairs si muovono dalla linea verso il suono.\n\nEntrambe partono dalla stessa impossibilità: il suono non può essere recuperato interamente dalla sua rappresentazione. La linea non contiene il suono, così come il suono non contiene una linea già definita. Tra i due fenomeni esiste una relazione di traduzione, non di equivalenza.\n\nQui torna la domanda iniziale del progetto: se la linea domini la rappresentazione del suono perché imposta dal medium usato, o perché possiede una relazione più profonda con la struttura temporale del suono stesso.\n\nL'osservazione dei tre livelli di mediazione — hand-tool, machine, algorithm — mostra che il medium cambia continuamente. Gli strumenti cambiano, gli autori cambiano, gli scopi cambiano. Eppure la linea resta. Questa persistenza suggerisce che non sia una semplice conseguenza tecnica del medium, ma una forma particolarmente efficace per rendere percepibile un fenomeno temporale. Non si tratta quindi di un'identità tra suono e linea, ma di un'omologia tra due strutture temporali diverse.\n\nLa linea è una figura che migra dalla cosmologia alla fisiologia, dalla scrittura al suono."
  }
];
