'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { ChevronDown, BookOpen, ScrollText, Maximize2, Minimize2, Search, X, Map, Moon, Sun } from 'lucide-react';

const GLOSSARY_TERMS = [
  {
    term: "Selva oscura",
    definition: "Allegoria della condizione in cui versa Dante all'inizio del racconto: rappresenta il peccato, lo smarrimento morale e la perdita della ragione. A livello storico-politico, simboleggia l'anarchia e la corruzione del tempo."
  },
  {
    term: "Diritta via",
    definition: "Il percorso della virtù e del bene indicato dalla legge divina, che Dante ha smarrito cadendo nel torpore spirituale."
  },
  {
    term: "Colle (Dilettoso monte)",
    definition: "Simbolo della felicità terrena e della vita virtuosa. È la prima destinazione verso cui Dante si dirige sfuggendo alla selva, illuminata dai raggi della salvezza."
  },
  {
    term: "Sole (Pianeta)",
    definition: "Nell'astronomia tolemaica medievale era considerato un pianeta. Simboleggia Dio, la Provvidenza e la Grazia Divina che illumina ogni percorso."
  },
  {
    term: "Lonza",
    definition: "La prima delle tre fiere che sbarrano la strada. Felino agile (forse lince o leopardo) che simboleggia la lussuria, i piaceri sensibili e le fazioni politiche giovanili e seducenti."
  },
  {
    term: "Leone",
    definition: "Seconda fiera incontrata, dall'aspetto fiero e rabbioso. Rappresenta la superbia, l'orgoglio violento, l'abuso di forza e, politicamente, le mire egemoniche della Francia."
  },
  {
    term: "Lupa",
    definition: "L'ostacolo più insidioso, di magrezza estrema che non si sazia mai. Incarna l'avidità, la cupidigia, il desiderio incontrollabile di beni terreni e corruzione."
  },
  {
    term: "Veltro",
    definition: "Animale profetico antagonista della lupa. Simboleggia una misteriosa figura salvifica universale (non meglio identificata) che secondo Dante depurerà il mondo dall'avarizia."
  },
  {
    term: "Virgilio",
    definition: "Poeta e maestro dell'antichità romana che interviene per soccorrere Dante, inviato da forze divine superiori. È l'allegoria della Ragione terrena."
  },
  {
    term: "Beatrice",
    definition: "L'anima «più di me degna» citata da Virgilio. Antica amica di Dante in vita, ora spirito beato ed espressione allegorica della Verità rivelata e della Teologia."
  }
];

const SECTIONS = [
  { id: 'selva', name: 'La Selva', start: 1 },
  { id: 'colle', name: 'Il Colle', start: 13 },
  { id: 'fiere', name: 'Le Fiere', start: 31 },
  { id: 'virgilio', name: 'Virgilio', start: 61 },
];

const CANTO_TEXT_RAW = `Nel mezzo del cammin di nostra vita
mi ritrovai per una selva oscura,
ché la diritta via era smarrita.
Ahi quanto a dir qual era è cosa dura
esta selva selvaggia e aspra e forte
che nel pensier rinova la paura!
Tant' è amara che poco è più morte;
ma per trattar del ben ch'i' vi trovai,
dirò de l'altre cose ch'i' v'ho scorte.
Io non so ben ridir com' i' v'intrai,
tant' era pien di sonno a quel punto
che la verace via abbandonai.
Ma poi ch'i' fui al piè d'un colle giunto,
là dove terminava quella valle
che m'avea di paura il cor compunto,
guardai in alto e vidi le sue spalle
vestite già de' raggi del pianeta
che mena dritto altrui per ogne calle.
Allor fu la paura un poco queta,
che nel lago del cor m'era durata
la notte ch'i' passai con tanta pieta.
E come quei che con lena affannata,
uscito fuor del pelago a la riva,
si volge a l'acqua perigliosa e guata,
così l'animo mio, ch'ancor fuggiva,
si volse a retro a rimirar lo passo
che non lasciò già mai persona viva.
Poi ch'èi posato un poco il corpo lasso,
ripresi via per la piaggia diserta,
sì che 'l piè fermo sempre era 'l più basso.
Ed ecco, quasi al cominciar de l'erta,
una lonza leggera e presta molto,
che di pel macolato era coverta;
e non mi si partia dinanzi al volto,
anzi 'mpediva tanto il mio cammino,
ch'i' fui per ritornar più volte vòlto.
Temp' era dal principio del mattino,
e 'l sol montava 'n sù con quelle stelle
ch'eran con lui quando l'amor divino
mosse di prima quelle cose belle;
sì ch'a bene sperar m'era cagione
di quella fiera a la gaetta pelle
l'ora del tempo e la dolce stagione;
ma non sì che paura non mi desse
la vista che m'apparve d'un leone.
Questi parea che contra me venisse
con la test' alta e con rabbiosa fame,
sì che parea che l'aere ne tremesse.
Ed una lupa, che di tutte brame
sembiava carca ne la sua magrezza,
e molte genti fé già viver grame,
questa mi porse tanto di gravezza
con la paura ch'uscia di sua vista,
ch'io perdei la speranza de l'altezza.
E qual è quei che volontieri acquista,
e giugne 'l tempo che perder lo face,
che 'n tutti suoi pensier piange e s'attrista;
tal mi fece la bestia sanza pace,
che, venendomi 'ncontro, a poco a poco
mi ripigneva là dove 'l sol tace.
Mentre ch'i' rovinava in basso loco,
dinanzi a li occhi mi si fu offerto
chi per lungo silenzio parea fioco.
Quando vidi costui nel gran diserto,
«Miserere di me», gridai a lui,
«qual che tu sii, od ombra od omo certo!».
Rispuosemi: «Non omo, omo già fui,
e li parenti miei furon lombardi,
mantoani per patrïa ambedui.
Nacqui sub Iulio, ancor che fosse tardi,
e vissi a Roma sotto 'l buono Augusto
nel tempo de li dèi falsi e bugiardi.
Poeta fui, e cantai di quel giusto
figliuol d'Anchise che venne di Troia,
poi che 'l superbo Ilïón fu combusto.
Ma tu perché ritorni a tanta noia?
perché non sali il dilettoso monte
ch'è principio e cagion di tutta gioia?».
«Or se' tu quel Virgilio e quella fonte
che spandi di parlar sì largo fiume?»,
rispuos' io lui con vergognosa fronte.
«O de li altri poeti onore e lume,
vagliami 'l lungo studio e 'l grande amore
che m'ha fatto cercar lo tuo volume.
Tu se' lo mio maestro e 'l mio autore,
tu se' solo colui da cu' io tolsi
lo bello stilo che m'ha fatto onore.
Vedi la bestia per cu' io mi volsi;
aiutami da lei, famoso saggio,
ch'ella mi fa tremar le vene e i polsi».
«A te convien tenere altro vïaggio»,
rispuose, poi che lagrimar mi vide,
«se vuo' campar d'esto loco selvaggio;
ché questa bestia, per la qual tu gride,
non lascia altrui passar per la sua via,
ma tanto lo 'mpedisce che l'uccide;
e ha natura sì malvagia e ria,
che mai non empie la bramosa voglia,
e dopo 'l pasto ha più fame che pria.
Molti son li animali a cui s'ammoglia,
e più saranno ancora, infin che 'l veltro
verrà, che la farà morir con doglia.
Questi non ciberà terra né peltro,
ma sapïenza, amore e virtute,
e sua nazion sarà tra feltro e feltro.
Di quella umile Italia fia salute
per cui morì la vergine Cammilla,
Eurialo e Turno e Niso di ferute.
Questi la caccerà per ogne villa,
fin che l'avrà rimessa ne lo 'nferno,
là onde 'nvidia prima dipartilla.
Ond' io per lo tuo me' penso e discerno
che tu mi segui, e io sarò tua guida,
e trarotti di qui per loco etterno;
ove udirai le disperate strida,
vedrai li antichi spiriti dolenti,
ch'a la seconda morte ciascun grida;
e vederai color che son contenti
nel foco, perché speran di venire
quando che sia a le beate genti.
A le quai poi se tu vorrai salire,
anima fia a ciò più di me degna:
con lei ti lascerò nel mio partire;
ché quello imperador che là sù regna,
perch' i' fu' ribellante a la sua legge,
non vuol che 'n sua città per me si vegna.
In tutte parti impera e quivi regge;
quivi è la sua città e l'alto seggio:
oh felice colui cu' ivi elegge!».
E io a lui: «Poeta, io ti richeggio
per quello Dio che tu non conoscesti,
acciò ch'io fugga questo male e peggio,
che tu mi meni là dov' or dicesti,
sì ch'io veggia la porta di san Pietro
e color che tu fai cotanto mesti».
Allor si mosse, e io li tenni dietro.`;

const CANTO_LINES = CANTO_TEXT_RAW.split('\n').map((l, i) => ({ num: i + 1, text: l.trim() }));

const PARAPHRASES: Record<number, string> = {
  1: "A metà della vita umana, mi ritrovai in un bosco oscuro, avendo smarrito la retta via.",
  4: "Ah, quanto è difficile descrivere questa selva aspra, che al solo pensiero rinnova la paura!",
  7: "È così angosciante che la morte lo è poco di più; ma per dire del bene che vi trovai, racconterò le altre cose viste.",
  10: "Non so spiegare come vi entrai, tanto ero addormentato nel momento in cui abbandonai la verità.",
  13: "Ma arrivato ai piedi di un colle, dove finiva la valle che mi aveva impaurito,",
  16: "guardai in alto e vidi la sua cima già illuminata dal sole, che guida tutti rettamente.",
  19: "Allora si calmò un po' la paura nel profondo del cuore, provata quella notte con tanta angoscia.",
  22: "Come chi, col respiro affannato, uscito dal mare si volta a guardare l'acqua pericolosa,",
  25: "così l'animo mio ancora in fuga si voltò a guardare il passaggio che nessuno ha mai superato vivo.",
  28: "Dopo un po' di riposo, ripresi la salita lungo il pendio deserto, con passo faticoso.",
  31: "Ed ecco, quasi all'inizio della salita, una lonza agile e veloce, coperta di pelo maculato;",
  34: "non si allontanava, anzi mi bloccava il cammino, tanto che pensai spesso di tornare indietro.",
  37: "Era il primo mattino, e il sole sorgeva con le stelle che erano con lui all'inizio della Creazione;",
  40: "l'ora e la stagione primaverile mi davano speranza riguardo a quella fiera minacciosa;",
  43: "ma non abbastanza da non spaventarmi per l'apparizione improvvisa di un leone.",
  46: "Sembrava venirmi incontro con la testa alta e fame rabbiosa, tanto che persino l'aria tremava.",
  49: "E comparve una lupa, così magra da sembrare carica di ogni brama, causa di miseria per molti.",
  52: "Questa mi mise addosso tanta angoscia con il suo aspetto, che persi la speranza di raggiungere la cima.",
  55: "E come colui che guadagna volentieri, ma quando perde piange e si rattrista;",
  58: "così mi ridusse quella bestia, respingendomi piano piano verso il basso, verso il buio.",
  61: "Mentre precipitavo verso la valle buia, mi apparve qualcuno che sembrava fioco per il lungo silenzio.",
  64: "Quando lo vidi nel grande deserto, gli gridai: 'Abbi pietà di me, chiunque tu sia, ombra o uomo vivo!'",
  67: "Rispose: 'Non sono più un uomo vivo. I miei genitori furono lombardi, mantovani di nascita.'",
  70: "'Nacqui sotto Giulio Cesare, pur se tardi, e vissi a Roma sotto il buon Augusto, al tempo degli dèi falsi e bugiardi.'",
  73: "'Fui poeta, e cantai di Enea, il giusto figlio di Anchise, che giunse da Troia dopo che fu bruciata.'",
  76: "'Ma tu perché torni a tanta angoscia? Perché non sali il colle luminoso, principio di ogni gioia?'",
  79: "'Sei tu allora quel Virgilio, la fonte da cui sgorga un fiume così ampio di eloquenza?' risposi vergognandomi.",
  82: "'O onore e guida degli altri poeti, mi valgano il lungo studio e il grande amore con cui ho cercato la tua opera.'",
  85: "'Tu sei il mio maestro e il mio autore; tu solo sei colui da cui ho tratto il bello stile che mi ha dato onore.'",
  88: "'Guarda la bestia da cui sono fuggito; aiutami, famoso saggio, perché mi fa tremare vene e polsi.'",
  91: "'Devi fare un altro percorso', rispose vedendomi piangere, 'se vuoi salvarti da questo luogo selvaggio.'",
  94: "'Perché questa bestia, che ti fa gridare, non lascia passare nessuno per la sua via, ma lo uccide.'",
  97: "'Ha una natura così malvagia che la sua fame non si sazia mai, e dopo aver mangiato ha più fame di prima.'",
  100: "'Si accoppia con molti animali, e saranno sempre di più finché arriverà il Veltro, che la ucciderà dolorosamente.'",
  103: "'Costui non si nutrirà di terra o di denaro, ma di sapienza, amore e virtù; nascerà tra due panni umili.'",
  106: "'Sarà la salvezza dell'umile Italia, per cui morirono in battaglia la vergine Camilla, Eurialo, Turno e Niso.'",
  109: "'La scaccerà di città in città, finché non l'avrà rimessa nell'Inferno, da dove l'invidia originale la fece uscire.'",
  112: "'Perciò penso e giudico per il tuo bene che tu mi segua, e io sarò la tua guida fuori di qui.'",
  115: "'Ti porterò in un luogo eterno, dove sentirai urla disperate e vedrai gli antichi spiriti nel dolore della seconda morte;'",
  118: "'poi vedrai coloro che sono in pace nel fuoco del Purgatorio, perché sperano di giungere un giorno tra i beati.'",
  121: "'Alle quali anime beate, se poi vorrai salire, ti guiderà un'anima più degna di me (Beatrice): ti lascerò a lei;'",
  124: "'perché l'Imperatore dell'universo (Dio) non vuole che io entri nella sua città, poiché fui ribelle alla sua legge.'",
  127: "'Lui regna ovunque e lì governa direttamente; lì c'è la sua città e il suo alto trono: beato chi è eletto a farne parte!'",
  130: "E io a lui: 'Poeta, ti chiedo in nome di quel Dio che non hai conosciuto, affinché io sfugga a questo male e a uno peggiore,'",
  133: "'che tu mi conduca dove hai appena detto, in modo che io veda la porta di San Pietro e coloro che descrivi così tristi. Allora si mosse, e io lo seguii da dietro.'"
};
const getMappingForLine = (num: number): string[] => {
  if (num >= 1 && num <= 3) return ['q2', 'q1'];
  if (num >= 4 && num <= 12) return ['q1', 'q3'];
  if (num >= 13 && num <= 30) return ['q1', 'q3'];
  if (num >= 31 && num <= 60) return ['q4'];
  if (num >= 61 && num <= 136) return ['q5'];
  return [];
};

const QA_DATA = [
  {
    id: 'q1',
    question: "1. Dove si perde il personaggio Dante all'inizio del racconto? Dove si dirige, in un primo momento, per cercare di salvarsi?",
    answer: (
      <>
        Il viaggio di Dante si apre in uno spazio angoscioso e disorientante: la <strong>selva oscura</strong>. Da questa fitta e paurosa vegetazione, che coincide con una "valle" di disperazione spirituale, il protagonista riesce faticosamente a uscire, giungendo ai piedi di un <strong>colle</strong> (definito poi da Virgilio <em>"il dilettoso monte"</em>). Vedendo la cima del colle illuminata dai primi raggi del sole mattutino, Dante prova un temporaneo sollievo e decide di risalire il pendio desertico (<em>"la piaggia diserta"</em>) per mettersi in salvo.
      </>
    ),
    explanation: (
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li><strong>La Selva e la Valle:</strong> Non si tratta di un luogo semplicemente fisico, ma di uno spazio mentale e spirituale. Dante sottolinea l'angoscia della selva definendola con un accumulo di tre aggettivi: <em>"selvaggia e aspra e forte"</em>. Questa terna esprime la durezza del peccato, difficile da descrivere anche solo a parole. La selva si sviluppa in una "valle" che ha riempito di terrore il cuore del poeta.</li>
        <li><strong>La similitudine del naufrago:</strong> Per descrivere lo stato d'animo di Dante quando esce dalla selva ed è ai piedi del colle, il poeta utilizza una celebre similitudine (vv. 22-27). Si paragona a un naufrago che, scampato alla furia del mare (<em>"pelago"</em>), giunge a riva e si volta indietro a guardare l'acqua pericolosa.</li>
        <li><strong>Il Colle:</strong> Rappresenta la prima tappa del tentativo di redenzione autonoma. Dante cerca di risalire la china camminando in salita, annotando che <em>"il piè fermo sempre era 'l più basso"</em>, indicando la fatica fisica e l'esitazione morale.</li>
      </ul>
    ),
    references: (
      <div className="space-y-4">
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">Lo smarrimento nella selva (vv. 1-3)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Nel mezzo del cammin di nostra vita<br/>
            mi ritrovai per una selva oscura,<br/>
            ché la diritta via era smarrita.»
          </blockquote>
        </div>
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">L'arrivo al colle e la vista della luce (vv. 13-18)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Ma poi ch'i' fui al piè d'un colle giunto,<br/>
            là dove terminava quella valle<br/>
            che m'avea di paura il cor compunto,<br/>
            guardai in alto e vidi le sue spalle<br/>
            vestite già de' raggi del pianeta<br/>
            che mena dritto altrui per ogne calle.»
          </blockquote>
        </div>
      </div>
    )
  },
  {
    id: 'q2',
    question: '2. Che cosa significa l\'espressione "nel mezzo del cammin di nostra vita"? Che cosa si intende per "diritta via"?',
    answer: (
      <ul className="list-disc pl-5 space-y-2">
        <li>L'espressione <strong>"nel mezzo del cammin"</strong> fissa l'età del protagonista a <strong>35 anni</strong> e colloca cronologicamente gli eventi nel <strong>1300</strong> (l'anno del primo Giubileo della Chiesa).</li>
        <li>La <strong>"diritta via"</strong> è la strada della giustizia, della virtù morale e della corretta sottomissione alle leggi divine e naturali, che permette all'uomo di raggiungere la vera felicità spirituale e civile.</li>
      </ul>
    ),
    explanation: (
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li><strong>Il calcolo dell'età e il contesto filosofico:</strong> Nel mondo medievale, l'arco della vita umana era paragonato a un arco geometrico. Nel <em>Convivio</em>, lo stesso Dante scrive che il punto più alto si colloca a 35 anni, concezione che poggia anche sui <em>Salmi</em> (90, 10) in cui la durata della vita è di 70 anni.</li>
        <li><strong>L'aggettivo "nostra":</strong> Dante non scrive "mia vita", ma <em>"nostra vita"</em>, trasformando la sua vicenda personale in un viaggio universale: Dante rappresenta l'umanità intera.</li>
        <li><strong>Lo smarrimento della "diritta via":</strong> Il verbo <em>"era smarrita"</em> indica una condizione temporanea di confusione morale. Dante vi è caduto perché <em>"pien di sonno"</em> (v. 11), un torpore della coscienza.</li>
      </ul>
    ),
    references: (
      <div className="space-y-4">
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">Inizio del canto (vv. 1-3)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Nel mezzo del cammin di nostra vita<br/>
            mi ritrovai per una selva oscura,<br/>
            ché la diritta via era smarrita.»
          </blockquote>
        </div>
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">Lo stato di torpore spirituale (vv. 10-12)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Io non so ben ridir com' i' v'intrai,<br/>
            tant' era pien di sonno a quel punto<br/>
            che la verace via abbandonai.»
          </blockquote>
        </div>
      </div>
    )
  },
  {
    id: 'q3',
    question: '3. Quali sono i significati allegorici della selva oscura e del colle illuminato dal Sole?',
    answer: (
      <div className="space-y-2">
        <p>In accordo con la dottrina dei quattro sensi delle Scritture tipica del Medioevo, questi elementi racchiudono profondi significati allegorici:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>La selva oscura</strong> è l'allegoria del <strong>peccato</strong>, del disordine morale e dell'anarchia politica in cui versa l'umanità priva della guida dell'Impero e della Chiesa.</li>
          <li><strong>Il colle</strong> rappresenta la <strong>vita virtuosa</strong>, la felicità terrena e civile.</li>
          <li><strong>Il Sole</strong> rappresenta la <strong>Grazia divina</strong>, la Provvidenza e la Verità di Dio, unica luce capace di guidare l'uomo.</li>
        </ul>
      </div>
    ),
    explanation: (
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li><strong>La Selva (il Peccato e la Crisi Politica):</strong> Morale e individuale, è lo stato di degradazione dell'anima. Storicamente, rappresenta la crisi dell'ordine mondiale nel 1300, dominato dalla corruzione.</li>
        <li><strong>Il Colle (La felicità terrena):</strong> È il traguardo intermedio a cui l'uomo può aspirare attraverso l'esercizio delle virtù cardinali (prudenza, giustizia, fortezza, temperanza).</li>
        <li><strong>Il Sole (La luce divina):</strong> Definito da Dante <em>"il pianeta che mena dritto altrui per ogne calle"</em> (nell'astronomia tolemaica era considerato un pianeta). Simboleggia Dio e la sua legge immutabile.</li>
      </ul>
    ),
    references: (
      <div className="space-y-4">
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">La selva come luogo del peccato (vv. 4-6)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Ahi quanto a dir qual era è cosa dura<br/>
            esta selva selvaggia e aspra e forte<br/>
            che nel pensier rinova la paura!»
          </blockquote>
        </div>
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">La luce del Sole sul colle (vv. 16-18)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «...vidi le sue spalle<br/>
            vestite già de' raggi del pianeta<br/>
            che mena dritto altrui per ogne calle.»
          </blockquote>
        </div>
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">Virgilio definisce il colle (vv. 76-78)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Ma tu perché ritorni a tanta noia?<br/>
            perché non sali il dilettoso monte<br/>
            ch'è principio e cagion di tutta gioia?»
          </blockquote>
        </div>
      </div>
    )
  },
  {
    id: 'q4',
    question: '4. Quali creature malvagie impediscono a Dante di camminare verso la salvezza? Qual è il significato allegorico di ciascuna di esse?',
    answer: (
      <div className="space-y-2">
        <p>Mentre tenta di salire il colle, Dante viene respinto da tre belve voraci (le "tre fiere"):</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>La lonza</strong> (simbolo di <strong>lussuria</strong> e, politicamente, di Firenze divisa dalle fazioni).</li>
          <li><strong>Il leone</strong> (simbolo di <strong>superbia</strong> e, politicamente, dell'ambizione egemonica della monarchia francese).</li>
          <li><strong>La lupa</strong> (simbolo di <strong>cupidigia/avarizia</strong> e, politicamente, della Curia romana e del potere temporale del Papa).</li>
        </ol>
      </div>
    ),
    explanation: (
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li><strong>La Lonza (vv. 31-43):</strong> Agile e dal manto maculato (<em>"gaetta pelle"</em>). Rappresenta i piaceri sensibili e, politicamente, le fazioni dei Guelfi Bianchi e Neri che tormentavano Firenze.</li>
        <li><strong>Il Leone (vv. 44-48):</strong> Avanza con testa alta e rabbiosa fame. Rappresenta l'orgoglio smisurato, la sete di dominio e la corona francese che calpestava le leggi imperiali.</li>
        <li><strong>La Lupa (vv. 49-60):</strong> La bestia più pericolosa: la sua magrezza rivela un'avidità infinita (<em>"di tutte brame sembiava carca"</em>). Rappresenta la bramosia insaziabile di potere e denaro, il più grave male del secolo, incarnato dalla Roma papale. Respinge Dante <em>"là dove 'l sol tace"</em>.</li>
      </ul>
    ),
    references: (
      <div className="space-y-4">
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">La lonza (vv. 31-33)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Ed ecco, quasi al cominciar de l'erta,<br/>
            una lonza leggera e presta molto,<br/>
            che di pel macolato era coverta;»
          </blockquote>
        </div>
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">Il leone (vv. 45-48)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «...una vista che m'apparve d'un leone.<br/>
            Questi parea che contra me venisse<br/>
            con la test'alta e con rabbiosa fame,<br/>
            sì che parea che l'aere ne tremesse.»
          </blockquote>
        </div>
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">La lupa e il cedimento (vv. 49-54)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «Ed una lupa, che di tutte brame<br/>
            sembiava carca ne la sua magrezza...<br/>
            questa mi porse tanto di gravezza...<br/>
            ch'io perdei la speranza de l'altezza.»
          </blockquote>
        </div>
      </div>
    )
  },
  {
    id: 'q5',
    question: '5. La figura che Dante incontra mentre sta scappando gli dice che per salvarsi dovrà percorrere una strada diversa: quale? Chi è l\'anima "più di me degna" alla quale verrà affidato Dante alle soglie del Paradiso?',
    answer: (
      <ul className="list-disc pl-5 space-y-2">
        <li>La via alternativa è un <strong>"altro viaggio"</strong> di iniziazione spirituale, che richiede la discesa attraverso le voragini dell'<strong>Inferno</strong> (per conoscere la gravità del peccato) e la risalita della montagna del <strong>Purgatorio</strong> (per purificare l'anima).</li>
        <li>L'anima <em>"più degna"</em> a cui Virgilio lo affiderà alle soglie del Paradiso è <strong>Beatrice</strong>.</li>
      </ul>
    ),
    explanation: (
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li><strong>L'apparizione di Virgilio:</strong> Appare <em>"fioco per lungo silenzio"</em>. Allegoricamente indica che la Ragione umana è rimasta a lungo inascoltata dall'umanità sviata dal peccato.</li>
        <li><strong>L'impossibilità della salita diretta:</strong> Virgilio spiega che la lupa è insormontabile con le sole forze umane, finché non giungerà un misterioso salvatore, il <strong>Veltro</strong>.</li>
        <li><strong>I limiti di Virgilio e il ruolo di Beatrice:</strong> Virgilio può guidarlo nell'Inferno e nel Purgatorio, ma non in Paradiso. Essendo vissuto prima di Cristo, è considerato <em>"ribellante"</em> alla legge dell'Imperatore celeste. Per il regno dei beati necessita di Beatrice, che rappresenta la Teologia e la Verità Rivelata.</li>
      </ul>
    ),
    references: (
      <div className="space-y-4">
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">L'annuncio dell'altro viaggio (vv. 91-93)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «A te convien tenere altro vïaggio»,<br/>
            rispuose, poi che lagrimar mi vide,<br/>
            «se vuo' campar d'esto loco selvaggio;»
          </blockquote>
        </div>
        <div>
          <span className="text-sm text-text-muted font-mono mb-1 block">Il passaggio di consegne a Beatrice (vv. 121-123)</span>
          <blockquote className="border-l-2 border-accent-red/50 pl-4 italic text-text-primary">
            «A le quai poi se tu vorrai salire,<br/>
            anima fia a ciò più di me degna:<br/>
            con lei ti lascerò nel mio partire;»
          </blockquote>
        </div>
      </div>
    )
  }
];

function QAAccordionItem({ item, isOpen, onClick, isHighlighted = false }: { item: typeof QA_DATA[0], isOpen: boolean, onClick: () => void, isHighlighted?: boolean }) {
  return (
    <div id={item.id} className={`border border-border-color/60 rounded-xl overflow-hidden backdrop-blur-sm transition-all duration-500 ${isHighlighted ? 'border-accent-red shadow-[0_0_20px_rgba(107,30,22,0.15)] bg-bg-secondary/60' : 'bg-bg-secondary/40 hover:border-border-color/80'}`}>
      <button
        onClick={onClick}
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 focus:outline-none"
      >
        <h3 className="font-serif text-[1.125rem] sm:text-xl text-text-primary pr-4 leading-snug">
          {item.question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="mt-1 flex-shrink-0 text-accent-red"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-8 pt-2 space-y-8">
              
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-red/80" />
                  <h4 className="text-xs font-bold tracking-wider uppercase text-accent-red/80">Risposta</h4>
                </div>
                <div className="text-text-secondary leading-relaxed text-lg">
                  {item.answer}
                </div>
              </section>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-border-color to-transparent" />

              <section>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-text-muted" />
                  <h4 className="text-xs font-bold tracking-wider uppercase text-text-muted">Spiegazione Approfondita</h4>
                </div>
                <div className="text-text-muted text-base leading-relaxed">
                  {item.explanation}
                </div>
              </section>

              <section className="bg-bg-primary/50 p-5 rounded-lg border border-border-color/50">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-4 h-4 text-text-muted" />
                  <h4 className="text-xs font-bold tracking-wider uppercase text-text-muted">Riferimenti Testuali</h4>
                </div>
                <div className="text-text-secondary">
                  {item.references}
                </div>
              </section>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InteractiveVerseText({ text, query, onTermClick }: { text: string; query: string; onTermClick: (term: typeof GLOSSARY_TERMS[0]) => void }) {
  if (query) {
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'));
    return (
      <>
        {parts.map((part, index) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <span key={index} className="bg-accent-red/20 text-accent-red font-bold rounded px-0.5">{part}</span>
          ) : (
            part
          )
        )}
      </>
    );
  }

  // Glossary matching when no query
  const terms = ["selva oscura", "diritta via", "colle", "dilettoso monte", "pianeta", "lonza", "leone", "lupa", "veltro", "virgilio", "beatrice"];
  const regex = new RegExp(`\\b(${terms.join('|')})\\b`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => {
        const lowerPart = part.toLowerCase();
        if (terms.includes(lowerPart)) {
          let termData;
          if (lowerPart === 'colle' || lowerPart === 'dilettoso monte') termData = GLOSSARY_TERMS[2];
          else if (lowerPart === 'pianeta') termData = GLOSSARY_TERMS[3];
          else termData = GLOSSARY_TERMS.find(t => t.term.toLowerCase() === lowerPart) || GLOSSARY_TERMS.find(t => t.term.toLowerCase().startsWith(lowerPart));
          
          if (termData) {
            return (
              <button 
                key={index} 
                onClick={(e) => { e.stopPropagation(); onTermClick(termData!); }} 
                className="text-accent-red font-semibold decoration-accent-red/40 decoration-dashed underline underline-offset-4 pointer-events-auto"
              >
                {part}
              </button>
            );
          }
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

function BottomSheet({ term, onClose }: { term: typeof GLOSSARY_TERMS[0] | null, onClose: () => void }) {
  return (
    <AnimatePresence>
      {term && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            drag="y"
            dragConstraints={{ top: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, info) => { if (info.offset.y > 100) onClose(); }}
            className="fixed bottom-0 left-0 right-0 bg-bg-secondary rounded-t-3xl z-[70] p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] border-t border-border-color pb-10"
          >
            <div className="w-12 h-1.5 bg-border-color rounded-full mx-auto mb-6 opacity-50" />
            <h3 className="text-2xl font-bold text-accent-red font-serif mb-3">{term.term}</h3>
            <p className="text-text-secondary leading-relaxed text-base">{term.definition}</p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function BookCover({ onEnter }: { onEnter: (tab: 'text' | 'analysis' | 'glossary' | 'path') => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0, scale: 1.05 }} 
      className="fixed inset-0 bg-bg-primary/95 flex items-center justify-center p-4 sm:p-8 z-50 pattern-leather"
    >
      <div className="relative w-full max-w-md aspect-[2/3] bg-[#5a1c17] rounded-r-2xl rounded-l-md shadow-2xl flex flex-col items-center justify-center p-8 border border-[#300f0c] ring-2 ring-[#5a1c17]">
        {/* Ornaments */}
        <div className="absolute inset-4 border border-[#c5a059]/40 rounded-lg pointer-events-none" />
        <div className="absolute inset-5 border border-[#c5a059]/20 rounded-md pointer-events-none" />
        
        {/* Spine shadow */}
        <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />

        <div className="z-10 text-center space-y-10 w-full relative">
           <div className="space-y-4">
             <div className="flex justify-center text-[#c5a059] opacity-90 mb-6">
               <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                 <path d="M12 2L2 22h20L12 2z" />
                 <path d="M12 12l4 4-4 4-4-4 4-4z" />
               </svg>
             </div>
             <h1 className="font-serif text-5xl sm:text-6xl text-[#e8dcc3] tracking-widest font-bold drop-shadow-md">
               INFERNO
             </h1>
             <p className="font-serif text-2xl text-[#c5a059] tracking-widest uppercase">
               Canto I
             </p>
           </div>
           
           <div className="space-y-4 pt-10">
             <button onClick={() => onEnter('text')} className="w-full py-3 bg-[#e8dcc3]/5 hover:bg-[#e8dcc3]/10 border border-[#c5a059]/40 text-[#c5a059] transition-colors font-serif tracking-wider uppercase text-sm rounded">
               Apri alla Lettura
             </button>
             <button onClick={() => onEnter('path')} className="w-full py-3 bg-[#e8dcc3]/5 hover:bg-[#e8dcc3]/10 border border-[#c5a059]/40 text-[#c5a059] transition-colors font-serif tracking-wider uppercase text-sm rounded">
               Esplora il Percorso
             </button>
             <button onClick={() => onEnter('analysis')} className="w-full py-3 bg-[#e8dcc3]/5 hover:bg-[#e8dcc3]/10 border border-[#c5a059]/40 text-[#c5a059] transition-colors font-serif tracking-wider uppercase text-sm rounded">
               Studia l'Analisi
             </button>
             <button onClick={() => onEnter('glossary')} className="w-full py-3 bg-[#e8dcc3]/5 hover:bg-[#e8dcc3]/10 border border-[#c5a059]/40 text-[#c5a059] transition-colors font-serif tracking-wider uppercase text-sm rounded">
               Consulta il Glossario
             </button>
           </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function InfernoStudyGuide() {
  const [isCoverOpen, setIsCoverOpen] = useState(true);
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(['q1']));
  const [activeTab, setActiveTab] = useState<'text' | 'analysis' | 'glossary' | 'path'>('text');
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<typeof GLOSSARY_TERMS[0] | null>(null);
  const [openPathNode, setOpenPathNode] = useState<number | null>(0);
  const [highlightedQ, setHighlightedQ] = useState<string | null>(null);
  const [isReadingMode, setIsReadingMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showParaphrase, setShowParaphrase] = useState(false);
  const [isUIVisible, setIsUIVisible] = useState(true);
  const lastScrollY = useRef(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartX.current || !touchStartY.current) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchStartX.current - touchEndX;
    const diffY = touchStartY.current - touchEndY;
    
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      const tabs: ('text' | 'path' | 'analysis' | 'glossary')[] = ['text', 'path', 'analysis', 'glossary'];
      const currentIndex = tabs.indexOf(activeTab);
      if (diffX > 0 && currentIndex < tabs.length - 1) {
        setActiveTab(tabs[currentIndex + 1]);
        if(navigator.vibrate) navigator.vibrate(50);
      } else if (diffX < 0 && currentIndex > 0) {
        setActiveTab(tabs[currentIndex - 1]);
        if(navigator.vibrate) navigator.vibrate(50);
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const currentScrollY = e.currentTarget.scrollTop;
    if (currentScrollY <= 50) {
      setIsUIVisible(true);
      lastScrollY.current = currentScrollY;
    } else {
      const diff = currentScrollY - lastScrollY.current;
      if (diff > 15) {
        setIsUIVisible(false);
        lastScrollY.current = currentScrollY;
      } else if (diff < -15) {
        setIsUIVisible(true);
        lastScrollY.current = currentScrollY;
      }
    }
  };

  // Group CANTO_LINES into terzinas
  const terzineGroups: { startNum: number; lines: typeof CANTO_LINES; paraphrase: string }[] = [];
  let currentChunk: typeof CANTO_LINES = [];
  for (let i = 0; i < CANTO_LINES.length; i++) {
    const line = CANTO_LINES[i];
    currentChunk.push(line);
    if (currentChunk.length === 3 && line.num !== 135) {
      terzineGroups.push({
        startNum: currentChunk[0].num,
        lines: currentChunk,
        paraphrase: PARAPHRASES[currentChunk[0].num] || "Parafrasi non disponibile.",
      });
      currentChunk = [];
    } else if (line.num === 136) {
      terzineGroups.push({
        startNum: currentChunk[0].num,
        lines: currentChunk,
        paraphrase: PARAPHRASES[currentChunk[0].num] || "Parafrasi non disponibile.",
      });
      currentChunk = [];
    }
  }

  const filteredGroups = terzineGroups.filter(g => 
    !searchQuery || 
    g.lines.some(l => l.text.toLowerCase().includes(searchQuery.toLowerCase())) ||
    g.paraphrase.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEnter = (tab: 'text' | 'analysis' | 'glossary' | 'path') => {
    setActiveTab(tab);
    setIsCoverOpen(false);
  };

  const toggleItem = (id: string) => {
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleVerseClick = (lineNum: number) => {
    setSelectedVerse(lineNum);
    const mappedQs = getMappingForLine(lineNum);
    if (mappedQs.length > 0) {
        setOpenIds(prev => new Set([...prev, ...mappedQs]));
        const primaryTarget = mappedQs[0];
        setHighlightedQ(primaryTarget);
        
        setActiveTab('analysis');
        
        setTimeout(() => setHighlightedQ(null), 2500);
        
        setTimeout(() => {
            const container = document.getElementById('scroll-container');
            const el = document.getElementById(primaryTarget);
            if (container && el) {
                const y = el.offsetTop - 20;
                container.scrollTo({ top: y, behavior: 'smooth' });
            }
        }, 150);
    }
  };

  const scrollToVerse = (lineNum: number) => {
    const el = document.getElementById(`verse-${lineNum}`);
    const container = document.getElementById('scroll-container');
    if (el && container) {
      const y = el.offsetTop - 20;
      container.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence>
        {isCoverOpen && <BookCover onEnter={handleEnter} />}
      </AnimatePresence>

      <main 
        onTouchStart={handleTouchStart} 
        onTouchEnd={handleTouchEnd}
        className="fixed inset-0 flex flex-col bg-bg-primary overflow-hidden font-sans antialiased text-text-secondary"
      >
        <AnimatePresence>
          {!isReadingMode && isUIVisible && (
            <motion.header 
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 right-0 p-4 z-30 bg-bg-primary/90 backdrop-blur-md border-b border-border-color/80 shadow-sm text-center flex items-center justify-center"
            >
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[30vh] bg-accent-red-light/10 blur-[100px] rounded-full pointer-events-none" />
               <div className="flex-1" />
               <div className="text-center">
                 <h1 className="relative z-10 font-serif text-3xl text-text-primary font-medium tracking-tight">
                    Inferno <span className="text-accent-red italic">Canto I</span>
                 </h1>
                 <p className="relative z-10 text-text-muted text-xs mt-1 font-medium tracking-wide">
                    Guida Interattiva allo Studio
                 </p>
               </div>
               <div className="flex-1 flex justify-end">
                 <button
                   onClick={() => setIsDarkMode(!isDarkMode)}
                   className="relative z-10 p-2 rounded-full hover:bg-border-color/30 transition-colors text-text-muted hover:text-text-primary"
                 >
                   {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                 </button>
               </div>
            </motion.header>
          )}
        </AnimatePresence>

         <div 
           id="scroll-container" 
           onScroll={handleScroll} 
           onClick={() => { if (isReadingMode) setIsUIVisible(!isUIVisible); }}
           className={`flex-1 overflow-y-auto px-4 scroll-smooth ${isReadingMode ? 'pt-2 pb-24' : 'pt-24 pb-[100px]'}`}
         >
           {activeTab === 'text' && (
             <div className={`max-w-xl mx-auto animate-in fade-in zoom-in-95 duration-300 ${isReadingMode ? 'space-y-0' : 'space-y-0 pb-8'}`}>
               {!isReadingMode && (
                 <div className="mb-6 relative overflow-hidden rounded-xl h-48 border border-border-color/50 shadow-md">
                   <Image src="https://picsum.photos/seed/selva/800/400" alt="La Selva Oscura" fill className="object-cover object-bottom opacity-90 sepia-[.3]" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/30 to-transparent" />
                   <div className="absolute bottom-0 left-0 p-4 w-full">
                     <p className="text-accent-red font-serif text-lg font-bold">La Selva Oscura</p>
                     <p className="text-text-muted text-xs">Illustrazione di Gustave Doré, 1861</p>
                   </div>
                 </div>
               )}

               {!isReadingMode && (
                 <div className="mb-4 bg-border-color/20 border border-border-color/40 rounded-lg p-3 text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-inner gap-3">
                   <span className="text-accent-red/80 font-medium flex-1">Tocca un verso per visualizzare l'analisi.</span>
                   <div className="flex items-center gap-4 self-end sm:self-auto">
                     <label className="flex items-center cursor-pointer gap-2">
                       <span className="text-accent-red text-xs font-bold uppercase tracking-wider">Parafrasi</span>
                       <div className="relative">
                         <input 
                           type="checkbox" 
                           className="sr-only" 
                           checked={showParaphrase} 
                           onChange={() => setShowParaphrase(!showParaphrase)} 
                         />
                         <div className={`block w-10 h-6 rounded-full transition-colors ${showParaphrase ? 'bg-accent-red' : 'bg-border-color/80'}`}></div>
                         <div className={`dot absolute left-1 top-1 bg-bg-primary w-4 h-4 rounded-full transition-transform ${showParaphrase ? 'transform translate-x-4' : ''}`}></div>
                       </div>
                     </label>
                     <div className="h-4 w-px bg-border-color/80"></div>
                     <button 
                      onClick={() => setIsReadingMode(true)}
                      className="p-1.5 bg-accent-red/10 hover:bg-accent-red/20 text-accent-red rounded-md transition-colors"
                      aria-label="Modalità Lettura"
                     >
                       <Maximize2 className="w-4 h-4" />
                     </button>
                   </div>
                 </div>
               )}
               {!isReadingMode && (
                 <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x" style={{ scrollbarWidth: 'none' }}>
                   {SECTIONS.map(sec => (
                     <button 
                       key={sec.id}
                       onClick={() => scrollToVerse(sec.start)}
                       className="whitespace-nowrap px-4 py-1.5 bg-border-color/30 hover:bg-border-color/60 border border-border-color/60 text-accent-red text-xs font-bold uppercase tracking-wider rounded-full flex-shrink-0 snap-start transition-colors"
                     >
                       {sec.name}
                     </button>
                   ))}
                 </div>
               )}
               {!isReadingMode && (
                  <div className="mb-8 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-text-muted" />
                    </div>
                    <input
                      type="text"
                      placeholder="Cerca un verso o una parola..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="block w-full pl-9 pr-10 py-3 border border-border-color/80 rounded-xl leading-5 bg-bg-secondary/80 text-text-primary placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-accent-red/50 focus:border-accent-red/50 transition-colors shadow-sm"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-accent-red transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
               )}
               {filteredGroups.length === 0 && !isReadingMode && (
                 <div className="text-center py-12 text-text-muted">
                   Nessun verso trovato per "{searchQuery}"
                 </div>
               )}
               <div className={isReadingMode ? "bg-bg-secondary/60 p-6 sm:p-10 rounded-2xl border border-border-color/40 shadow-sm" : ""}>
                 {isReadingMode && (
                   <h2 className="text-center font-serif text-2xl text-accent-red mb-8 font-bold">Canto Primo</h2>
                 )}
                 {filteredGroups.map((group) => (
                   <div key={group.startNum} className={`mb-8 sm:mb-10 ${showParaphrase && !isReadingMode ? 'flex flex-col md:flex-row gap-4 items-stretch' : ''}`}>
                     <div className={`flex-1 space-y-1 ${showParaphrase && !isReadingMode ? 'md:w-1/2' : ''}`}>
                       {group.lines.map(({ num, text }) => {
                         const isHighlighted = !isReadingMode && selectedVerse === num;
                         return (
                           <div
                             key={num}
                             id={`verse-${num}`}
                             onClick={() => {
                               if (!isReadingMode) {
                                 handleVerseClick(num);
                               }
                             }}
                             className={`w-full text-left transition-colors flex gap-5 ${isReadingMode ? 'text-[1.15rem] sm:text-xl leading-[2.1] pointer-events-none px-2' : 'px-3 py-2.5 rounded-xl text-[1.05rem] leading-relaxed cursor-pointer'} ${isHighlighted ? 'bg-border-color/50 text-text-primary border-l-[4px] border-accent-red shadow-inner font-semibold' : isReadingMode ? 'text-text-primary' : 'text-text-primary hover:bg-border-color/30 border-l-[4px] border-transparent'}`}
                           >
                             <span className={`select-none w-8 text-right shrink-0 font-mono ${isReadingMode ? 'text-sm mt-2 text-text-muted/60' : 'text-xs mt-1.5 text-text-muted/60'} ${isHighlighted ? 'text-accent-red font-bold' : ''}`}>{num}</span>
                             <span className={`flex-1 font-serif tracking-wide ${isReadingMode ? 'text-text-primary' : ''} ${isReadingMode ? 'pointer-events-none' : ''}`}>
                               <InteractiveVerseText text={text} query={isReadingMode ? '' : searchQuery} onTermClick={setSelectedTerm} />
                             </span>
                           </div>
                         );
                       })}
                     </div>
                     {showParaphrase && !isReadingMode && (
                       <div className="flex-1 md:w-1/2 p-4 sm:p-5 bg-border-color/15 rounded-2xl border border-border-color/40 border-l-[4px] border-l-text-muted/60 text-text-primary text-[1.05rem] leading-relaxed shadow-sm flex flex-col justify-center">
                         <span className="text-text-muted text-[11px] font-bold uppercase tracking-widest block mb-3 flex items-center gap-2">
                           <span className="w-4 h-px bg-text-muted/40"></span>
                           <span>Parafrasi vv. {group.lines[0].num}-{group.lines[group.lines.length-1].num}</span>
                         </span>
                         <span className="font-serif italic text-text-primary/90">
                           <InteractiveVerseText text={group.paraphrase} query={isReadingMode ? '' : searchQuery} onTermClick={setSelectedTerm} />
                         </span>
                       </div>
                     )}
                   </div>
                 ))}
               </div>
             </div>
           )}

           {activeTab === 'path' && (
             <div className="max-w-xl mx-auto px-4 pb-12 pt-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="text-center mb-10">
                   <h2 className="font-serif text-3xl text-accent-red font-bold">Mappa del Canto</h2>
                   <p className="text-text-muted text-sm mt-2">Tocca le tappe per esplorare il viaggio di Dante</p>
                </div>
                
                <div className="relative">
                   <div className="absolute left-[26px] top-6 bottom-6 w-1 bg-border-color/40 rounded-full" />
                   
                   <div className="space-y-6 relative z-10">
                     {[
                       { id: 0, title: "La Selva Oscura", verses: "vv. 1-12", colorClass: "border-text-primary", desc: "Lo smarrimento in un luogo buio e terribile, simbolo del peccato e della perdita di orientamento morale individuale e dell'umanità." },
                       { id: 1, title: "Il Colle Illuminato", verses: "vv. 13-30", colorClass: "border-amber-500", desc: "Dante fuggiasco intravede la vetta di un colle illuminata dal sole (la Grazia divina) e cerca faticosamente di scalarlo per salvarsi." },
                       { id: 2, title: "Le Tre Fiere", verses: "vv. 31-60", colorClass: "border-accent-red", desc: "Lonza, Leone e Lupa (lussuria, superbia e avidità) sbarrano la strada, rigettando il poeta nella valle di tenebre e disperazione." },
                       { id: 3, title: "L'Incontro con Virgilio", verses: "vv. 61-136", colorClass: "border-blue-800 dark:border-blue-400", desc: "Nel buio riappare Virgilio, simbolo della Ragione umana: la redenzione è possibile solo tenendo un 'altro vïaggio' attraverso i tre regni, a partire dall'Inferno." }
                     ].map((node) => (
                       <div key={node.id} className="relative pl-16">
                         <button 
                           onClick={() => setOpenPathNode(openPathNode === node.id ? null : node.id)}
                           className={`absolute left-[15px] top-4 w-[24px] h-[24px] rounded-full border-[5px] bg-bg-primary shadow-sm flex items-center justify-center transition-transform hover:scale-110 z-20 ${node.colorClass}`}
                           aria-label={`Espandi tappa ${node.title}`}
                         />
                         <div 
                           onClick={() => setOpenPathNode(openPathNode === node.id ? null : node.id)}
                           className={`p-5 rounded-2xl border transition-all cursor-pointer ${openPathNode === node.id ? 'border-border-color shadow-md bg-border-color/20' : 'border-transparent bg-border-color/5 hover:bg-border-color/10'}`}
                         >
                           <h3 className="font-serif text-xl font-bold text-text-primary mb-1">{node.title}</h3>
                           <p className="text-accent-red text-xs font-semibold uppercase tracking-wide">{node.verses}</p>
                           <AnimatePresence>
                             {openPathNode === node.id && (
                               <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                 <p className="text-text-secondary text-[0.95rem] leading-relaxed mt-4 pt-4 border-t border-border-color/50">{node.desc}</p>
                               </motion.div>
                             )}
                           </AnimatePresence>
                         </div>
                       </div>
                     ))}
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'analysis' && (
             <div className="max-w-xl mx-auto space-y-4 pb-8 animate-in fade-in zoom-in-95 duration-300">
                <div className="mb-6 relative overflow-hidden rounded-xl h-48 border border-border-color/50 shadow-md">
                   <Image src="https://picsum.photos/seed/virgilio/800/400" alt="Dante e Virgilio" fill className="object-cover object-top opacity-90 sepia-[.3]" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/30 to-transparent" />
                   <div className="absolute bottom-0 left-0 p-4 w-full">
                     <p className="text-accent-red font-serif text-lg font-bold">L'Incontro con Virgilio</p>
                     <p className="text-text-muted text-xs">Illustrazione di Gustave Doré, 1861</p>
                   </div>
                </div>
                {QA_DATA.map((item) => (
                  <QAAccordionItem 
                    key={item.id} 
                    item={item} 
                    isOpen={openIds.has(item.id)} 
                    isHighlighted={highlightedQ === item.id}
                    onClick={() => toggleItem(item.id)} 
                  />
                ))}
                <footer className="text-center pt-8 pb-4 opacity-70 border-t border-border-color/50 mt-6">
                  <p className="text-text-muted text-sm font-serif italic">
                    "...e quindi uscimmo a riveder le stelle."
                  </p>
                </footer>
             </div>
           )}

           {activeTab === 'glossary' && (
             <div className="max-w-xl mx-auto space-y-4 pb-8 animate-in fade-in zoom-in-95 duration-300">
                {GLOSSARY_TERMS.map((item, i) => (
                  <div key={i} className="bg-bg-secondary/60 p-5 rounded-2xl border border-border-color/60 shadow-sm">
                    <h3 className="text-lg font-bold text-accent-red font-serif tracking-wide mb-2">{item.term}</h3>
                    <p className="text-text-secondary leading-relaxed text-sm">
                      {item.definition}
                    </p>
                  </div>
                ))}
             </div>
           )}
        </div>

        <AnimatePresence>
          {!isReadingMode && isUIVisible && (
            <motion.nav 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed bottom-0 w-full bg-bg-primary/95 backdrop-blur-xl border-t border-border-color/80 pb-4 pt-1 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-30"
            >
              <div className="flex justify-evenly items-center px-2">
                <button 
                  onClick={() => setActiveTab('text')} 
                  className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all w-[24%] ${activeTab === 'text' ? 'text-accent-red -translate-y-1' : 'text-text-muted hover:text-text-secondary'}`}
                >
                  <div className={`p-1.5 rounded-full mb-1 transition-colors ${activeTab === 'text' ? 'bg-accent-red/10' : ''}`}>
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
                  </div>
                  <span className="text-[10px] font-semibold tracking-wide uppercase">Testo</span>
                </button>

                <button 
                  onClick={() => setActiveTab('path')} 
                  className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all w-[24%] ${activeTab === 'path' ? 'text-accent-red -translate-y-1' : 'text-text-muted hover:text-text-secondary'}`}
                >
                  <div className={`p-1.5 rounded-full mb-1 transition-colors ${activeTab === 'path' ? 'bg-accent-red/10' : ''}`}>
                     <Map className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-semibold tracking-wide uppercase">Percorso</span>
                </button>

                <button 
                  onClick={() => setActiveTab('analysis')} 
                  className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all w-[24%] ${activeTab === 'analysis' ? 'text-accent-red -translate-y-1' : 'text-text-muted hover:text-text-secondary'}`}
                >
                  <div className={`p-1.5 rounded-full mb-1 transition-colors ${activeTab === 'analysis' ? 'bg-accent-red/10' : ''}`}>
                     <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-semibold tracking-wide uppercase">Analisi</span>
                </button>

                <button 
                  onClick={() => setActiveTab('glossary')} 
                  className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all w-[24%] ${activeTab === 'glossary' ? 'text-accent-red -translate-y-1' : 'text-text-muted hover:text-text-secondary'}`}
                >
                  <div className={`p-1.5 rounded-full mb-1 transition-colors ${activeTab === 'glossary' ? 'bg-accent-red/10' : ''}`}>
                     <ScrollText className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-semibold tracking-wide uppercase">Glossario</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isReadingMode && isUIVisible && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsReadingMode(false)}
              className="fixed bottom-8 right-6 sm:bottom-12 sm:right-12 z-50 bg-accent-red hover:bg-[#5a1912] text-bg-primary w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-accent-red-light/20 transition-colors"
              aria-label="Esci da Modalità Lettura"
            >
              <Minimize2 className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
        
        <BottomSheet term={selectedTerm} onClose={() => setSelectedTerm(null)} />

      </main>
    </>
  );
}
