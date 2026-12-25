import type { LessonTask } from '../types';

// Ez a fájl tartalmazza az összes előre definiált leckét.
// A valós alkalmazásban ezeket külön JSON fájlokból töltenénk be, 
// de a kliens oldali működéshez itt statikusan definiáljuk őket.

export interface PresetLesson {
  id: string;
  title: string;
  topic: string;
  level: string;
  tasks: LessonTask[];
}

const lecke_hol_talalom: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Elnézést, tudnál segíteni?", "options": ["Ignosce mihi, potesne me adiuvare?", "Salve, quid facis?", "Vale, ubi es?"], "correctAnswer": "Ignosce mihi, potesne me adiuvare?" } },
  { "type": "multipleChoice", "data": { "question": "Hol van a főtér?", "options": ["Ubi est forum?", "Quid est templum?", "Cur est via?"], "correctAnswer": "Ubi est forum?" } },
  { "type": "multipleChoice", "data": { "question": "Keresem a templomot.", "options": ["Templum quaero.", "Aquam bibo.", "In via sedeo."], "correctAnswer": "Templum quaero." } },
  { "type": "multipleChoice", "data": { "question": "Menj egyenesen!", "options": ["Vade recte!", "Veni huc!", "Fuge celeriter!"], "correctAnswer": "Vade recte!" } },
  { "type": "multipleChoice", "data": { "question": "Fordulj balra!", "options": ["Flecte ad sinistram!", "Flecte ad dextram!", "Sta hic!"], "correctAnswer": "Flecte ad sinistram!" } },
  { "type": "multipleChoice", "data": { "question": "Fordulj jobbra!", "options": ["Flecte ad dextram!", "Vade recte!", "Discede hinc!"], "correctAnswer": "Flecte ad dextram!" } },
  { "type": "multipleChoice", "data": { "question": "Messze van a fürdő?", "options": ["Suntne thermae procul?", "Ubi est puteus?", "Quis est senator?"], "correctAnswer": "Suntne thermae procul?" } },
  { "type": "multipleChoice", "data": { "question": "Nem, közel van.", "options": ["Non, prope est.", "Ita, procul est.", "Ubi est?"], "correctAnswer": "Non, prope est." } },
  { "type": "multipleChoice", "data": { "question": "Hol találom a kutat?", "options": ["Ubi puteum inveniam?", "Quid est aqua?", "Cur rides?"], "correctAnswer": "Ubi puteum inveniam?" } },
  { "type": "multipleChoice", "data": { "question": "A kapu előtt.", "options": ["Ante portam.", "Post murum.", "Sub ponte."], "correctAnswer": "Ante portam." } },
  { "type": "multipleChoice", "data": { "question": "A fal mögött.", "options": ["Post murum.", "Ante forum.", "In via."], "correctAnswer": "Post murum." } },
  { "type": "multipleChoice", "data": { "question": "Hol van a színház?", "options": ["Ubi est theatrum?", "Quis est actor?", "Quid est fabula?"], "correctAnswer": "Ubi est theatrum?" } },
  { "type": "multipleChoice", "data": { "question": "Menj keresztül a hídon!", "options": ["Transi per pontem!", "Sede sub arbore!", "Vade ad forum!"], "correctAnswer": "Transi per pontem!" } },
  { "type": "multipleChoice", "data": { "question": "Keresem a fogadót.", "options": ["Hospitium quaero.", "Cibum edo.", "Amicum video."], "correctAnswer": "Hospitium quaero." } },
  { "type": "multipleChoice", "data": { "question": "Itt van a fogadó.", "options": ["Hic est hospitium.", "Illic est mons.", "Ubi est domus?"], "correctAnswer": "Hic est hospitium." } },
  { "type": "multipleChoice", "data": { "question": "A fürdő mellett.", "options": ["Juxta thermas.", "Sub aqua.", "Ante scholam."], "correctAnswer": "Juxta thermas." } },
  { "type": "multipleChoice", "data": { "question": "Köszönöm a segítséget!", "options": ["Gratias pro auxilio!", "Ignosce mihi!", "Salve amice!"], "correctAnswer": "Gratias pro auxilio!" } },
  { "type": "multipleChoice", "data": { "question": "Szívesen.", "options": ["Libenter.", "Male.", "Nescio."], "correctAnswer": "Libenter." } },
  { "type": "multipleChoice", "data": { "question": "Hová vezet ez az út?", "options": ["Quo ducit haec via?", "Unde venis?", "Quis es tu?"], "correctAnswer": "Quo ducit haec via?" } },
  { "type": "multipleChoice", "data": { "question": "A városhoz.", "options": ["Ad urbem.", "In silvam.", "E domo."], "correctAnswer": "Ad urbem." } },
  { "type": "multipleChoice", "data": { "question": "Hol van a könyvtár?", "options": ["Ubi est bibliotheca?", "Ubi est schola?", "Ubi est taberna?"], "correctAnswer": "Ubi est bibliotheca?" } },
  { "type": "multipleChoice", "data": { "question": "A piac tele van emberekkel.", "options": ["Forum plenum est hominibus.", "Taberna vacua est.", "Via parva est."], "correctAnswer": "Forum plenum est hominibus." } },
  { "type": "multipleChoice", "data": { "question": "Kérlek, mutasd meg az utat!", "options": ["Quaeso, monstra mihi viam!", "Aperi portam!", "Claude librum!"], "correctAnswer": "Quaeso, monstra mihi viam!" } },
  { "type": "multipleChoice", "data": { "question": "Jó utat!", "options": ["Bonum iter!", "Bene vale!", "Ave Caesar!"], "correctAnswer": "Bonum iter!" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Hol?", "target": "Ubi?" }, { "known": "Hová?", "target": "Quo?" }, { "known": "Honnan?", "target": "Unde?" }, { "known": "Itt", "target": "Hic" }, { "known": "Ott", "target": "Illic" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Jobbra", "target": "Ad dextram" }, { "known": "Balra", "target": "Ad sinistram" }, { "known": "Egyenesen", "target": "Recte" }, { "known": "Vissza", "target": "Retro" }, { "known": "Körbe", "target": "Circum" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Kérlek", "target": "Quaeso" }, { "known": "Elnézést", "target": "Ignosce" }, { "known": "Köszönöm", "target": "Gratias" }, { "known": "Segíts", "target": "Adiuva" }, { "known": "Mutasd", "target": "Monstra" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Tér", "target": "Forum" }, { "known": "Templom", "target": "Templum" }, { "known": "Fürdő", "target": "Thermae" }, { "known": "Színház", "target": "Theatrum" }, { "known": "Bolt", "target": "Taberna" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Híd", "target": "Pons" }, { "known": "Kapu", "target": "Porta" }, { "known": "Fal", "target": "Murus" }, { "known": "Út", "target": "Via" }, { "known": "Lépcső", "target": "Gradus" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Közel", "target": "Prope" }, { "known": "Messze", "target": "Procul" }, { "known": "Előtt", "target": "Ante" }, { "known": "Mögött", "target": "Post" }, { "known": "Mellett", "target": "Juxta" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Fogadó", "target": "Hospitium" }, { "known": "Piac", "target": "Mercatus" }, { "known": "Könyvtár", "target": "Bibliotheca" }, { "known": "Kút", "target": "Puteus" }, { "known": "Szobor", "target": "Statua" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Keres", "target": "Quaerit" }, { "known": "Talál", "target": "Invenit" }, { "known": "Megy", "target": "It" }, { "known": "Mutat", "target": "Monstrat" }, { "known": "Lát", "target": "Videt" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Ember", "target": "Homo" }, { "known": "Tömeg", "target": "Turba" }, { "known": "Matróz", "target": "Nauta" }, { "known": "Katona", "target": "Miles" }, { "known": "Polgár", "target": "Civis" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Első", "target": "Primus" }, { "known": "Második", "target": "Secundus" }, { "known": "Utolsó", "target": "Ultimus" }, { "known": "Kicsi", "target": "Parvus" }, { "known": "Nagy", "target": "Magnus" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Észak", "target": "Septentrio" }, { "known": "Dél", "target": "Meridies" }, { "known": "Kelet", "target": "Oriens" }, { "known": "Nyugat", "target": "Occidens" }, { "known": "Város", "target": "Urbs" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Épület", "target": "Aedificium" }, { "known": "Ház", "target": "Domus" }, { "known": "Kert", "target": "Hortus" }, { "known": "Oszlop", "target": "Columna" }, { "known": "Boltív", "target": "Arcus" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Víz", "target": "Aqua" }, { "known": "Bor", "target": "Vinum" }, { "known": "Kenyér", "target": "Panis" }, { "known": "Pénz", "target": "Pecunia" }, { "known": "Érme", "target": "Nummus" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Gyors", "target": "Celer" }, { "known": "Lassú", "target": "Lentus" }, { "known": "Hosszú", "target": "Longus" }, { "known": "Rövid", "target": "Brevis" }, { "known": "Nehéz", "target": "Difficilis" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Tanácsház", "target": "Curia" }, { "known": "Csarnok", "target": "Basilica" }, { "known": "Szószék", "target": "Rostra" }, { "known": "Bérház", "target": "Insula" }, { "known": "Szentély", "target": "Sacellum" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Menj", "target": "Vade" }, { "known": "Gyere", "target": "Veni" }, { "known": "Állj meg", "target": "Consiste" }, { "known": "Nézz", "target": "Specta" }, { "known": "Hallgass", "target": "Audi" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Azonnal", "target": "Statim" }, { "known": "Később", "target": "Postea" }, { "known": "Mindig", "target": "Semper" }, { "known": "Soha", "target": "Numquam" }, { "known": "Most", "target": "Nunc" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Biztos", "target": "Certus" }, { "known": "Bizonytalan", "target": "Incertus" }, { "known": "Jó", "target": "Bonus" }, { "known": "Rossz", "target": "Malus" }, { "known": "Igaz", "target": "Verus" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Út", "target": "Iter" }, { "known": "Utca", "target": "Via" }, { "known": "Gyalogút", "target": "Semita" }, { "known": "Kereszteződés", "target": "Compitum" }, { "known": "Irány", "target": "Cursus" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Segítség", "target": "Auxilium" }, { "known": "Remény", "target": "Spes" }, { "known": "Béke", "target": "Pax" }, { "known": "Üdvözlet", "target": "Salutatio" }, { "known": "Bölcsesség", "target": "Sapientia" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Szép", "target": "Pulcher" }, { "known": "Csúnya", "target": "Foedus" }, { "known": "Erős", "target": "Fortis" }, { "known": "Okos", "target": "Sapiens" }, { "known": "Bátor", "target": "Audax" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Térkép", "target": "Tabula" }, { "known": "Tinta", "target": "Atramentum" }, { "known": "Írás", "target": "Scriptura" }, { "known": "Levél", "target": "Epistula" }, { "known": "Könyv", "target": "Liber" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Igen", "target": "Ita" }, { "known": "Nem", "target": "Non" }, { "known": "Vagy", "target": "Aut" }, { "known": "És", "target": "Et" }, { "known": "De", "target": "Sed" }] } },
  { "type": "matching", "data": { "pairs": [{ "known": "Tanár", "target": "Magister" }, { "known": "Diák", "target": "Discipulus" }, { "known": "Szolga", "target": "Servus" }, { "known": "Úr", "target": "Dominus" }, { "known": "Barát", "target": "Amicus" }] } }
];

const lecke_legyunk_baratok: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Szeretlek.", "options": ["Te amo.", "Te video.", "Te audio."], "correctAnswer": "Te amo." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szerelem", "target": "amor" }, { "known": "szív", "target": "cor" }, { "known": "csók", "target": "basium" }, { "known": "ajándék", "target": "donum" }, { "known": "életem", "target": "vita mea" }] } },
  { "type": "multipleChoice", "data": { "question": "Szép vagy.", "options": ["Pulchra es.", "Fortis es.", "Sapiens es."], "correctAnswer": "Pulchra es." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szem", "target": "oculus" }, { "known": "haj", "target": "capillus" }, { "known": "arc", "target": "facies" }, { "known": "ajak", "target": "labium" }, { "known": "kéz", "target": "manus" }] } },
  { "type": "multipleChoice", "data": { "question": "Tetszel nekem.", "options": ["Mihi places.", "Me tenes.", "Te laudo."], "correctAnswer": "Mihi places." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szép", "target": "pulcher" }, { "known": "jóképű", "target": "formosus" }, { "known": "kedves", "target": "benignus" }, { "known": "édes", "target": "dulcis" }, { "known": "tiszta", "target": "purus" }] } },
  { "type": "multipleChoice", "data": { "question": "Legyünk barátok.", "options": ["Simus amici.", "Erimus hostes.", "Sumus servi."], "correctAnswer": "Simus amici." } },
  { "type": "matching", "data": { "pairs": [{ "known": "barát", "target": "amicus" }, { "known": "barátnő", "target": "amica" }, { "known": "társ", "target": "socius" }, { "known": "hűség", "target": "fides" }, { "known": "bizalom", "target": "fiducia" }] } },
  { "type": "multipleChoice", "data": { "question": "Akarsz velem sétálni?", "options": ["Visne mecum ambulare?", "Visne mecum edere?", "Visne mecum pugnare?"], "correctAnswer": "Visne mecum ambulare?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "sétál", "target": "ambulat" }, { "known": "beszélget", "target": "colloquitur" }, { "known": "nevet", "target": "ridet" }, { "known": "énekel", "target": "cantat" }, { "known": "táncol", "target": "saltat" }] } },
  { "type": "multipleChoice", "data": { "question": "Te vagy az életem.", "options": ["Tu es vita mea.", "Tu es lux mea.", "Tu es spes mea."], "correctAnswer": "Tu es vita mea." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fény", "target": "lux" }, { "known": "remény", "target": "spes" }, { "known": "csillag", "target": "stella" }, { "known": "hold", "target": "luna" }, { "known": "nap", "target": "sol" }] } },
  { "type": "multipleChoice", "data": { "question": "Adj egy csókot!", "options": ["Da mihi basium!", "Da mihi aquam!", "Da mihi panem!"], "correctAnswer": "Da mihi basium!" } },
  { "type": "matching", "data": { "pairs": [{ "known": "ad", "target": "dat" }, { "known": "kér", "target": "rogat" }, { "known": "kap", "target": "accipit" }, { "known": "küld", "target": "mittit" }, { "known": "hoz", "target": "affert" }] } },
  { "type": "multipleChoice", "data": { "question": "Szeretsz engem?", "options": ["Amasne me?", "Videsne me?", "Audisne me?"], "correctAnswer": "Amasne me?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "virág", "target": "flos" }, { "known": "rózsa", "target": "rosa" }, { "known": "levél", "target": "epistula" }, { "known": "gyűrű", "target": "anulus" }, { "known": "ékszer", "target": "ornamentum" }] } },
  { "type": "multipleChoice", "data": { "question": "Mindig rád gondolok.", "options": ["Semper de te cogito.", "Saepe te video.", "Numquam te audio."], "correctAnswer": "Semper de te cogito." } },
  { "type": "matching", "data": { "pairs": [{ "known": "mindig", "target": "semper" }, { "known": "gyakran", "target": "saepe" }, { "known": "néha", "target": "interdum" }, { "known": "soha", "target": "numquam" }, { "known": "most", "target": "nunc" }] } },
  { "type": "multipleChoice", "data": { "question": "Nagyon kedves vagy.", "options": ["Benignissima es.", "Crudele es.", "Tristis es."], "correctAnswer": "Benignissima es." } },
  { "type": "matching", "data": { "pairs": [{ "known": "boldog", "target": "laetus" }, { "known": "szomorú", "target": "tristis" }, { "known": "fáradt", "target": "fessus" }, { "known": "vidám", "target": "hilaris" }, { "known": "csendes", "target": "tacitus" }] } },
  { "type": "multipleChoice", "data": { "question": "Együtt vagyunk.", "options": ["Una sumus.", "Soli sumus.", "Procul sumus."], "correctAnswer": "Una sumus." } },
  { "type": "matching", "data": { "pairs": [{ "known": "együtt", "target": "una" }, { "known": "egyedül", "target": "solus" }, { "known": "közel", "target": "prope" }, { "known": "távol", "target": "procul" }, { "known": "szemben", "target": "adversus" }] } },
  { "type": "multipleChoice", "data": { "question": "Te vagy az egyetlen nekem.", "options": ["Tu sola mihi es.", "Tu prima es.", "Tu bona es."], "correctAnswer": "Tu sola mihi es." } },
  { "type": "matching", "data": { "pairs": [{ "known": "első", "target": "primus" }, { "known": "utolsó", "target": "ultimus" }, { "known": "egyetlen", "target": "solus" }, { "known": "másik", "target": "alter" }, { "known": "minden", "target": "omnis" }] } },
  { "type": "multipleChoice", "data": { "question": "Hűséges leszek hozzád.", "options": ["Fidus tibi ero.", "Malus tibi ero.", "Parvus tibi ero."], "correctAnswer": "Fidus tibi ero." } },
  { "type": "matching", "data": { "pairs": [{ "known": "ígéret", "target": "promissum" }, { "known": "eskü", "target": "iusiurandum" }, { "known": "szó", "target": "verbum" }, { "known": "igazság", "target": "veritas" }, { "known": "hazugság", "target": "mendacium" }] } },
  { "type": "multipleChoice", "data": { "question": "Gyönyörű a mosolyod.", "options": ["Risus tuus pulcherrimus est.", "Vox tua magna est.", "Caput tuum parvum est."], "correctAnswer": "Risus tuus pulcherrimus est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "mosoly", "target": "risus" }, { "known": "hang", "target": "vox" }, { "known": "illat", "target": "odor" }, { "known": "szín", "target": "color" }, { "known": "alak", "target": "forma" }] } },
  { "type": "multipleChoice", "data": { "question": "Vegyél el feleségül!", "options": ["Duce me in matrimonium!", "Veni huc!", "Audi me!"], "correctAnswer": "Duce me in matrimonium!" } },
  { "type": "matching", "data": { "pairs": [{ "known": "házasság", "target": "matrimonium" }, { "known": "feleség", "target": "uxor" }, { "known": "férj", "target": "maritus" }, { "known": "vőlegény", "target": "sponsus" }, { "known": "menyasszony", "target": "sponsa" }] } },
  { "type": "multipleChoice", "data": { "question": "Szeretnék veled lenni.", "options": ["Tecum esse volo.", "Sine te esse volo.", "Contra te esse volo."], "correctAnswer": "Tecum esse volo." } },
  { "type": "matching", "data": { "pairs": [{ "known": "akar", "target": "vult" }, { "known": "tud", "target": "scit" }, { "known": "remél", "target": "sperat" }, { "known": "fél", "target": "timet" }, { "known": "mer", "target": "audet" }] } },
  { "type": "multipleChoice", "data": { "question": "Te vagy a legszebb lány.", "options": ["Tu es puella pulcherrima.", "Tu es femina senex.", "Tu es puer parvus."], "correctAnswer": "Tu es puella pulcherrima." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fiatal", "target": "iuvenis" }, { "known": "öreg", "target": "senex" }, { "known": "szép", "target": "formosus" }, { "known": "csúnya", "target": "foedus" }, { "known": "erős", "target": "validus" }] } },
  { "type": "multipleChoice", "data": { "question": "Ne menj el!", "options": ["Noli discedere!", "Noli dormire!", "Noli ridere!"], "correctAnswer": "Noli discedere!" } },
  { "type": "matching", "data": { "pairs": [{ "known": "marad", "target": "manet" }, { "known": "távozik", "target": "discedit" }, { "known": "jön", "target": "venit" }, { "known": "megy", "target": "it" }, { "known": "fut", "target": "currit" }] } },
  { "type": "multipleChoice", "data": { "question": "Itt vagyok neked.", "options": ["Hic tibi sum.", "Illic tibi sum.", "Ubi tibi sum."], "correctAnswer": "Hic tibi sum." } },
  { "type": "matching", "data": { "pairs": [{ "known": "itt", "target": "hic" }, { "known": "ott", "target": "illic" }, { "known": "mindenhol", "target": "ubique" }, { "known": "sehol", "target": "nusquam" }, { "known": "valahol", "target": "alibi" }] } },
  { "type": "multipleChoice", "data": { "question": "Ezt neked adom.", "options": ["Hoc tibi do.", "Hoc a te capio.", "Hoc per te mitto."], "correctAnswer": "Hoc tibi do." } },
  { "type": "matching", "data": { "pairs": [{ "known": "ad", "target": "do" }, { "known": "adsz", "target": "das" }, { "known": "ad (ő)", "target": "dat" }, { "known": "adunk", "target": "damus" }, { "known": "adnak", "target": "dant" }] } },
  { "type": "multipleChoice", "data": { "question": "Bízz bennem.", "options": ["Confide mihi.", "Time me.", "Odi me."], "correctAnswer": "Confide mihi." } },
  { "type": "matching", "data": { "pairs": [{ "known": "hisz", "target": "credit" }, { "known": "remél", "target": "sperat" }, { "known": "szeret", "target": "amat" }, { "known": "vágyik", "target": "optat" }, { "known": "gondol", "target": "putat" }] } },
  { "type": "multipleChoice", "data": { "question": "Te vagy az én hősöm.", "options": ["Tu es heros meus.", "Tu es hostis meus.", "Tu es servus meus."], "correctAnswer": "Tu es heros meus." } },
  { "type": "matching", "data": { "pairs": [{ "known": "bátor", "target": "fortis" }, { "known": "félénk", "target": "timidus" }, { "known": "erős", "target": "validus" }, { "known": "gyenge", "target": "debilis" }, { "known": "híres", "target": "nobilis" }] } },
  { "type": "multipleChoice", "data": { "question": "Isten veled, szerelmem!", "options": ["Vale, amor meus!", "Salve, amice!", "Ave, Caesar!"], "correctAnswer": "Vale, amor meus!" } },
  { "type": "matching", "data": { "pairs": [{ "known": "üdvözlet", "target": "salutatio" }, { "known": "búcsú", "target": "valedictio" }, { "known": "öröm", "target": "gaudium" }, { "known": "fájdalom", "target": "dolor" }, { "known": "könny", "target": "lacrima" }] } },
  { "type": "multipleChoice", "data": { "question": "Enyém vagy.", "options": ["Meus es.", "Tuum sum.", "Noster est."], "correctAnswer": "Meus es." } },
  { "type": "matching", "data": { "pairs": [{ "known": "enyém", "target": "meus" }, { "known": "tiéd", "target": "tuus" }, { "known": "övé", "target": "suus" }, { "known": "miénk", "target": "noster" }, { "known": "tiétek", "target": "vester" }] } }
];

const lecke_meselj_magadrol: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A nevem Viktor.", "options": ["Nomen meum Viktor est.", "Quis es te?", "Ubi habitas?"], "correctAnswer": "Nomen meum Viktor est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Én", "target": "Ego" }, { "known": "Te", "target": "Tu" }, { "known": "Mi", "target": "Nos" }, { "known": "Ti", "target": "Vos" }, { "known": "Név", "target": "Nomen" }] } },
  { "type": "multipleChoice", "data": { "question": "Hány éves vagy?", "options": ["Quot annos natus es?", "Quomodo vales?", "Unde venis?"], "correctAnswer": "Quot annos natus es?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Vagyok", "target": "Sum" }, { "known": "Vagy", "target": "Es" }, { "known": "Van", "target": "Est" }, { "known": "Vagyunk", "target": "Sumus" }, { "known": "Vannak", "target": "Sunt" }] } },
  { "type": "multipleChoice", "data": { "question": "Húsz éves vagyok.", "options": ["Viginti annos natus sum.", "Decem annos natus sum.", "Puer bonus sum."], "correctAnswer": "Viginti annos natus sum." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Egy", "target": "Unus" }, { "known": "Kettő", "target": "Duo" }, { "known": "Három", "target": "Tres" }, { "known": "Négy", "target": "Quattuor" }, { "known": "Öt", "target": "Quinque" }] } },
  { "type": "multipleChoice", "data": { "question": "Rómában lakom.", "options": ["Romae habito.", "In silva curro.", "Ad forum eo."], "correctAnswer": "Romae habito." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Hat", "target": "Sex" }, { "known": "Hét", "target": "Septem" }, { "known": "Nyolc", "target": "Octo" }, { "known": "Kilenc", "target": "Novem" }, { "known": "Tíz", "target": "Decem" }] } },
  { "type": "multipleChoice", "data": { "question": "Magyarországról jövök.", "options": ["Ex Hungaria venio.", "In Italia sum.", "Germaniam video."], "correctAnswer": "Ex Hungaria venio." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Húsz", "target": "Viginti" }, { "known": "Száz", "target": "Centum" }, { "known": "Ezer", "target": "Mille" }, { "known": "Év", "target": "Annus" }, { "known": "Élet", "target": "Vita" }] } },
  { "type": "multipleChoice", "data": { "question": "Diák vagyok.", "options": ["Discipulus sum.", "Magister vagyok.", "Agricola laborat."], "correctAnswer": "Discipulus sum." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Tanuló", "target": "Discipulus" }, { "known": "Tanár", "target": "Magister" }, { "known": "Orvos", "target": "Medicus" }, { "known": "Katona", "target": "Miles" }, { "known": "Művész", "target": "Artifex" }] } },
  { "type": "multipleChoice", "data": { "question": "Szeretem a latin nyelvet.", "options": ["Linguam Latinam amo.", "Librum lego.", "In via ambulo."], "correctAnswer": "Linguam Latinam amo." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Szeret", "target": "Amat" }, { "known": "Lakik", "target": "Habitat" }, { "known": "Jön", "target": "Venit" }, { "known": "Mond", "target": "Dicit" }, { "known": "Lát", "target": "Videt" }] } },
  { "type": "multipleChoice", "data": { "question": "Ki vagy te?", "options": ["Quis es tu?", "Quid est hoc?", "Cur rides?"], "correctAnswer": "Quis es tu?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Fiú", "target": "Puer" }, { "known": "Lány", "target": "Puella" }, { "known": "Férfi", "target": "Vir" }, { "known": "Nő", "target": "Femina" }, { "known": "Gyermek", "target": "Infans" }] } },
  { "type": "multipleChoice", "data": { "question": "Boldog vagyok.", "options": ["Laetus sum.", "Tristis sum.", "Fessus sum."], "correctAnswer": "Laetus sum." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Boldog", "target": "Laetus" }, { "known": "Szomorú", "target": "Tristis" }, { "known": "Fáradt", "target": "Fessus" }, { "known": "Okos", "target": "Sapiens" }, { "known": "Bátor", "target": "Fortis" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol laksz?", "options": ["Ubi habitas?", "Quo vadis?", "Quid facis?"], "correctAnswer": "Ubi habitas?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Város", "target": "Urbs" }, { "known": "Falu", "target": "Vicus" }, { "known": "Ház", "target": "Domus" }, { "known": "Kert", "target": "Hortus" }, { "known": "Mező", "target": "Campus" }] } },
  { "type": "multipleChoice", "data": { "question": "Tanulok.", "options": ["Disco.", "Doceo.", "Dormio."], "correctAnswer": "Disco." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Üdv", "target": "Salve" }, { "known": "Isten veled", "target": "Vale" }, { "known": "Igen", "target": "Ita" }, { "known": "Nem", "target": "Non" }, { "known": "Köszönöm", "target": "Gratias" }] } },
  { "type": "multipleChoice", "data": { "question": "Örülök, hogy találkoztunk.", "options": ["Gaudeo te videre.", "Ubi est forum?", "Nomen est mihi."], "correctAnswer": "Gaudeo te videre." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Barát", "target": "Amicus" }, { "known": "Család", "target": "Familia" }, { "known": "Apa", "target": "Pater" }, { "known": "Anya", "target": "Mater" }, { "known": "Testvér", "target": "Frater" }] } }
];

const lecke_segits_kerlek: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Mi a neved?", "options": ["Quod nomen est tibi?", "Ubi habitas?", "Quid facis?"], "correctAnswer": "Quod nomen est tibi?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Ki?", "target": "Quis?" }, { "known": "Mi?", "target": "Quid?" }, { "known": "Mikor?", "target": "Quando?" }, { "known": "Miért?", "target": "Cur?" }, { "known": "Hogyan?", "target": "Quomodo?" }] } },
  { "type": "multipleChoice", "data": { "question": "Hogy vagy?", "options": ["Quomodo vales?", "Quod est hoc?", "Quis venit?"], "correctAnswer": "Quomodo vales?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Jól", "target": "Bene" }, { "known": "Rosszul", "target": "Male" }, { "known": "Úgy-ahogy", "target": "Varius" }, { "known": "Nagyon", "target": "Valde" }, { "known": "Te?", "target": "Et tu?" }] } },
  { "type": "multipleChoice", "data": { "question": "Segíthetek?", "options": ["Possumne te adiuvare?", "Visne edere?", "Scisne viam?"], "correctAnswer": "Possumne te adiuvare?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Kérlek", "target": "Quaeso" }, { "known": "Köszönöm", "target": "Gratias" }, { "known": "Igen", "target": "Ita" }, { "known": "Nem", "target": "Non" }, { "known": "Segítség!", "target": "Auxilium!" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a fórum?", "options": ["Ubi est forum?", "Quo vadis?", "Unde venis?"], "correctAnswer": "Ubi est forum?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Hol?", "target": "Ubi?" }, { "known": "Hová?", "target": "Quo?" }, { "known": "Honnan?", "target": "Unde?" }, { "known": "Merre?", "target": "Qua?" }, { "known": "Melyik?", "target": "Uter?" }] } },
  { "type": "multipleChoice", "data": { "question": "Mennyi az idő?", "options": ["Quota hora est?", "Quanti constat?", "Qualis dies est?"], "correctAnswer": "Quota hora est?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Óra", "target": "Hora" }, { "known": "Idő", "target": "Tempus" }, { "known": "Nap", "target": "Dies" }, { "known": "Éjszaka", "target": "Nox" }, { "known": "Most", "target": "Nunc" }] } },
  { "type": "multipleChoice", "data": { "question": "Honnan jössz?", "options": ["Unde venis?", "Quo is?", "Ubi es?"], "correctAnswer": "Unde venis?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Észak", "target": "Septentrio" }, { "known": "Dél", "target": "Meridies" }, { "known": "Kelet", "target": "Oriens" }, { "known": "Nyugat", "target": "Occidens" }, { "known": "Város", "target": "Urbs" }] } },
  { "type": "multipleChoice", "data": { "question": "Mit csinálsz?", "options": ["Quid facis?", "Quid legis?", "Quid scribis?"], "correctAnswer": "Quid facis?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Dolgozom", "target": "Laboro" }, { "known": "Tanulok", "target": "Disco" }, { "known": "Olvasok", "target": "Lego" }, { "known": "Írok", "target": "Scribo" }, { "known": "Pihenek", "target": "Quiesco" }] } },
  { "type": "multipleChoice", "data": { "question": "Érted?", "options": ["Intellegisne?", "Audisne?", "Videsne?"], "correctAnswer": "Intellegisne?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Tudom", "target": "Scio" }, { "known": "Nem tudom", "target": "Nescio" }, { "known": "Értem", "target": "Intellego" }, { "known": "Hiszem", "target": "Credo" }, { "known": "Gondolom", "target": "Puto" }] } },
  { "type": "multipleChoice", "data": { "question": "Beszélsz latinul?", "options": ["Loquerisne Latine?", "Studisne Romae?", "Amasne linguam?"], "correctAnswer": "Loquerisne Latine?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Beszél", "target": "Loquitur" }, { "known": "Nyelv", "target": "Lingua" }, { "known": "Szó", "target": "Verbum" }, { "known": "Hang", "target": "Vox" }, { "known": "Néma", "target": "Mutus" }] } },
  { "type": "multipleChoice", "data": { "question": "Mennyibe kerül?", "options": ["Quanti constat?", "Qualis est?", "Ubi emitur?"], "correctAnswer": "Quanti constat?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Vásárol", "target": "Emit" }, { "known": "Elad", "target": "Vendit" }, { "known": "Pénz", "target": "Pecunia" }, { "known": "Arany", "target": "Aurum" }, { "known": "Drága", "target": "Carus" }] } },
  { "type": "multipleChoice", "data": { "question": "Szereted a várost?", "options": ["Amasne urbem?", "Videsne templum?", "Visitasne forum?"], "correctAnswer": "Amasne urbem?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Szeret", "target": "Amat" }, { "known": "Gyűlöl", "target": "Odit" }, { "known": "Keres", "target": "Quaerit" }, { "known": "Talál", "target": "Invenit" }, { "known": "Akar", "target": "Vult" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol laksz?", "options": ["Ubi habitas?", "Quis es?", "Cur hic es?"], "correctAnswer": "Ubi habitas?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "Ház", "target": "Domus" }, { "known": "Falu", "target": "Vicus" }, { "known": "Lakik", "target": "Habitat" }, { "known": "Messze", "target": "Procul" }, { "known": "Közel", "target": "Prope" }] } }
];

const lecke_foldmuves_napja: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A földműves a szántóföldön van.", "options": ["Agricola in agro est.", "Senator in Curia est.", "Nauta in mari est."], "correctAnswer": "Agricola in agro est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "földműves", "target": "agricola" }, { "known": "szántóföld", "target": "ager" }, { "known": "föld", "target": "terra" }, { "known": "eke", "target": "aratrum" }, { "known": "ökör", "target": "bos" }] } },
  { "type": "multipleChoice", "data": { "question": "A nap süt a földeken.", "options": ["Sol in agris lucet.", "Luna in caelo est.", "Aqua in flumine fluit."], "correctAnswer": "Sol in agris lucet." } },
  { "type": "matching", "data": { "pairs": [{ "known": "nap", "target": "sol" }, { "known": "fény", "target": "lux" }, { "known": "meleg", "target": "calor" }, { "known": "ég", "target": "caelum" }, { "known": "felhő", "target": "nubes" }] } },
  { "type": "multipleChoice", "data": { "question": "Az ökrökkel szánt.", "options": ["Cum bobus arat.", "Cum amicis ludit.", "Cum servis cenat."], "correctAnswer": "Cum bobus arat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szánt", "target": "arat" }, { "known": "iga", "target": "iugum" }, { "known": "mag", "target": "semen" }, { "known": "gabona", "target": "frumentum" }, { "known": "termés", "target": "frugis" }] } },
  { "type": "multipleChoice", "data": { "question": "A földműves magokat szór a földbe.", "options": ["Agricola semina in terram iacit.", "Puer pilam iacit.", "Miles gladium capit."], "correctAnswer": "Agricola semina in terram iacit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "vet", "target": "seminat" }, { "known": "szánt", "target": "arat" }, { "known": "arat (betakarít)", "target": "metit" }, { "known": "dolgozik", "target": "laborat" }, { "known": "pihen", "target": "quiescit" }] } },
  { "type": "multipleChoice", "data": { "question": "A munka nehéz.", "options": ["Labor durus est.", "Vita facilis est.", "Via longa est."], "correctAnswer": "Labor durus est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "kemény", "target": "durus" }, { "known": "könnyű", "target": "facilis" }, { "known": "hosszú", "target": "longus" }, { "known": "rövid", "target": "brevis" }, { "known": "hasznos", "target": "utilis" }] } },
  { "type": "multipleChoice", "data": { "question": "Délben vizet iszik.", "options": ["Meridie aquam bibit.", "Mane vinum bibit.", "Nocte nihil bibit."], "correctAnswer": "Meridie aquam bibit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "víz", "target": "aqua" }, { "known": "kenyér", "target": "panis" }, { "known": "bor", "target": "vinum" }, { "known": "ebéd", "target": "merenda" }, { "known": "asztal", "target": "mensa" }] } },
  { "type": "multipleChoice", "data": { "question": "A fa alatt, az árnyékban ül.", "options": ["Sub arbore in umbra sedet.", "In domo in sella sedet.", "In via in curru sedet."], "correctAnswer": "Sub arbore in umbra sedet." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fa", "target": "arbor" }, { "known": "levél", "target": "folium" }, { "known": "gyökér", "target": "radix" }, { "known": "gyümölcs", "target": "fructus" }, { "known": "árnyék", "target": "umbra" }] } },
  { "type": "multipleChoice", "data": { "question": "Az aratás nagy.", "options": ["Messis magna est.", "Urbs parva est.", "Hortus pulcher est."], "correctAnswer": "Messis magna est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "aratás", "target": "messis" }, { "known": "pajta", "target": "horreum" }, { "known": "zsák", "target": "saccus" }, { "known": "sarló", "target": "falx" }, { "known": "szerszám", "target": "instrumentum" }] } },
  { "type": "multipleChoice", "data": { "question": "A földműves szereti az állatokat.", "options": ["Agricola animalia amat.", "Servus dominum timet.", "Magister pueros laudat."], "correctAnswer": "Agricola animalia amat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "juh", "target": "ovis" }, { "known": "tehén", "target": "vacca" }, { "known": "disznó", "target": "porcus" }, { "known": "ló", "target": "equus" }, { "known": "kecske", "target": "capra" }] } },
  { "type": "multipleChoice", "data": { "question": "Este hazatér.", "options": ["Vesperi domum redit.", "Mane e domo exit.", "Nocte in lecto est."], "correctAnswer": "Vesperi domum redit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "este", "target": "vesper" }, { "known": "éjszaka", "target": "nox" }, { "known": "otthon", "target": "domus" }, { "known": "család", "target": "familia" }, { "known": "feleség", "target": "uxor" }] } },
  { "type": "multipleChoice", "data": { "question": "Kenyeret eszik és pihen.", "options": ["Panem edit et quiescit.", "Vinum bibit et ridet.", "Librum legit et discit."], "correctAnswer": "Panem edit et quiescit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "eszik", "target": "edit" }, { "known": "iszik", "target": "bibit" }, { "known": "beszél", "target": "loquitur" }, { "known": "alszik", "target": "dormit" }, { "known": "mosakszik", "target": "lavat" }] } },
  { "type": "multipleChoice", "data": { "question": "A földműves élete jó.", "options": ["Vita agricolae bona est.", "Bellum malum est.", "Pugna periculosa est."], "correctAnswer": "Vita agricolae bona est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "élet", "target": "vita" }, { "known": "természet", "target": "natura" }, { "known": "vidék", "target": "rus" }, { "known": "mező", "target": "campus" }, { "known": "béke", "target": "pax" }] } }
];

const lecke_katona_napja: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A katona reggel felkel.", "options": ["Miles mane surgit.", "Servus nocte laborat.", "Uxor domi est."], "correctAnswer": "Miles mane surgit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "katona", "target": "miles" }, { "known": "tábor", "target": "castra" }, { "known": "fegyver", "target": "arma" }, { "known": "reggel", "target": "mane" }, { "known": "felkel", "target": "surgit" }] } },
  { "type": "multipleChoice", "data": { "question": "Felveszi a nehéz páncélt.", "options": ["Loricam gravem induit.", "Stolam pulchram capit.", "Togam albam videt."], "correctAnswer": "Loricam gravem induit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "páncél", "target": "lorica" }, { "known": "sisak", "target": "galea" }, { "known": "öv", "target": "cingulum" }, { "known": "saru", "target": "caliga" }, { "known": "nehéz", "target": "gravis" }] } },
  { "type": "multipleChoice", "data": { "question": "A katona a kardját tisztítja.", "options": ["Miles gladium suum purgat.", "Nauta navem videt.", "Puer pilam iacit."], "correctAnswer": "Miles gladium suum purgat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "kard", "target": "gladius" }, { "known": "pajzs", "target": "scutum" }, { "known": "lándzsa", "target": "hasta" }, { "known": "tisztít", "target": "purgat" }, { "known": "éles", "target": "acutus" }] } },
  { "type": "multipleChoice", "data": { "question": "A parancsnok jelt ad.", "options": ["Centurio signum dat.", "Discipulus librum legit.", "Agricola agrum arat."], "correctAnswer": "Centurio signum dat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "százados", "target": "centurio" }, { "known": "vezér", "target": "dux" }, { "known": "jel", "target": "signum" }, { "known": "ad", "target": "dat" }, { "known": "hallgat", "target": "audit" }] } },
  { "type": "multipleChoice", "data": { "question": "A katonák sokat menetelnek.", "options": ["Milites multum iter faciunt.", "Pueri in horto ludunt.", "Aves in caelo volant."], "correctAnswer": "Milites multum iter faciunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "út", "target": "iter" }, { "known": "menetelés", "target": "profectio" }, { "known": "gyors", "target": "celer" }, { "known": "fáradt", "target": "fessus" }, { "known": "hosszú", "target": "longus" }] } },
  { "type": "multipleChoice", "data": { "question": "Délben a katonák gyakorolnak.", "options": ["Meridie milites exercent.", "Mane pueri student.", "Nocte omnes dormiunt."], "correctAnswer": "Meridie milites exercent." } },
  { "type": "matching", "data": { "pairs": [{ "known": "gyakorlat", "target": "exercitium" }, { "known": "harcol", "target": "pugnat" }, { "known": "szalad", "target": "currit" }, { "known": "ugrik", "target": "salit" }, { "known": "erős", "target": "validus" }] } },
  { "type": "multipleChoice", "data": { "question": "A katona falat épít.", "options": ["Miles murum aedificat.", "Medicus aegrotum curat.", "Pastor oves ducit."], "correctAnswer": "Miles murum aedificat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fal", "target": "murus" }, { "known": "sánc", "target": "vallum" }, { "known": "árok", "target": "fossa" }, { "known": "épít", "target": "aedificat" }, { "known": "ás", "target": "fodit" }] } },
  { "type": "multipleChoice", "data": { "question": "Este a katona kenyeret eszik.", "options": ["Vesperi miles panem edit.", "Mane servus aquam portat.", "Nocte lupus ululat."], "correctAnswer": "Vesperi miles panem edit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "kenyér", "target": "panis" }, { "known": "víz", "target": "aqua" }, { "known": "gabona", "target": "frumentum" }, { "known": "vacsora", "target": "cena" }, { "known": "eszik", "target": "edit" }] } },
  { "type": "multipleChoice", "data": { "question": "A katonák a sátorban pihennek.", "options": ["Milites in tabernaculo quiescunt.", "Domini in villa sedent.", "Aves in arbore sunt."], "correctAnswer": "Milites in tabernaculo quiescunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "sátor", "target": "tabernaculum" }, { "known": "bőr", "target": "pellis" }, { "known": "társ", "target": "contubernalis" }, { "known": "pihen", "target": "quiescit" }, { "known": "alszik", "target": "dormit" }] } },
  { "type": "multipleChoice", "data": { "question": "Éjszaka az őr vigyáz.", "options": ["Nocte vigiles custodiunt.", "Mane cives surgunt.", "Meridie sol lucet."], "correctAnswer": "Nocte vigiles custodiunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "őr", "target": "custos" }, { "known": "őrség", "target": "vigilia" }, { "known": "ellenség", "target": "hostis" }, { "known": "veszély", "target": "periculum" }, { "known": "fél", "target": "timet" }] } },
  { "type": "multipleChoice", "data": { "question": "A katona hűséges Rómához.", "options": ["Miles Romae fidus est.", "Nauta mare amat.", "Agricola terram colit."], "correctAnswer": "Miles Romae fidus est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "hűséges", "target": "fidus" }, { "known": "bátor", "target": "fortis" }, { "known": "fegyelmezett", "target": "disciplinatus" }, { "known": "győzelem", "target": "victoria" }, { "known": "dicsőség", "target": "gloria" }] } },
  { "type": "multipleChoice", "data": { "question": "Végül minden katona elalszik.", "options": ["Tandem omnes milites dormiunt.", "Mane exercitus surgit.", "Postea pugna incipit."], "correctAnswer": "Tandem omnes milites dormiunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "végül", "target": "tandem" }, { "known": "minden", "target": "omnes" }, { "known": "éjszaka", "target": "nox" }, { "known": "hold", "target": "luna" }, { "known": "csönd", "target": "silentium" }] } }
];

const lecke_szenator_napja: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A szenátor korán reggel felkel.", "options": ["Senator mane mature surgit.", "Servus in culina laborat.", "Puer in horto dormit."], "correctAnswer": "Senator mane mature surgit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szenátor", "target": "senator" }, { "known": "úr", "target": "dominus" }, { "known": "reggel", "target": "mane" }, { "known": "ház", "target": "domus" }, { "known": "felkel", "target": "surgit" }] } },
  { "type": "multipleChoice", "data": { "question": "A kliensek üdvözlik az urat.", "options": ["Clientes dominum salutant.", "Senator ad forum it.", "Nauta mare videt."], "correctAnswer": "Clientes dominum salutant." } },
  { "type": "matching", "data": { "pairs": [{ "known": "kliens", "target": "cliens" }, { "known": "üdvözlés", "target": "salutatio" }, { "known": "védelmező", "target": "patronus" }, { "known": "tömeg", "target": "turba" }, { "known": "üdvözöl", "target": "salutat" }] } },
  { "type": "multipleChoice", "data": { "question": "A szenátor felveszi a fehér tógáját.", "options": ["Senator togam albam induit.", "Uxor stolam parat.", "Miles gladium capit."], "correctAnswer": "Senator togam albam induit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "tóga", "target": "toga" }, { "known": "fehér", "target": "albus" }, { "known": "bíbor", "target": "purpura" }, { "known": "öltözik", "target": "induit" }, { "known": "ruha", "target": "vestis" }] } },
  { "type": "multipleChoice", "data": { "question": "A szenátor a Kúriába siet.", "options": ["Senator ad Curiam properat.", "Discipulus in scholam it.", "Agricola in agro est."], "correctAnswer": "Senator ad Curiam properat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Kúria", "target": "Curia" }, { "known": "főtér", "target": "forum" }, { "known": "város", "target": "urbs" }, { "known": "épület", "target": "aedificium" }, { "known": "siet", "target": "properat" }] } },
  { "type": "multipleChoice", "data": { "question": "Sok szenátor van a templomban.", "options": ["Multi senatores in templo sunt.", "Pauci pueri in via sunt.", "Nulla feles in domo est."], "correctAnswer": "Multi senatores in templo sunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "atya", "target": "pater" }, { "known": "tanács", "target": "consilium" }, { "known": "nép", "target": "populus" }, { "known": "törvény", "target": "lex" }, { "known": "szent", "target": "sacer" }] } },
  { "type": "multipleChoice", "data": { "question": "A szenátor elmondja a véleményét.", "options": ["Senator sententiam dicit.", "Magister librum legit.", "Actor in scaena est."], "correctAnswer": "Senator sententiam dicit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "vélemény", "target": "sententia" }, { "known": "szó", "target": "verbum" }, { "known": "hang", "target": "vox" }, { "known": "beszél", "target": "loquitur" }, { "known": "hallgat", "target": "audit" }] } },
  { "type": "multipleChoice", "data": { "question": "A szenátorok szavaznak.", "options": ["Senatores vota dant.", "Pueri pila ludunt.", "Nautae vela pandunt."], "correctAnswer": "Senatores vota dant." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szavazat", "target": "votum" }, { "known": "ad", "target": "dat" }, { "known": "igaz", "target": "verus" }, { "known": "jó", "target": "bonus" }, { "known": "rossz", "target": "malus" }] } },
  { "type": "multipleChoice", "data": { "question": "Délután a fürdőbe mennek.", "options": ["Post meridiem ad thermas eunt.", "Mane ientaculum edunt.", "Vesperi domi sunt."], "correctAnswer": "Post meridiem ad thermas eunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fürdő", "target": "thermae" }, { "known": "víz", "target": "aqua" }, { "known": "meleg", "target": "calidus" }, { "known": "hideg", "target": "frigidus" }, { "known": "úszik", "target": "natat" }] } },
  { "type": "multipleChoice", "data": { "question": "A barátok a köztársaságról beszélgetnek.", "options": ["Amici de re publica colloquuntur.", "Servi de domino tacent.", "Canis de feles latrat."], "correctAnswer": "Amici de re publica colloquuntur." } },
  { "type": "matching", "data": { "pairs": [{ "known": "köztársaság", "target": "res publica" }, { "known": "állam", "target": "civitas" }, { "known": "barát", "target": "amicus" }, { "known": "béke", "target": "pax" }, { "known": "háború", "target": "bellum" }] } },
  { "type": "multipleChoice", "data": { "question": "Este nagy lakomát tartanak.", "options": ["Vesperi magnum convivium habent.", "Mane parvum panem edunt.", "Nocte nihil vident."], "correctAnswer": "Vesperi magnum convivium habent." } },
  { "type": "matching", "data": { "pairs": [{ "known": "lakoma", "target": "convivium" }, { "known": "vacsora", "target": "cena" }, { "known": "bor", "target": "vinum" }, { "known": "kenyér", "target": "panis" }, { "known": "asztal", "target": "mensa" }] } },
  { "type": "multipleChoice", "data": { "question": "A rabszolgák bort töltenek.", "options": ["Servi vinum fundunt.", "Senator librum scribit.", "Uxor aquam bibit."], "correctAnswer": "Servi vinum fundunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "tölt", "target": "fundit" }, { "known": "iszik", "target": "bibit" }, { "known": "eszik", "target": "edit" }, { "known": "szolga", "target": "servus" }, { "known": "kupa", "target": "poculum" }] } },
  { "type": "multipleChoice", "data": { "question": "Végül a szenátor az ágyban alszik.", "options": ["Tandem senator in lecto dormit.", "Mane dominus surgit.", "Interim familia ridet."], "correctAnswer": "Tandem senator in lecto dormit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "pihen", "target": "quiescit" }, { "known": "alszik", "target": "dormit" }, { "known": "ágy", "target": "lectus" }, { "known": "fáradt", "target": "fessus" }, { "known": "éjszaka", "target": "nox" }] } }
];

const lecke_feleseg_napja: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A feleség reggel ébred.", "options": ["Uxor mane expergiscitur.", "Maritus nocte dormit.", "Ancilla in horto laborat."], "correctAnswer": "Uxor mane expergiscitur." } },
  { "type": "matching", "data": { "pairs": [{ "known": "feleség", "target": "uxor" }, { "known": "anya", "target": "mater" }, { "known": "ház", "target": "domus" }, { "known": "rabszolganő", "target": "ancilla" }, { "known": "szoba", "target": "cubiculum" }] } },
  { "type": "multipleChoice", "data": { "question": "Felveszi a szép sztoláját.", "options": ["Stolam pulchram induit.", "Togam albam capit.", "Sarcina gravis est."], "correctAnswer": "Stolam pulchram induit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "ruha", "target": "vestis" }, { "known": "ékszer", "target": "ornamentum" }, { "known": "gyűrű", "target": "anulus" }, { "known": "tükör", "target": "speculum" }, { "known": "fésű", "target": "pecten" }] } },
  { "type": "multipleChoice", "data": { "question": "A feleség hívja a rabszolganőt.", "options": ["Matrona ancillam vocat.", "Servus dominum audit.", "Puer pilam iacit."], "correctAnswer": "Matrona ancillam vocat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "hív", "target": "vocat" }, { "known": "parancsol", "target": "iubet" }, { "known": "segít", "target": "adiuvat" }, { "known": "tisztít", "target": "purgat" }, { "known": "készít", "target": "parat" }] } },
  { "type": "multipleChoice", "data": { "question": "Megnézi az ételt a konyhában.", "options": ["Cibum in culina spectat.", "Aquam in horto videt.", "Librum in schola legit."], "correctAnswer": "Cibum in culina spectat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "konyha", "target": "culina" }, { "known": "étel", "target": "cibus" }, { "known": "víz", "target": "aqua" }, { "known": "tűz", "target": "ignis" }, { "known": "fazék", "target": "olla" }] } },
  { "type": "multipleChoice", "data": { "question": "A gyerekek az anyjukat szeretik.", "options": ["Liberi matrem amant.", "Pueri in via pugnant.", "Puella rosam videt."], "correctAnswer": "Liberi matrem amant." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fiú", "target": "filius" }, { "known": "lány", "target": "filia" }, { "known": "férj", "target": "maritus" }, { "known": "gyermekek", "target": "liberi" }, { "known": "család", "target": "familia" }] } },
  { "type": "multipleChoice", "data": { "question": "A matróna gyapjút fon.", "options": ["Matrona lanam facit.", "Miles gladium capit.", "Nauta mare navigat."], "correctAnswer": "Matrona lanam facit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "gyapjú", "target": "lana" }, { "known": "fon", "target": "net" }, { "known": "sző", "target": "texit" }, { "known": "tű", "target": "acus" }, { "known": "fonál", "target": "filum" }] } },
  { "type": "multipleChoice", "data": { "question": "A feleség a templomba megy imádkozni.", "options": ["Uxor ad templum oratum it.", "Civis ad forum properat.", "Pastor in campo est."], "correctAnswer": "Uxor ad templum oratum it." } },
  { "type": "matching", "data": { "pairs": [{ "known": "templom", "target": "templum" }, { "known": "istennő", "target": "dea" }, { "known": "oltár", "target": "ara" }, { "known": "ima", "target": "precis" }, { "known": "áldozat", "target": "sacrificium" }] } },
  { "type": "multipleChoice", "data": { "question": "Az utcán találkozik a barátnőjével.", "options": ["In via amicae occurrit.", "In horto avem videt.", "In domo silens est."], "correctAnswer": "In via amicae occurrit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "barátnő", "target": "amica" }, { "known": "utca", "target": "via" }, { "known": "beszélget", "target": "colloquitur" }, { "known": "lát", "target": "videt" }, { "known": "üdvözöl", "target": "salutat" }] } },
  { "type": "multipleChoice", "data": { "question": "A férj este tér haza.", "options": ["Maritus vesperi domum redit.", "Filius mane ad scholam it.", "Filia in cubiculo est."], "correctAnswer": "Maritus vesperi domum redit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "reggel", "target": "mane" }, { "known": "dél", "target": "meridies" }, { "known": "este", "target": "vesper" }, { "known": "éjszaka", "target": "nox" }, { "known": "ma", "target": "hodie" }] } },
  { "type": "multipleChoice", "data": { "question": "A feleség vacsorát készít a férjnek.", "options": ["Uxor cenam marito parat.", "Ancilla lectum sternit.", "Puer panem edit."], "correctAnswer": "Uxor cenam marito parat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "vacsora", "target": "cena" }, { "known": "asztal", "target": "mensa" }, { "known": "bor", "target": "vinum" }, { "known": "kenyér", "target": "panis" }, { "known": "hús", "target": "caro" }] } },
  { "type": "multipleChoice", "data": { "question": "A család boldogan eszik.", "options": ["Familia laete edit.", "Milites ferociter pugnant.", "Lupus ovem terret."], "correctAnswer": "Familia laete edit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "boldog", "target": "laeta" }, { "known": "szép", "target": "pulchra" }, { "known": "jó", "target": "bona" }, { "known": "fáradt", "target": "fessa" }, { "known": "kedves", "target": "cara" }] } },
  { "type": "multipleChoice", "data": { "question": "Éjszaka a feleség az ágyban pihen.", "options": ["Nocte uxor in lecto quiescit.", "Mane matrona surgit.", "Interim servus laborat."], "correctAnswer": "Nocte uxor in lecto quiescit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "alszik", "target": "dormit" }, { "known": "pihen", "target": "quiescit" }, { "known": "álmodik", "target": "somniat" }, { "known": "lámpa", "target": "lucerna" }, { "known": "ágy", "target": "lectus" }] } }
];

const lecke_diak_napja: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A diák reggel felkel.", "options": ["Discipulus mane surgit.", "Magister nocte dormit.", "Puer in horto ludit."], "correctAnswer": "Discipulus mane surgit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "diák", "target": "discipulus" }, { "known": "iskola", "target": "schola" }, { "known": "tanár", "target": "magister" }, { "known": "könyv", "target": "liber" }, { "known": "tábla", "target": "tabula" } ] } },
  { "type": "multipleChoice", "data": { "question": "A diák reggelit eszik.", "options": ["Discipulus ientaculum edit.", "Servus aquam portat.", "Civis togam induit."], "correctAnswer": "Discipulus ientaculum edit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "kenyér", "target": "panis" }, { "known": "víz", "target": "aqua" }, { "known": "tej", "target": "lac" }, { "known": "méz", "target": "mel" }, { "known": "tojás", "target": "ovum" } ] } },
  { "type": "multipleChoice", "data": { "question": "A fiú iskolába megy.", "options": ["Puer ad scholam it.", "Nauta ad mare navigat.", "Agricola in agro est."], "correctAnswer": "Puer ad scholam it." } },
  { "type": "matching", "data": { "pairs": [ { "known": "megy", "target": "it" }, { "known": "fut", "target": "currit" }, { "known": "siet", "target": "properat" }, { "known": "sétál", "target": "ambulat" }, { "known": "áll", "target": "stat" } ] } },
  { "type": "multipleChoice", "data": { "question": "A tanár belép az iskolába.", "options": ["Magister in scholam intrat.", "Discipulus e fenestra spectat.", "Ancilla ianuam claudit."], "correctAnswer": "Magister in scholam intrat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "kapu", "target": "porta" }, { "known": "ajtó", "target": "ianua" }, { "known": "ablak", "target": "fenestra" }, { "known": "fal", "target": "murus" }, { "known": "asztal", "target": "mensa" } ] } },
  { "type": "multipleChoice", "data": { "question": "A diák könyvet olvas.", "options": ["Discipulus librum legit.", "Puer pilam iacit.", "Canis in via latrat."], "correctAnswer": "Discipulus librum legit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "olvas", "target": "legit" }, { "known": "ír", "target": "scribit" }, { "known": "hallgat", "target": "audit" }, { "known": "beszél", "target": "dicit" }, { "known": "tanul", "target": "discit" } ] } },
  { "type": "multipleChoice", "data": { "question": "Tollam és táblám van.", "options": ["Stilum et tabulam habeo.", "Librum et chartam video.", "Magistrum et amicum audio."], "correctAnswer": "Stilum et tabulam habeo." } },
  { "type": "matching", "data": { "pairs": [ { "known": "toll", "target": "stilus" }, { "known": "papír", "target": "charta" }, { "known": "tinta", "target": "atramentum" }, { "known": "betű", "target": "littera" }, { "known": "szó", "target": "verbum" } ] } },
  { "type": "multipleChoice", "data": { "question": "A tanár megdicséri a fiúkat.", "options": ["Magister pueros laudat.", "Discipulus magistrum timet.", "Pueri in schola rident."], "correctAnswer": "Magister pueros laudat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "jó", "target": "bonus" }, { "known": "rossz", "target": "malus" }, { "known": "okos", "target": "sapiens" }, { "known": "lusta", "target": "piger" }, { "known": "dolgos", "target": "sedulus" } ] } },
  { "type": "multipleChoice", "data": { "question": "Délben a diákok ebédelnek.", "options": ["Meridie discipuli prandent.", "Mane pueri student.", "Nocte omnes dormiunt."], "correctAnswer": "Meridie discipuli prandent." } },
  { "type": "matching", "data": { "pairs": [ { "known": "reggel", "target": "mane" }, { "known": "dél", "target": "meridies" }, { "known": "este", "target": "vesper" }, { "known": "éjszaka", "target": "nox" }, { "known": "ma", "target": "hodie" } ] } },
  { "type": "multipleChoice", "data": { "question": "A barátokkal a kertben játszom.", "options": ["Cum amicis in horto ludo.", "In schola librum lego.", "Domum celeriter curro."], "correctAnswer": "Cum amicis in horto ludo." } },
  { "type": "matching", "data": { "pairs": [ { "known": "barát", "target": "amicus" }, { "known": "barátnő", "target": "amica" }, { "known": "társ", "target": "socius" }, { "known": "gyermek", "target": "puer" }, { "known": "lány", "target": "puella" } ] } },
  { "type": "multipleChoice", "data": { "question": "Délután hazatérek.", "options": ["Post meridiem domum redeo.", "Mane e domo exeo.", "Nocte in lecto sum."], "correctAnswer": "Post meridiem domum redeo." } },
  { "type": "matching", "data": { "pairs": [ { "known": "ház", "target": "domus" }, { "known": "otthon", "target": "domi" }, { "known": "szoba", "target": "cubiculum" }, { "known": "ágy", "target": "lectus" }, { "known": "kert", "target": "hortus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A diák megírja a házi feladatot.", "options": ["Discipulus pensa scribit.", "Magister librum claudit.", "Puer in via sedet."], "correctAnswer": "Discipulus pensa scribit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "feladat", "target": "pensum" }, { "known": "munka", "target": "labor" }, { "known": "könyvtár", "target": "bibliotheca" }, { "known": "tudomány", "target": "scientia" }, { "known": "bölcsesség", "target": "sapientia" } ] } },
  { "type": "multipleChoice", "data": { "question": "Este a diák alszik.", "options": ["Vesperi discipulus dormit.", "Mane discipulus surgit.", "Meridie discipulus edit."], "correctAnswer": "Vesperi discipulus dormit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "alszik", "target": "dormit" }, { "known": "pihen", "target": "quiescit" }, { "known": "álmodik", "target": "somniat" }, { "known": "ébred", "target": "expergiscitur" }, { "known": "hallgat", "target": "tacet" } ] } }
];

const lecke_polgar_napja: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A polgár korán reggel ébred.", "options": ["Civis mane mature expergiscitur.", "Servus nocte laborat.", "Puer in horto ludit."], "correctAnswer": "Civis mane mature expergiscitur." } },
  { "type": "matching", "data": { "pairs": [{ "known": "polgár", "target": "civis" }, { "known": "reggel", "target": "mane" }, { "known": "felkel", "target": "surgit" }, { "known": "mosakszik", "target": "lavat" }, { "known": "öltözik", "target": "induit" }] } },
  { "type": "multipleChoice", "data": { "question": "A polgár felveszi a tógáját.", "options": ["Civis togam suam induit.", "Ancilla cenam parat.", "Miles gladium capit."], "correctAnswer": "Civis togam suam induit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "ruha", "target": "vestis" }, { "known": "tóga", "target": "toga" }, { "known": "saru", "target": "solea" }, { "known": "gyűrű", "target": "anulus" }, { "known": "szíj", "target": "cingulum" }] } },
  { "type": "multipleChoice", "data": { "question": "A rabszolga vizet hoz az úrnak.", "options": ["Servus aquam domino portat.", "Dominus vinum bibit.", "Magister librum legit."], "correctAnswer": "Servus aquam domino portat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "úr", "target": "dominus" }, { "known": "szolga", "target": "servus" }, { "known": "parancsol", "target": "iubet" }, { "known": "szót fogad", "target": "paret" }, { "known": "segít", "target": "adiuvat" }] } },
  { "type": "multipleChoice", "data": { "question": "A polgár a fórumra megy.", "options": ["Civis ad forum it.", "Nauta ad mare navigat.", "Agricola in agro est."], "correctAnswer": "Civis ad forum it." } },
  { "type": "matching", "data": { "pairs": [{ "known": "főtér", "target": "forum" }, { "known": "város", "target": "urbs" }, { "known": "tömeg", "target": "turba" }, { "known": "zaj", "target": "clamor" }, { "known": "templom", "target": "templum" }] } },
  { "type": "multipleChoice", "data": { "question": "Sok ember van az utcán.", "options": ["Multi homines in via sunt.", "Pauci pueri in schola sunt.", "Nulla feles in domo est."], "correctAnswer": "Multi homines in via sunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "sok", "target": "multus" }, { "known": "kevés", "target": "paucus" }, { "known": "minden", "target": "omnis" }, { "known": "nagy", "target": "magnus" }, { "known": "kicsi", "target": "parvus" }] } },
  { "type": "multipleChoice", "data": { "question": "A polgár üzletet köt a piacon.", "options": ["Civis negotium in mercato agit.", "Medicus aegrotum curat.", "Puer pilam iacit."], "correctAnswer": "Civis negotium in mercato agit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "üzlet", "target": "negotium" }, { "known": "pénz", "target": "pecunia" }, { "known": "vásárol", "target": "emit" }, { "known": "elad", "target": "vendit" }, { "known": "ár", "target": "pretium" }] } },
  { "type": "multipleChoice", "data": { "question": "Délután a polgár a fürdőbe megy.", "options": ["Post meridiem civis ad thermas it.", "Mane puer studet.", "Vesperi familia cenat."], "correctAnswer": "Post meridiem civis ad thermas it." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fürdő", "target": "thermae" }, { "known": "víz", "target": "aqua" }, { "known": "meleg", "target": "calidus" }, { "known": "hideg", "target": "frigidus" }, { "known": "úszik", "target": "natat" }] } },
  { "type": "multipleChoice", "data": { "question": "A barátok a fürdőben beszélgetnek.", "options": ["Amici in thermis colloquantur.", "Milites in castris pugnant.", "Aves in caelo volant."], "correctAnswer": "Amici in thermis colloquantur." } },
  { "type": "matching", "data": { "pairs": [{ "known": "beszélget", "target": "colloquitur" }, { "known": "nevet", "target": "ridet" }, { "known": "hallgat", "target": "audit" }, { "known": "lát", "target": "videt" }, { "known": "mond", "target": "dicit" }] } },
  { "type": "multipleChoice", "data": { "question": "Este a polgár hazatér.", "options": ["Vesperi civis domum redit.", "Mane nauta navigat.", "Nocte lupus ululat."], "correctAnswer": "Vesperi civis domum redit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "este", "target": "vesper" }, { "known": "ház", "target": "domus" }, { "known": "kapu", "target": "porta" }, { "known": "asztal", "target": "mensa" }, { "known": "vacsora", "target": "cena" }] } },
  { "type": "multipleChoice", "data": { "question": "A család az ebédlőben vacsorázik.", "options": ["Familia in triclinio cenat.", "Puer in horto dormit.", "Canis in via currit."], "correctAnswer": "Familia in triclinio cenat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "eszik", "target": "edit" }, { "known": "iszik", "target": "bibit" }, { "known": "bor", "target": "vinum" }, { "known": "kenyér", "target": "panis" }, { "known": "hús", "target": "caro" }] } },
  { "type": "multipleChoice", "data": { "question": "A polgár bort iszik és pihen.", "options": ["Civis vinum bibit et quiescit.", "Servus laborat et flet.", "Puer ludit et ridet."], "correctAnswer": "Civis vinum bibit et quiescit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "pihen", "target": "quiescit" }, { "known": "alszik", "target": "dormit" }, { "known": "ágy", "target": "lectus" }, { "known": "éjszaka", "target": "nox" }, { "known": "lámpa", "target": "lucerna" }] } },
  { "type": "multipleChoice", "data": { "question": "Végül a polgár az ágyban alszik.", "options": ["Tandem civis in lecto dormit.", "Mane civis surgit.", "Interim servus portat."], "correctAnswer": "Tandem civis in lecto dormit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "vége", "target": "finis" }, { "known": "nap", "target": "dies" }, { "known": "idő", "target": "tempus" }, { "known": "jó", "target": "bonus" }, { "known": "fáradt", "target": "fessus" }] } }
];

const lecke_erdo_allatok: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A farkas az erdőben üvölt.", "options": ["Lupus in silva ululat.", "Canis in horto latrat.", "Feles in via currit."], "correctAnswer": "Lupus in silva ululat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "farkas", "target": "lupus" }, { "known": "róka", "target": "vulpes" }, { "known": "medve", "target": "ursus" }, { "known": "szarvas", "target": "cervus" }, { "known": "nyúl", "target": "lepus" }] } },
  { "type": "multipleChoice", "data": { "question": "A róka ravasz.", "options": ["Vulpes callida est.", "Lupus magnus est.", "Lepus timidus est."], "correctAnswer": "Vulpes callida est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "erdő", "target": "silva" }, { "known": "fa", "target": "arbor" }, { "known": "barlang", "target": "spelunca" }, { "known": "hegy", "target": "mons" }, { "known": "fű", "target": "herba" }] } },
  { "type": "multipleChoice", "data": { "question": "A medve a barlangban alszik.", "options": ["Ursus in spelunca dormit.", "Cervus in campo currit.", "Avis in arbore sedet."], "correctAnswer": "Ursus in spelunca dormit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "üvölt", "target": "ululat" }, { "known": "szalad", "target": "currit" }, { "known": "alszik", "target": "dormit" }, { "known": "lát", "target": "videt" }, { "known": "hall", "target": "audit" }] } },
  { "type": "multipleChoice", "data": { "question": "A szarvas gyorsan fut.", "options": ["Cervus celeriter currit.", "Ursus lente ambulat.", "Vulpes silenti eo."], "correctAnswer": "Cervus celeriter currit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "nagy", "target": "magnus" }, { "known": "kicsi", "target": "parvus" }, { "known": "gyors", "target": "celer" }, { "known": "félénk", "target": "timidus" }, { "known": "okos", "target": "sapiens" }] } },
  { "type": "multipleChoice", "data": { "question": "A bagoly éjszaka lát.", "options": ["Bubo in nocte videt.", "Aquila in die volat.", "Lupus in luna ululat."], "correctAnswer": "Bubo in nocte videt." } },
  { "type": "multipleChoice", "data": { "question": "Hol van a nyúl?", "options": ["Ubi est lepus?", "Quis est vulpes?", "Cur fugit cervus?"], "correctAnswer": "Ubi est lepus?" } },
  { "type": "multipleChoice", "data": { "question": "Az erdő sötét és nagy.", "options": ["Silva obscura et magna est.", "Via longa et aspera est.", "Aqua pura et frigida est."], "correctAnswer": "Silva obscura et magna est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "bagoly", "target": "bubo" }, { "known": "sas", "target": "aquila" }, { "known": "vaddisznó", "target": "aper" }, { "known": "lomb", "target": "frons" }, { "known": "ág", "target": "ramus" }] } }
];

const lecke_varosiallatok: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A macska az utcán szalad.", "options": ["Feles in via currit.", "Canis in horto latrat.", "Avis in caelo volat."], "correctAnswer": "Feles in via currit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "kutya", "target": "canis" }, { "known": "macska", "target": "feles" }, { "known": "galamb", "target": "columba" }, { "known": "egér", "target": "mus" }, { "known": "ló", "target": "equus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A galamb a tér felett repül.", "options": ["Columba supra forum volat.", "Puer in via ludit.", "Nauta in mari navigat."], "correctAnswer": "Columba supra forum volat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "szalad", "target": "currit" }, { "known": "repül", "target": "volat" }, { "known": "ül", "target": "sedet" }, { "known": "lát", "target": "videt" }, { "known": "ugat", "target": "latrat" } ] } },
  { "type": "multipleChoice", "data": { "question": "A kutya megugatja a kocsit.", "options": ["Canis carrum latrat.", "Feles murem videt.", "Puer pilam iacit."], "correctAnswer": "Canis carrum latrat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "utca", "target": "via" }, { "known": "tér", "target": "forum" }, { "known": "ablak", "target": "fenestra" }, { "known": "kapu", "target": "porta" }, { "known": "út", "target": "iter" } ] } },
  { "type": "multipleChoice", "data": { "question": "Egy kis egér van a házban.", "options": ["Mus parvus in domo est.", "Leo magnus in arena est.", "Equus celer in via est."], "correctAnswer": "Mus parvus in domo est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "nagy", "target": "magnus" }, { "known": "kicsi", "target": "parvus" }, { "known": "gyors", "target": "celer" }, { "known": "lassú", "target": "lentus" }, { "known": "fekete", "target": "niger" } ] } },
  { "type": "multipleChoice", "data": { "question": "A lovak húzzák a kocsit.", "options": ["Equi carrum trahunt.", "Canes in via pugnant.", "Aves in tecto sedent."], "correctAnswer": "Equi carrum trahunt." } },
  { "type": "multipleChoice", "data": { "question": "A macska a falon ül.", "options": ["Feles in muro sedet.", "Canis sub mensa dormit.", "Mus in muro latet."], "correctAnswer": "Feles in muro sedet." } },
  { "type": "multipleChoice", "data": { "question": "Nézd a fekete kutyát!", "options": ["Specta canem nigrum!", "Audi vocem magnam!", "Aperi portam novam!"], "correctAnswer": "Specta canem nigrum!" } },
  { "type": "matching", "data": { "pairs": [ { "known": "ember", "target": "homo" }, { "known": "kerék", "target": "rota" }, { "known": "víz", "target": "aqua" }, { "known": "kenyér", "target": "panis" }, { "known": "nap", "target": "sol" } ] } }
];

const lecke_hazallatok: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A kutya a kertben ugat.", "options": ["Canis in horto latrat.", "Feles in mensa dormit.", "Equus in via currit."], "correctAnswer": "Canis in horto latrat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "kutya", "target": "canis" }, { "known": "macska", "target": "feles" }, { "known": "ló", "target": "equus" }, { "known": "tehén", "target": "vacca" }, { "known": "madár", "target": "avis" } ] } },
  { "type": "multipleChoice", "data": { "question": "A macska alszik.", "options": ["Feles dormit.", "Canis currit.", "Avis volat."], "correctAnswer": "Feles dormit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "egér", "target": "mus" }, { "known": "juh", "target": "ovis" }, { "known": "tyúk", "target": "gallina" }, { "known": "disznó", "target": "porcus" }, { "known": "szamár", "target": "asinus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A ló gyorsan fut.", "options": ["Equus celeriter currit.", "Vacca lente ambulat.", "Canis ferociter latrat."], "correctAnswer": "Equus celeriter currit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "ugat", "target": "latrat" }, { "known": "alszik", "target": "dormit" }, { "known": "fut", "target": "currit" }, { "known": "eszik", "target": "edit" }, { "known": "iszik", "target": "bibit" } ] } },
  { "type": "multipleChoice", "data": { "question": "A tehén füvet eszik.", "options": ["Vacca herbam edit.", "Canis carnem edit.", "Feles lac bibit."], "correctAnswer": "Vacca herbam edit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "nagy", "target": "magnus" }, { "known": "kicsi", "target": "parvus" }, { "known": "fekete", "target": "niger" }, { "known": "fehér", "target": "albus" }, { "known": "gyors", "target": "celer" } ] } },
  { "type": "multipleChoice", "data": { "question": "A madár az égen repül.", "options": ["Avis in caelo volat.", "Piscis in aqua natat.", "Mus in terra latet."], "correctAnswer": "Avis in caelo volat." } },
  { "type": "multipleChoice", "data": { "question": "Hol van a macska?", "options": ["Ubi est feles?", "Quis est canis?", "Cur volat avis?"], "correctAnswer": "Ubi est feles?" } },
  { "type": "multipleChoice", "data": { "question": "A tyúk tojást ad.", "options": ["Gallina ovum dat.", "Vacca lac dat.", "Ovis lanam dat."], "correctAnswer": "Gallina ovum dat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "ház", "target": "domus" }, { "known": "kert", "target": "hortus" }, { "known": "mező", "target": "ager" }, { "known": "víz", "target": "aqua" }, { "known": "étel", "target": "cibus" } ] } }
];

const lecke_evidenciak: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A tanár tanít.", "options": ["Magister docet.", "Discipulus discit.", "Sacerdos orat."], "correctAnswer": "Magister docet." } },
  { "type": "matching", "data": { "pairs": [ { "known": "tanár", "target": "magister" }, { "known": "tanít", "target": "docet" }, { "known": "diák", "target": "discipulus" }, { "known": "tanul", "target": "discit" }, { "known": "iskola", "target": "schola" } ] } },
  { "type": "multipleChoice", "data": { "question": "A katona harcol.", "options": ["Miles pugnat.", "Nauta navigat.", "Agricola laborat."], "correctAnswer": "Miles pugnat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "katona", "target": "miles" }, { "known": "harcol", "target": "pugnat" }, { "known": "vezér", "target": "dux" }, { "known": "kard", "target": "gladius" }, { "known": "háború", "target": "bellum" } ] } },
  { "type": "multipleChoice", "data": { "question": "A kereskedő elad.", "options": ["Mercator vendit.", "Emptor emit.", "Iudex iudicat."], "correctAnswer": "Mercator vendit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "elad", "target": "vendit" }, { "known": "vesz", "target": "emit" }, { "known": "vevő", "target": "emptor" }, { "known": "pénz", "target": "pecunia" }, { "known": "bolt", "target": "taberna" } ] } },
  { "type": "multipleChoice", "data": { "question": "Az orvos gyógyít.", "options": ["Medicus curat.", "Aegrotus dolet.", "Puer ridet."], "correctAnswer": "Medicus curat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "orvos", "target": "medicus" }, { "known": "gyógyít", "target": "curat" }, { "known": "beteg", "target": "aegrotus" }, { "known": "élet", "target": "vita" }, { "known": "halál", "target": "mors" } ] } },
  { "type": "multipleChoice", "data": { "question": "A Nap süt.", "options": ["Sol lucet.", "Luna fulget.", "Aqua fluit."], "correctAnswer": "Sol lucet." } },
  { "type": "multipleChoice", "data": { "question": "A madár repül.", "options": ["Avis volat.", "Piscis natat.", "Canis currit."], "correctAnswer": "Avis volat." } },
  { "type": "multipleChoice", "data": { "question": "A bíró ítélkezik.", "options": ["Iudex iudicat.", "Testis dicit.", "Servus paret."], "correctAnswer": "Iudex iudicat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "repül", "target": "volat" }, { "known": "úszik", "target": "natat" }, { "known": "ítélkezik", "target": "iudicat" }, { "known": "süt (fény)", "target": "lucet" }, { "known": "szalad", "target": "currit" } ] } }
];

const lecke_csillagasz: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A csillagász az eget nézi.", "options": ["Astronomus caelum spectat.", "Nauta mare videt.", "Agricola agrum arat."], "correctAnswer": "Astronomus caelum spectat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "csillag", "target": "stella" }, { "known": "nap", "target": "sol" }, { "known": "hold", "target": "luna" }, { "known": "ég", "target": "caelum" }, { "known": "csillagász", "target": "astronomus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A csillagok fényesek az éjszakában.", "options": ["Stellae clarae in nocte sunt.", "Sol calidus in die est.", "Aqua frigida in flumine est."], "correctAnswer": "Stellae clarae in nocte sunt." } },
  { "type": "matching", "data": { "pairs": [ { "known": "éjszaka", "target": "nox" }, { "known": "fény", "target": "lux" }, { "known": "sötétség", "target": "tenebrae" }, { "known": "távcső", "target": "telescopium" }, { "known": "világ", "target": "mundus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A Nap egy nagy csillag.", "options": ["Sol stella magna est.", "Luna parva terra est.", "Caelum caeruleum via est."], "correctAnswer": "Sol stella magna est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "néz", "target": "spectat" }, { "known": "lát", "target": "videt" }, { "known": "számol", "target": "numerat" }, { "known": "tud", "target": "scit" }, { "known": "keres", "target": "quaerit" } ] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a Hold?", "options": ["Ubi est Luna?", "Quis est astronomus?", "Quid est stella?"], "correctAnswer": "Ubi est Luna?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "fényes", "target": "clarus" }, { "known": "sötét", "target": "obscurus" }, { "known": "magas", "target": "altus" }, { "known": "távoli", "target": "remotus" }, { "known": "szép", "target": "pulcher" } ] } },
  { "type": "multipleChoice", "data": { "question": "A csillagász sokat tud a világról.", "options": ["Astronomus multa de mundo scit.", "Puer parva de schola dicit.", "Nauta nihil de terra amat."], "correctAnswer": "Astronomus multa de mundo scit." } },
  { "type": "multipleChoice", "data": { "question": "Nézd a fényes csillagot!", "options": ["Specta stellam claram!", "Audi vocem magnam!", "Para cenam bonam!"], "correctAnswer": "Specta stellam claram!" } },
  { "type": "multipleChoice", "data": { "question": "Az ég tiszta és kék.", "options": ["Caelum purum et caeruleum est.", "Via longa et aspera est.", "Aqua mala et foeda est."], "correctAnswer": "Caelum purum et caeruleum est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "tudomány", "target": "scientia" }, { "known": "út", "target": "via" }, { "known": "tejszerű", "target": "lacteus" }, { "known": "szám", "target": "numerus" }, { "known": "idő", "target": "tempus" } ] } }
];

const lecke_hajo: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A hajó a vízen úszik.", "options": ["Navis in aqua natat.", "Nauta in via currit.", "Puer in horto ludit."], "correctAnswer": "Navis in aqua natat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "hajó", "target": "navis" }, { "known": "vitorla", "target": "velum" }, { "known": "evező", "target": "remus" }, { "known": "matróz", "target": "nauta" }, { "known": "kikötő", "target": "portus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A matróz látja a partot.", "options": ["Nauta litus videt.", "Navis magna est.", "Aqua frigida est."], "correctAnswer": "Nauta litus videt." } },
  { "type": "matching", "data": { "pairs": [ { "known": "tenger", "target": "mare" }, { "known": "szél", "target": "ventus" }, { "known": "hullám", "target": "unda" }, { "known": "horgony", "target": "ancora" }, { "known": "sziget", "target": "insula" } ] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a kapitány?", "options": ["Ubi est magister?", "Quis est nauta?", "Quid est hoc?"], "correctAnswer": "Ubi est magister?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "evez", "target": "remigat" }, { "known": "kormányoz", "target": "gubernat" }, { "known": "jön", "target": "venit" }, { "known": "lát", "target": "videt" }, { "known": "kiabál", "target": "clamat" } ] } },
  { "type": "multipleChoice", "data": { "question": "A vitorla fehér.", "options": ["Velum album est.", "Navis nigra est.", "Aqua caerulea est."], "correctAnswer": "Velum album est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "nagy", "target": "magnus" }, { "known": "kicsi", "target": "parvus" }, { "known": "gyors", "target": "celer" }, { "known": "lassú", "target": "lentus" }, { "known": "mély", "target": "profundus" } ] } },
  { "type": "multipleChoice", "data": { "question": "Jön a vihar.", "options": ["Tempestas venit.", "Sol lucet.", "Nox adest."], "correctAnswer": "Tempestas venit." } },
  { "type": "multipleChoice", "data": { "question": "A hajó fából van.", "options": ["Navis ligneus est.", "Navis ferreus est.", "Navis aureus est."], "correctAnswer": "Navis ligneus est." } },
  { "type": "multipleChoice", "data": { "question": "Szeretjük a tengert.", "options": ["Mare amamus.", "Terram timemus.", "Viam odimus."], "correctAnswer": "Mare amamus." } },
  { "type": "matching", "data": { "pairs": [ { "known": "ég", "target": "caelum" }, { "known": "csillag", "target": "stella" }, { "known": "hal", "target": "piscis" }, { "known": "víz", "target": "aqua" }, { "known": "út", "target": "iter" } ] } }
];

const lecke_urszolga: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A szolga dolgozik.", "options": ["Servus laborat.", "Dominus dormit.", "Puer ludit."], "correctAnswer": "Servus laborat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "úr", "target": "dominus" }, { "known": "szolga", "target": "servus" }, { "known": "munka", "target": "labor" }, { "known": "étel", "target": "cibus" }, { "known": "bor", "target": "vinum" } ] } },
  { "type": "multipleChoice", "data": { "question": "Az úr parancsol a szolgának.", "options": ["Dominus servo iubet.", "Servus domino respondet.", "Pater filium vocat."], "correctAnswer": "Dominus servo iubet." } },
  { "type": "matching", "data": { "pairs": [ { "known": "kert", "target": "hortus" }, { "known": "szántóföld", "target": "ager" }, { "known": "ház", "target": "domus" }, { "known": "víz", "target": "aqua" }, { "known": "kenyér", "target": "panis" } ] } },
  { "type": "multipleChoice", "data": { "question": "A szolga vizet hoz.", "options": ["Servus aquam portat.", "Dominus vinum bibit.", "Ancilla panem parat."], "correctAnswer": "Servus aquam portat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "dolgozik", "target": "laborat" }, { "known": "eszik", "target": "edit" }, { "known": "iszik", "target": "bibit" }, { "known": "sétál", "target": "ambulat" }, { "known": "szót fogad", "target": "paret" } ] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a szolga?", "options": ["Ubi est servus?", "Quis est dominus?", "Cur laboras?"], "correctAnswer": "Ubi est servus?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "dolgos", "target": "sedulus" }, { "known": "lusta", "target": "piger" }, { "known": "jó", "target": "bonus" }, { "known": "rossz", "target": "malus" }, { "known": "fáradt", "target": "fessus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A szolga a kertben van.", "options": ["Servus in horto est.", "Dominus in villa dormit.", "Puer in via currit."], "correctAnswer": "Servus in horto est." } },
  { "type": "multipleChoice", "data": { "question": "Az úr szereti a dolgos szolgát.", "options": ["Dominus servum sedulum amat.", "Servus dominum timet.", "Pater puerum laudat."], "correctAnswer": "Dominus servum sedulum amat." } },
  { "type": "multipleChoice", "data": { "question": "Készítsd el a vacsorát!", "options": ["Para cenam!", "Veni huc!", "Aperi portam!"], "correctAnswer": "Para cenam!" } },
  { "type": "matching", "data": { "pairs": [ { "known": "szolgáló", "target": "ancilla" }, { "known": "asztal", "target": "mensa" }, { "known": "vacsora", "target": "cena" }, { "known": "levél", "target": "epistula" }, { "known": "pénz", "target": "pecunia" } ] } }
];

const lecke_gyerekekutca: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A gyerekek az utcán játszanak.", "options": ["Pueri in via ludunt.", "Mater in culina est.", "Canis in horto dormit."], "correctAnswer": "Pueri in via ludunt." } },
  { "type": "matching", "data": { "pairs": [ { "known": "fiú", "target": "puer" }, { "known": "lány", "target": "puella" }, { "known": "labda", "target": "pila" }, { "known": "utca", "target": "via" }, { "known": "játék", "target": "ludus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A kislány gyorsan fut.", "options": ["Puella celeriter currit.", "Puer lente ambulat.", "Infans in cuna flet."], "correctAnswer": "Puella celeriter currit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "szalad", "target": "currit" }, { "known": "megáll", "target": "consistit" }, { "known": "lát", "target": "videt" }, { "known": "hall", "target": "audit" }, { "known": "kiabál", "target": "clamat" } ] } },
  { "type": "multipleChoice", "data": { "question": "Van egy piros labdám.", "options": ["Pila rubra mihi est.", "Liber novus tibi est.", "Aqua frigida nobis est."], "correctAnswer": "Pila rubra mihi est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "piros", "target": "ruber" }, { "known": "kék", "target": "caeruleus" }, { "known": "zöld", "target": "viridis" }, { "known": "sárga", "target": "flavus" }, { "known": "fehér", "target": "albus" } ] } },
  { "type": "multipleChoice", "data": { "question": "Hol vannak a gyerekek?", "options": ["Ubi sunt pueri?", "Quis est hic puer?", "Cur rident puellae?"], "correctAnswer": "Ubi sunt pueri?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "itt", "target": "hic" }, { "known": "ott", "target": "illic" }, { "known": "közel", "target": "prope" }, { "known": "távol", "target": "procul" }, { "known": "szemben", "target": "adversus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A fiú a nagy fát nézi.", "options": ["Puer arborem magnam spectat.", "Puella florem parvum videt.", "Mater avem audit."], "correctAnswer": "Puer arborem magnam spectat." } },
  { "type": "multipleChoice", "data": { "question": "A gyerekek nevetnek.", "options": ["Pueri rident.", "Pueri flent.", "Pueri dormiunt."], "correctAnswer": "Pueri rident." } },
  { "type": "multipleChoice", "data": { "question": "Vigyázz a kocsira!", "options": ["Cave carrum!", "Aperi portam!", "Veni huc!"], "correctAnswer": "Cave carrum!" } },
  { "type": "matching", "data": { "pairs": [ { "known": "kocsi", "target": "carrus" }, { "known": "út", "target": "iter" }, { "known": "kapu", "target": "porta" }, { "known": "fal", "target": "murus" }, { "known": "ablak", "target": "fenestra" } ] } }
];

const lecke_babamama: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A baba alszik.", "options": ["Infans dormit.", "Mater cantat.", "Pater laborat."], "correctAnswer": "Infans dormit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "baba", "target": "infans" }, { "known": "anya", "target": "mater" }, { "known": "apa", "target": "pater" }, { "known": "gyermek", "target": "puer" }, { "known": "család", "target": "familia" } ] } },
  { "type": "multipleChoice", "data": { "question": "Szeretem az anyámat.", "options": ["Amo matrem meam.", "Video patrem meum.", "Audio infantem."], "correctAnswer": "Amo matrem meam." } },
  { "type": "matching", "data": { "pairs": [ { "known": "bölcső", "target": "cunae" }, { "known": "tej", "target": "lac" }, { "known": "játék", "target": "ludus" }, { "known": "ház", "target": "domus" }, { "known": "ágy", "target": "lectus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A baba tejet iszik.", "options": ["Infans lac bibit.", "Mater panem edit.", "Pater aquam videt."], "correctAnswer": "Infans lac bibit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "sír", "target": "flet" }, { "known": "nevet", "target": "ridet" }, { "known": "játszik", "target": "ludit" }, { "known": "énekel", "target": "cantat" }, { "known": "ölel", "target": "amplectitur" } ] } },
  { "type": "multipleChoice", "data": { "question": "Az anya énekel a babának.", "options": ["Mater infanti cantat.", "Pater in horto est.", "Infans in cuna flet."], "correctAnswer": "Mater infanti cantat." } },
  { "type": "matching", "data": { "pairs": [ { "known": "kicsi", "target": "parvus" }, { "known": "szép", "target": "pulcher" }, { "known": "édes", "target": "dulcis" }, { "known": "boldog", "target": "laetus" }, { "known": "drága", "target": "carus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A bölcső kicsi.", "options": ["Cunae parvae sunt.", "Domus magna est.", "Lectus durus est."], "correctAnswer": "Cunae parvae sunt." } },
  { "type": "multipleChoice", "data": { "question": "Hol van a baba?", "options": ["Ubi est infans?", "Quis est mater?", "Quid est hoc?"], "correctAnswer": "Ubi est infans?" } },
  { "type": "multipleChoice", "data": { "question": "A baba nevet.", "options": ["Infans ridet.", "Infans flent.", "Infans dormit."], "correctAnswer": "Infans ridet." } },
  { "type": "matching", "data": { "pairs": [ { "known": "szeretet", "target": "amor" }, { "known": "élet", "target": "vita" }, { "known": "lágy", "target": "mollis" }, { "known": "tiszta", "target": "purus" }, { "known": "első", "target": "primus" } ] } }
];

const lecke_szinek: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Az ég kék.", "options": ["Caelum caeruleum est.", "Caelum rubrum est.", "Terra viridis est."], "correctAnswer": "Caelum caeruleum est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "piros", "target": "ruber" }, { "known": "fehér", "target": "albus" }, { "known": "fekete", "target": "niger" }, { "known": "sárga", "target": "flavus" }, { "known": "kék", "target": "caeruleus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A fű zöld.", "options": ["Herba viridis est.", "Flos flavus est.", "Aqua caerulea est."], "correctAnswer": "Herba viridis est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "zöld", "target": "viridis" }, { "known": "szürke", "target": "canus" }, { "known": "barna", "target": "fuscus" }, { "known": "lila", "target": "purpureus" }, { "known": "arany", "target": "aureus" } ] } },
  { "type": "multipleChoice", "data": { "question": "Fehér lovat látok.", "options": ["Equum album video.", "Canem nigrum video.", "Cervum ruffum video."], "correctAnswer": "Equum album video." } },
  { "type": "matching", "data": { "pairs": [ { "known": "rózsaszín", "target": "roseus" }, { "known": "ezüst", "target": "argenteus" }, { "known": "sötét", "target": "obscurus" }, { "known": "világos", "target": "clarus" }, { "known": "tarka", "target": "varius" } ] } },
  { "type": "multipleChoice", "data": { "question": "A rózsa piros.", "options": ["Rosa rubra est.", "Rosa alba est.", "Rosa flava est."], "correctAnswer": "Rosa rubra est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "szín", "target": "color" }, { "known": "festék", "target": "pigmentum" }, { "known": "fény", "target": "lux" }, { "known": "árnyék", "target": "umbra" }, { "known": "szivárvány", "target": "iris" } ] } },
  { "type": "multipleChoice", "data": { "question": "Fekete kutya fut.", "options": ["Canis niger currit.", "Feles alba dormit.", "Lupus canus latet."], "correctAnswer": "Canis niger currit." } },
  { "type": "multipleChoice", "data": { "question": "Sárga a nap.", "options": ["Sol flavus est.", "Luna alba est.", "Stella aurea est."], "correctAnswer": "Sol flavus est." } },
  { "type": "multipleChoice", "data": { "question": "Milyen színű ez?", "options": ["Qualis color est hoc?", "Ubi est color?", "Quis colorat hoc?"], "correctAnswer": "Qualis color est hoc?" } },
  { "type": "multipleChoice", "data": { "question": "A falak fehérek.", "options": ["Muri albi sunt.", "Portae rubrae sunt.", "Fenestrae caeruleae sunt."], "correctAnswer": "Muri albi sunt." } }
];

const lecke_templom: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A templom szent.", "options": ["Templum sacrum est.", "Domus parva est.", "Forum magnum est."], "correctAnswer": "Templum sacrum est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "templom", "target": "templum" }, { "known": "isten", "target": "deus" }, { "known": "oltár", "target": "ara" }, { "known": "pap", "target": "sacerdos" }, { "known": "imádkozik", "target": "orat" } ] } },
  { "type": "multipleChoice", "data": { "question": "Hol van az oltár?", "options": ["Ubi est ara?", "Quis est sacerdos?", "Quid est donum?"], "correctAnswer": "Ubi est ara?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "áldoz", "target": "sacrificat" }, { "known": "ad", "target": "dat" }, { "known": "kér", "target": "rogat" }, { "known": "lát", "target": "videt" }, { "known": "hall", "target": "audit" } ] } },
  { "type": "multipleChoice", "data": { "question": "A pap a templomban van.", "options": ["Sacerdos in templo est.", "Agricola in agro est.", "Nauta in navi est."], "correctAnswer": "Sacerdos in templo est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "szent", "target": "sacer" }, { "known": "kegyes", "target": "pius" }, { "known": "isteni", "target": "divinus" }, { "known": "magas", "target": "altus" }, { "known": "régi", "target": "antiquus" } ] } },
  { "type": "multipleChoice", "data": { "question": "Imádkozom az Istenhez.", "options": ["Oro deum.", "Video canem.", "Ambulo in via."], "correctAnswer": "Oro deum." } },
  { "type": "matching", "data": { "pairs": [ { "known": "szobor", "target": "statua" }, { "known": "ajándék", "target": "donum" }, { "known": "láng", "target": "flamma" }, { "known": "füst", "target": "fumus" }, { "known": "olaj", "target": "oleum" } ] } },
  { "type": "multipleChoice", "data": { "question": "Adunk ajándékokat.", "options": ["Damus dona.", "Capimus arma.", "Legimus libros."], "correctAnswer": "Damus dona." } },
  { "type": "matching", "data": { "pairs": [ { "known": "istennő", "target": "dea" }, { "known": "Jupiter", "target": "Iuppiter" }, { "known": "Vénusz", "target": "Venus" }, { "known": "Mars", "target": "Mars" }, { "known": "Apolló", "target": "Apollo" } ] } },
  { "type": "multipleChoice", "data": { "question": "Látod a szobrot?", "options": ["Videsne statuam?", "Audisne vocem?", "Sentisne odorem?"], "correctAnswer": "Videsne statuam?" } },
  { "type": "multipleChoice", "data": { "question": "A templom szép.", "options": ["Templum pulchrum est.", "Urbs magna est.", "Via longa est."], "correctAnswer": "Templum pulchrum est." } }
];

const lecke_utca: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Hol van a főtér?", "options": ["Ubi est forum?", "Quid est forum?", "Cur est forum?"], "correctAnswer": "Ubi est forum?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "utca", "target": "via" }, { "known": "út", "target": "iter" }, { "known": "város", "target": "urbs" }, { "known": "falu", "target": "vicus" }, { "known": "tér", "target": "forum" } ] } },
  { "type": "multipleChoice", "data": { "question": "Egyenesen megyek.", "options": ["Recte eo.", "Curro celeriter.", "Dormio domi."], "correctAnswer": "Recte eo." } },
  { "type": "matching", "data": { "pairs": [ { "known": "ház", "target": "domus" }, { "known": "bolt", "target": "taberna" }, { "known": "kapu", "target": "porta" }, { "known": "fal", "target": "murus" }, { "known": "ablak", "target": "fenestra" } ] } },
  { "type": "multipleChoice", "data": { "question": "A híd a folyó felett van.", "options": ["Pons supra flumen est.", "Navis in flumine est.", "Puer sub arbore est."], "correctAnswer": "Pons supra flumen est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "balra", "target": "sinistra" }, { "known": "jobbra", "target": "dextra" }, { "known": "közel", "target": "prope" }, { "known": "távol", "target": "procul" }, { "known": "itt", "target": "hic" } ] } },
  { "type": "multipleChoice", "data": { "question": "Látok egy embert az utcán.", "options": ["Video hominem in via.", "Audio canem in horto.", "Video navem in mari."], "correctAnswer": "Video hominem in via." } },
  { "type": "matching", "data": { "pairs": [ { "known": "járda", "target": "semita" }, { "known": "kereszteződés", "target": "compitum" }, { "known": "lámpa", "target": "lucerna" }, { "known": "oszlop", "target": "columna" }, { "known": "szobor", "target": "statua" } ] } },
  { "type": "multipleChoice", "data": { "question": "Ez az épület nagyon magas.", "options": ["Hoc aedificium altissimum est.", "Haec via longa est.", "Hic murus parvus est."], "correctAnswer": "Hoc aedificium altissimum est." } },
  { "type": "matching", "data": { "pairs": [ { "known": "sétál", "target": "ambulat" }, { "known": "fut", "target": "currit" }, { "known": "megáll", "target": "consistit" }, { "known": "keres", "target": "quaerit" }, { "known": "talál", "target": "invenit" } ] } },
  { "type": "multipleChoice", "data": { "question": "Hová vezet ez az út?", "options": ["Quo ducit haec via?", "Unde venit hic puer?", "Quid facit hic homo?"], "correctAnswer": "Quo ducit haec via?" } },
  { "type": "multipleChoice", "data": { "question": "A piac tele van emberekkel.", "options": ["Forum plenum est hominibus.", "Schola vacua est.", "Domus plena est amicis."], "correctAnswer": "Forum plenum est hominibus." } }
];

const lecke_iskola: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Hol van az iskola?", "options": ["Ubi est schola?", "Quis est magister?", "Quid est hoc?"], "correctAnswer": "Ubi est schola?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "iskola", "target": "schola" }, { "known": "tanár", "target": "magister" }, { "known": "diák", "target": "discipulus" }, { "known": "könyv", "target": "liber" }, { "known": "toll", "target": "calamus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A diák ír.", "options": ["Discipulus scribit.", "Discipulus dormit.", "Magister currit."], "correctAnswer": "Discipulus scribit." } },
  { "type": "matching", "data": { "pairs": [ { "known": "tábla", "target": "tabula" }, { "known": "asztal", "target": "mensa" }, { "known": "szék", "target": "sella" }, { "known": "ajtó", "target": "ianua" }, { "known": "papír", "target": "charta" } ] } },
  { "type": "multipleChoice", "data": { "question": "Ez az én könyvem.", "options": ["Hic est liber meus.", "Haec est via tua.", "Ubi est liber?"], "correctAnswer": "Hic est liber meus." } },
  { "type": "matching", "data": { "pairs": [ { "known": "tanul", "target": "discit" }, { "known": "tanít", "target": "docet" }, { "known": "olvas", "target": "legit" }, { "known": "ír", "target": "scribit" }, { "known": "hallgat", "target": "audit" } ] } },
  { "type": "multipleChoice", "data": { "question": "Nyisd ki a könyvet!", "options": ["Aperi librum!", "Claude ianuam!", "Sede in sella!"], "correctAnswer": "Aperi librum!" } },
  { "type": "matching", "data": { "pairs": [ { "known": "okos", "target": "sapiens" }, { "known": "nehéz", "target": "difficilis" }, { "known": "könnyű", "target": "facilis" }, { "known": "jól", "target": "bene" }, { "known": "rosszul", "target": "male" } ] } },
  { "type": "multipleChoice", "data": { "question": "Mit csinál a tanár?", "options": ["Quid facit magister?", "Ubi est magister?", "Quis est magister?"], "correctAnswer": "Quid facit magister?" } },
  { "type": "matching", "data": { "pairs": [ { "known": "osztály", "target": "classis" }, { "known": "könyvtár", "target": "bibliotheca" }, { "known": "lány", "target": "puella" }, { "known": "fiú", "target": "puer" }, { "known": "barát", "target": "amicus" } ] } },
  { "type": "multipleChoice", "data": { "question": "A könyv az asztalon van.", "options": ["Liber in mensa est.", "Liber sub sella est.", "Puer in horto est."], "correctAnswer": "Liber in mensa est." } },
  { "type": "multipleChoice", "data": { "question": "Szeretek tanulni.", "options": ["Amo discere.", "Odio scribere.", "Nolo legere."], "correctAnswer": "Amo discere." } }
];

const lecke_baratsag: LessonTask[] = [
    { "type": "multipleChoice", "data": { "question": "Ki a barátod?", "options": ["Quis est amicus tuus?", "Ubi est domus tua?", "Quid facis hodie?"], "correctAnswer": "Quis est amicus tuus?" } },
    { "type": "matching", "data": { "pairs": [{ "known": "barát", "target": "amicus" }, { "known": "barátnő", "target": "amica" }, { "known": "ellenség", "target": "inimicus" }, { "known": "szeretet", "target": "amor" }, { "known": "bizalom", "target": "fides" }] } },
    { "type": "multipleChoice", "data": { "question": "Van egy jó barátom.", "options": ["Habeo bonum amicum.", "Video malum canem.", "Ambulo in horto."], "correctAnswer": "Habeo bonum amicum." } },
    { "type": "matching", "data": { "pairs": [{ "known": "boldog", "target": "felix" }, { "known": "szomorú", "target": "tristis" }, { "known": "együtt", "target": "una" }, { "known": "egyedül", "target": "solus" }, { "known": "mindig", "target": "semper" }] } },
    { "type": "multipleChoice", "data": { "question": "A barátok együtt sétálnak.", "options": ["Amici una ambulant.", "Pueri in schola dormiunt.", "Milites in bello pugnant."], "correctAnswer": "Amici una ambulant." } },
    { "type": "matching", "data": { "pairs": [{ "known": "ad", "target": "dat" }, { "known": "kap", "target": "accipit" }, { "known": "ajándék", "target": "donum" }, { "known": "hűség", "target": "fidelitas" }, { "known": "igaz", "target": "verus" }] } },
    { "type": "multipleChoice", "data": { "question": "A barátság örök.", "options": ["Amicitia est aeterna.", "Vita est brevis.", "Via est longa."], "correctAnswer": "Amicitia est aeterna." } },
    { "type": "matching", "data": { "pairs": [{ "known": "kedves", "target": "carus" }, { "known": "jószívű", "target": "benignus" }, { "known": "hűséges", "target": "fidus" }, { "known": "hazug", "target": "mendax" }, { "known": "bátor", "target": "fortis" }] } },
    { "type": "multipleChoice", "data": { "question": "Szereted a barátodat?", "options": ["Amasne amicum tuum?", "Videsne montem?", "Audisne vocem?"], "correctAnswer": "Amasne amicum tuum?" } },
    { "type": "matching", "data": { "pairs": [{ "known": "ismerős", "target": "notus" }, { "known": "idegen", "target": "ignotus" }, { "known": "szomszéd", "target": "vicinus" }, { "known": "társ", "target": "socius" }, { "known": "hospes", "target": "hospes" }] } },
    { "type": "multipleChoice", "data": { "question": "Köszönöm, barátom.", "options": ["Gratias tibi ago, amice.", "Salve, magister.", "Vale, pater."], "correctAnswer": "Gratias tibi ago, amice." } },
    { "type": "matching", "data": { "pairs": [{ "known": "találkozik", "target": "occurrit" }, { "known": "beszélget", "target": "colloquitur" }, { "known": "nevet", "target": "ridet" }, { "known": "sír", "target": "flet" }, { "known": "segít", "target": "adiuvat" }] } }
];

const lecke_tenger: LessonTask[] = [
    { "type": "multipleChoice", "data": { "question": "A tenger nagy.", "options": ["Mare magnum est.", "Terra parva est.", "Caelum altum est."], "correctAnswer": "Mare magnum est." } },
    { "type": "matching", "data": { "pairs": [{ "known": "tenger", "target": "mare" }, { "known": "víz", "target": "aqua" }, { "known": "hajó", "target": "navis" }, { "known": "matróz", "target": "nauta" }, { "known": "part", "target": "litus" }] } },
    { "type": "multipleChoice", "data": { "question": "Látok egy hajót.", "options": ["Video navem.", "Audio ventum.", "Ambulo in litore."], "correctAnswer": "Video navem." } },
    { "type": "matching", "data": { "pairs": [{ "known": "hal", "target": "piscis" }, { "known": "sziget", "target": "insula" }, { "known": "szél", "target": "ventus" }, { "known": "hullám", "target": "unda" }, { "known": "kék", "target": "caeruleus" }] } },
    { "type": "multipleChoice", "data": { "question": "A matróz hajózik.", "options": ["Nauta navigat.", "Agricola laborat.", "Puer natat."], "correctAnswer": "Nauta navigat." } },
    { "type": "matching", "data": { "pairs": [{ "known": "kikötő", "target": "portus" }, { "known": "nap", "target": "sol" }, { "known": "homok", "target": "harena" }, { "known": "csónak", "target": "cymba" }, { "known": "vihar", "target": "tempestas" }] } },
    { "type": "multipleChoice", "data": { "question": "Hol van a kikötő?", "options": ["Ubi est portus?", "Quo vadis?", "Unde venis?"], "correctAnswer": "Ubi est portus?" } },
    { "type": "matching", "data": { "pairs": [{ "known": "úszik", "target": "natat" }, { "known": "iszik", "target": "bibit" }, { "known": "mély", "target": "profundus" }, { "known": "széles", "target": "latus" }, { "known": "hideg", "target": "frigidus" }] } },
    { "type": "multipleChoice", "data": { "question": "A víz hideg.", "options": ["Aqua frigida est.", "Ignis calidus est.", "Vinum bonum est."], "correctAnswer": "Aqua frigida est." } },
    { "type": "matching", "data": { "pairs": [{ "known": "delfin", "target": "delphinus" }, { "known": "szikla", "target": "saxum" }, { "known": "csillag", "target": "stella" }, { "known": "ég", "target": "caelum" }, { "known": "folyó", "target": "flumen" }] } },
    { "type": "multipleChoice", "data": { "question": "Szeretjük a tengert.", "options": ["Amamus mare.", "Timemus silvam.", "Videmus urbem."], "correctAnswer": "Amamus mare." } },
    { "type": "multipleChoice", "data": { "question": "Halak vannak a vízben.", "options": ["Sunt pisces in aqua.", "Sunt aves in caelo.", "Sunt leones in terra."], "correctAnswer": "Sunt pisces in aqua." } }
];

const lecke_haboru: LessonTask[] = [
    { "type": "multipleChoice", "data": { "question": "A katona harcol.", "options": ["Miles pugnat.", "Nauta navigat.", "Agricola laborat."], "correctAnswer": "Miles pugnat." } },
    { "type": "matching", "data": { "pairs": [{ "known": "háború", "target": "bellum" }, { "known": "béke", "target": "pax" }, { "known": "katona", "target": "miles" }, { "known": "ellenség", "target": "hostis" }, { "known": "vezér", "target": "dux" }] } },
    { "type": "multipleChoice", "data": { "question": "Hol van a kard?", "options": ["Ubi est gladius?", "Quid est scutum?", "Quis est miles?"], "correctAnswer": "Ubi est gladius?" } },
    { "type": "matching", "data": { "pairs": [ { "known": "kard", "target": "gladius" }, { "known": "pajzs", "target": "scutum" }, { "known": "sisak", "target": "galea" }, { "known": "tábor", "target": "castra" }, { "known": "sereg", "target": "exercitus" }] } },
    { "type": "multipleChoice", "data": { "question": "Megnyerjük a háborút.", "options": ["Vincimus bellum.", "Amittimus pacem.", "Fugimus e castris."], "correctAnswer": "Vincimus bellum." } },
  { "type": "matching", "data": { "pairs": [{ "known": "harcol", "target": "pugnat" }, { "known": "győz", "target": "vincit" }, { "known": "véd", "target": "defendit" }, { "known": "támad", "target": "oppugnat" }, { "known": "menekül", "target": "fugit" }] } },
    { "type": "multipleChoice", "data": { "question": "Jön az ellenség.", "options": ["Hostis venit.", "Amicus discedit.", "Dux dormit."], "correctAnswer": "Hostis venit." } },
    { "type": "matching", "data": { "pairs": [{ "known": "bátor", "target": "fortis" }, { "known": "erős", "target": "validus" }, { "known": "veszélyes", "target": "periculosus" }, { "known": "biztonságos", "target": "tutus" }, { "known": "gyors", "target": "celer" }] } },
    { "type": "multipleChoice", "data": { "question": "A béke jó.", "options": ["Pax bona est.", "Bellum malum est.", "Via longa est."], "correctAnswer": "Pax bona est." } },
    { "type": "matching", "data": { "pairs": [{ "known": "győzelem", "target": "victoria" }, { "known": "veszély", "target": "periculum" }, { "known": "fegyver", "target": "arma" }, { "known": "nyíl", "target": "sagitta" }, { "known": "íj", "target": "arcus" }] } },
    { "type": "multipleChoice", "data": { "question": "A katonák a táborban vannak.", "options": ["Milites in castris sunt.", "Puer iin schola sunt.", "Nautae in navi sunt."], "correctAnswer": "Milites in castris sunt." } },
    { "type": "multipleChoice", "data": { "question": "Van egy kardom.", "options": ["Habeo gladium.", "Video hostem.", "Timeo bellum."], "correctAnswer": "Habeo gladium." } }
];

const lecke_varos: LessonTask[] = [
    { "type": "multipleChoice", "data": { "question": "A város régi.", "options": ["Urbs vetus est.", "Domus nova est.", "Via longa est."], "correctAnswer": "Urbs vetus est." } },
    { "type": "matching", "data": { "pairs": [{ "known": "város", "target": "urbs" }, { "known": "polgár", "target": "civis" }, { "known": "fal", "target": "murus" }, { "known": "kapu", "target": "porta" }, { "known": "torony", "target": "turris" }] } },
    { "type": "multipleChoice", "data": { "question": "Én vagyok a polgár.", "options": ["Ego sum civis.", "Tu es servus.", "Ille est miles."], "correctAnswer": "Ego sum civis." } },
    { "type": "matching", "data": { "pairs": [{ "known": "templom", "target": "templum" }, { "known": "színház", "target": "theatrum" }, { "known": "amfiteátrum", "target": "amphitheatrum" }, { "known": "fürdő", "target": "thermae" }, { "known": "vízvezeték", "target": "aquaeductus" }] } },
    { "type": "multipleChoice", "data": { "question": "Városokat építenek.", "options": ["Urbes aedificant.", "Muros delent.", "Vias muniunt."], "correctAnswer": "Urbes aedificant." } },
    { "type": "matching", "data": { "pairs": [{ "known": "épít", "target": "aedificat" }, { "known": "lakik", "target": "habitat" }, { "known": "uralkodik", "target": "regnat" }, { "known": "dolgozik", "target": "laborat" }, { "known": "alszik", "target": "dormit" }] } },
    { "type": "multipleChoice", "data": { "question": "Hol van a fórum?", "options": ["Ubi est forum?", "Quo vadis?", "Unde venis?"], "correctAnswer": "Ubi est forum?" } },
    { "type": "matching", "data": { "pairs": [{ "known": "nagy", "target": "magnus" }, { "known": "kicsi", "target": "parvus" }, { "known": "zsúfolt", "target": "frequens" }, { "known": "üres", "target": "vacuus" }, { "known": "gazdag", "target": "dives" }] } },
    { "type": "multipleChoice", "data": { "question": "Sok ház van a városban.", "options": ["Multae domus in urbe sunt.", "Pauci homines in via sunt.", "Nulla arbor in horto est."], "correctAnswer": "Multae domus in urbe sunt." } },
    { "type": "matching", "data": { "pairs": [{ "known": "piac", "target": "mercatus" }, { "known": "bolt", "target": "taberna" }, { "known": "út", "target": "via" }, { "known": "szobor", "target": "statua" }, { "known": "oszlop", "target": "columna" }] } },
    { "type": "multipleChoice", "data": { "question": "Sétálunk a városban.", "options": ["Ambulamus in urbe.", "Sedemus in casa.", "Currimus in campo."], "correctAnswer": "Ambulamus in urbe." } },
    { "type": "multipleChoice", "data": { "question": "Látod a falakat?", "options": ["Videsne muros?", "Audisne voces?", "Sentisne ventum?"], "correctAnswer": "Videsne muros?" } }
];

const lecke_piac: LessonTask[] = [
    { "type": "multipleChoice", "data": { "question": "Veszek ételt.", "options": ["Emo cibum.", "Vendo aquam.", "Bibo vinum."], "correctAnswer": "Emo cibum." } },
    { "type": "matching", "data": { "pairs": [{ "known": "piac", "target": "mercatus" }, { "known": "pénz", "target": "pecunia" }, { "known": "ár", "target": "pretium" }, { "known": "kereskedő", "target": "mercator" }, { "known": "vevő", "target": "emptor" }] } },
    { "type": "multipleChoice", "data": { "question": "Mennyibe kerül?", "options": ["Quanti constat?", "Ubi est?", "Quis est?"], "correctAnswer": "Quanti constat?" } },
    { "type": "matching", "data": { "pairs": [{ "known": "kenyér", "target": "panis" }, { "known": "bor", "target": "vinum" }, { "known": "gyümölcs", "target": "fructus" }, { "known": "zöldség", "target": "holus" }, { "known": "hús", "target": "caro" }] } },
    { "type": "multipleChoice", "data": { "question": "A kereskedő árul.", "options": ["Mercator vendit.", "Emptor emit.", "Agricola arat."], "correctAnswer": "Mercator vendit." } },
    { "type": "matching", "data": { "pairs": [ { "known": "vesz", "target": "emit" }, { "known": "elad", "target": "vendit" }, { "known": "fizet", "target": "solvit" }, { "known": "számol", "target": "numerat" }, { "known": "cipel", "target": "portat" }] } },
    { "type": "multipleChoice", "data": { "question": "Van pénzem.", "options": ["Habeo pecuniam.", "Non habeo domum.", "Video amicum."], "correctAnswer": "Habeo pecuniam." } },
    { "type": "matching", "data": { "pairs": [{ "known": "olcsó", "target": "vilis" }, { "known": "drága", "target": "carus" }, { "known": "sok", "target": "multus" }, { "known": "kevés", "target": "paucus" }, { "known": "jó", "target": "bonus" }] } },
    { "type": "multipleChoice", "data": { "question": "Ez a bor drága.", "options": ["Hoc vinum carum est.", "Hic panis vilis est.", "Haec aqua frigida est."], "correctAnswer": "Hoc vinum carum est." } },
    { "type": "matching", "data": { "pairs": [{ "known": "kosár", "target": "corbis" }, { "known": "érme", "target": "nummus" }, { "known": "tojás", "target": "ovum" }, { "known": "sajt", "target": "caseus" }, { "known": "olaj", "target": "oleum" }] } },
    { "type": "multipleChoice", "data": { "question": "Szeretem a piacot.", "options": ["Amo mercatum.", "Timeo bellum.", "Laudo scholam."], "correctAnswer": "Amo mercatum." } },
    { "type": "multipleChoice", "data": { "question": "Hol van a piac?", "options": ["Ubi est mercatus?", "Quo vadis?", "Unde venis?"], "correctAnswer": "Ubi est mercatus?" } }
];

const lecke_szinhaz: LessonTask[] = [
    { "type": "multipleChoice", "data": { "question": "A színházban vagyunk.", "options": ["In theatro sumus.", "In foro sumus.", "In schola sumus."], "correctAnswer": "In theatro sumus." } },
    { "type": "matching", "data": { "pairs": [{ "known": "színház", "target": "theatrum" }, { "known": "színész", "target": "actor" }, { "known": "néző", "target": "spectator" }, { "known": "darab", "target": "fabula" }, { "known": "költő", "target": "poeta" }] } },
    { "type": "multipleChoice", "data": { "question": "A színész jól játszik.", "options": ["Actor bene agit.", "Nauta bene navigat.", "Agricola bene arat."], "correctAnswer": "Actor bene agit." } },
    { "type": "matching", "data": { "pairs": [{ "known": "színpad", "target": "scaena" }, { "known": "maszk", "target": "persona" }, { "known": "kórus", "target": "chorus" }, { "known": "zene", "target": "musica" }, { "known": "tánc", "target": "saltatio" }] } },
    { "type": "multipleChoice", "data": { "question": "Nézzük a komédiát.", "options": ["Spectamus comoediam.", "Legimus librum.", "Scribimus epistulam."], "correctAnswer": "Spectamus comoediam." } },
    { "type": "matching", "data": { "pairs": [{ "known": "tapsol", "target": "plaudit" }, { "known": "nevet", "target": "ridet" }, { "known": "sír", "target": "flet" }, { "known": "belép", "target": "intrat" }, { "known": "kimegy", "target": "exit" }] } },
    { "type": "multipleChoice", "data": { "question": "Ki a színész?", "options": ["Quis est actor?", "Ubi est theatrum?", "Quid est fabula?"], "correctAnswer": "Quis est actor?" } },
    { "type": "matching", "data": { "pairs": [{ "known": "komédia", "target": "comoedia" }, { "known": "tragédia", "target": "tragoedia" }, { "known": "hang", "target": "vox" }, { "known": "arc", "target": "facies" }, { "known": "művészet", "target": "ars" }] } },
    { "type": "multipleChoice", "data": { "question": "A közönség tapsol.", "options": ["Spectatores plaudunt.", "Milites pugnant.", "Discipuli discunt."], "correctAnswer": "Spectatores plaudunt." } },
    { "type": "matching", "data": { "pairs": [{ "known": "jegy", "target": "tessera" }, { "known": "ülés", "target": "sedes" }, { "known": "sor", "target": "ordo" }, { "known": "csend", "target": "silentium" }, { "known": "zaj", "target": "clamor" }] } },
    { "type": "multipleChoice", "data": { "question": "Szeretem a színházat.", "options": ["Amo theatrum.", "Timeo bellum.", "Video mare."], "correctAnswer": "Amo theatrum." } },
    { "type": "multipleChoice", "data": { "question": "A történet szomorú.", "options": ["Fabula tristis est.", "Urbs magna est.", "Vita laeta est."], "correctAnswer": "Fabula tristis est." } }
];

const lecke_vadaszat: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A vadász az erdőben sétál.", "options": ["Venator in silva ambulat.", "Agricola in agro est.", "Nauta in nave est."], "correctAnswer": "Venator in silva ambulat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "vadász", "target": "venator" }, { "known": "erdő", "target": "silva" }, { "known": "nyíl", "target": "sagitta" }, { "known": "íj", "target": "arcus" }, { "known": "kutya", "target": "canis" }] } },
  { "type": "multipleChoice", "data": { "question": "Látok egy szarvast.", "options": ["Video cervum.", "Video lupum.", "Video ursum."], "correctAnswer": "Video cervum." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szarvas", "target": "cervus" }, { "known": "vaddisznó", "target": "aper" }, { "known": "farkas", "target": "lupus" }, { "known": "róka", "target": "vulpes" }, { "known": "nyúl", "target": "lepus" }] } },
  { "type": "multipleChoice", "data": { "question": "A kutya gyorsan fut.", "options": ["Canis celeriter currit.", "Puer lente ambulat.", "Avis alte volat."], "correctAnswer": "Canis celeriter currit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fut", "target": "currit" }, { "known": "elkap", "target": "capit" }, { "known": "megöl", "target": "interficit" }, { "known": "rejtőzik", "target": "latet" }, { "known": "menekül", "target": "fugit" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol van az íj?", "options": ["Ubi est arcus?", "Quis est venator?", "Quid est hoc?"], "correctAnswer": "Ubi est arcus?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "lándzsa", "target": "hasta" }, { "known": "háló", "target": "rete" }, { "known": "kürt", "target": "cornu" }, { "known": "nyom", "target": "vestigium" }, { "known": "hús", "target": "caro" }] } },
  { "type": "multipleChoice", "data": { "question": "A vaddisznó veszélyes.", "options": ["Aper periculosus est.", "Lepus timidus est.", "Cervus celer est."], "correctAnswer": "Aper periculosus est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fa", "target": "arbor" }, { "known": "bokor", "target": "frutex" }, { "known": "folyó", "target": "flumen" }, { "known": "hegy", "target": "mons" }, { "known": "mező", "target": "campus" }] } },
  { "type": "multipleChoice", "data": { "question": "A vadász elejti a farkast.", "options": ["Venator lupum capit.", "Lupus ovem edit.", "Canis leporem sequitur."], "correctAnswer": "Venator lupum capit." } },
  { "type": "multipleChoice", "data": { "question": "Szeretünk vadászni.", "options": ["Amamus venari.", "Odimus currere.", "Timeemus silvam."], "correctAnswer": "Amamus venari." } }
];

const lecke_arena: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A gladiátor harcol.", "options": ["Gladiator pugnat.", "Nauta navigat.", "Sacerdos orat."], "correctAnswer": "Gladiator pugnat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "aréna", "target": "arena" }, { "known": "gladiátor", "target": "gladiator" }, { "known": "kard", "target": "gladius" }, { "known": "pajzs", "target": "scutum" }, { "known": "vér", "target": "sanguis" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a császár?", "options": ["Ubi est imperator?", "Quis est miles?", "Quid est spectaculum?"], "correctAnswer": "Ubi est imperator?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "nép", "target": "populus" }, { "known": "tömeg", "target": "turba" }, { "known": "látványosság", "target": "spectaculum" }, { "known": "állat", "target": "bestia" }, { "known": "oroszlán", "target": "leo" }] } },
  { "type": "multipleChoice", "data": { "question": "A nép kiabál.", "options": ["Populus clamat.", "Puer ridet.", "Magister docet."], "correctAnswer": "Populus clamat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "harcol", "target": "pugnat" }, { "known": "győz", "target": "vincit" }, { "known": "meghal", "target": "perit" }, { "known": "néz", "target": "spectat" }, { "known": "lát", "target": "videt" }] } },
  { "type": "multipleChoice", "data": { "question": "Látom az arénát.", "options": ["Video arenam.", "Audio vocem.", "Habeo gladium."], "correctAnswer": "Video arenam." } },
  { "type": "matching", "data": { "pairs": [{ "known": "homok", "target": "harena" }, { "known": "fegyver", "target": "arma" }, { "known": "sisak", "target": "galea" }, { "known": "lándzsa", "target": "hasta" }, { "known": "győzelem", "target": "victoria" }] } },
  { "type": "multipleChoice", "data": { "question": "Az oroszlán nagy.", "options": ["Leo magnus est.", "Canis parvus est.", "Facies pulchra est."], "correctAnswer": "Leo magnus est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "bátor", "target": "fortis" }, { "known": "kegyetlen", "target": "crudelis" }, { "known": "erős", "target": "validus" }, { "known": "híres", "target": "notus" }, { "known": "veszélyes", "target": "periculosus" }] } },
  { "type": "multipleChoice", "data": { "question": "Gladiátorok vannak az arénában.", "options": ["Gladiatores in arena sunt.", "Milites in castris sunt.", "Nautae in mari sunt."], "correctAnswer": "Gladiatores in arena sunt." } },
  { "type": "multipleChoice", "data": { "question": "A győzelem szép.", "options": ["Victoria pulchra est.", "Pugna periculosa est.", "Vita brevis est."], "correctAnswer": "Victoria pulchra est." } }
];

const lecke_reggeli: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Reggelit eszem.", "options": ["Ientaculum consumo.", "Cenam consumo.", "Prandium consumo."], "correctAnswer": "Ientaculum consumo." } },
  { "type": "matching", "data": { "pairs": [{ "known": "kenyér", "target": "panis" }, { "known": "tej", "target": "lac" }, { "known": "tojás", "target": "ovum" }, { "known": "méz", "target": "mel" }, { "known": "víz", "target": "aqua" }] } },
  { "type": "multipleChoice", "data": { "question": "Iszom a tejet.", "options": ["Bibo lac.", "Bibo aquam.", "Bibo vinum."], "correctAnswer": "Bibo lac." } },
  { "type": "matching", "data": { "pairs": [{ "known": "eszik", "target": "edit" }, { "known": "iszik", "target": "bibit" }, { "known": "ül", "target": "sedet" }, { "known": "készít", "target": "parat" }, { "known": "ébred", "target": "expergiscitur" }] } },
  { "type": "multipleChoice", "data": { "question": "A kenyér friss.", "options": ["Panis recens est.", "Panis vetus est.", "Panis durus est."], "correctAnswer": "Panis recens est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "meleg", "target": "calidus" }, { "known": "hideg", "target": "frigidus" }, { "known": "édes", "target": "dulcis" }, { "known": "friss", "target": "recens" }, { "known": "jó", "target": "bonus" }] } },
  { "type": "multipleChoice", "data": { "question": "Kérsz mézet?", "options": ["Visne mel?", "Visne aquam?", "Visne panem?"], "correctAnswer": "Visne mel?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "asztal", "target": "mensa" }, { "known": "szék", "target": "sella" }, { "known": "tányér", "target": "patina" }, { "known": "csésze", "target": "poculum" }, { "known": "kanál", "target": "cochlear" }] } },
  { "type": "multipleChoice", "data": { "question": "A nap felkel.", "options": ["Sol oritur.", "Luna lucet.", "Nox venit."], "correctAnswer": "Sol oritur." } },
  { "type": "matching", "data": { "pairs": [{ "known": "reggel", "target": "mane" }, { "known": "korán", "target": "mature" }, { "known": "ház", "target": "domus" }, { "known": "konyha", "target": "culina" }, { "known": "étkezés", "target": "cibus" }] } },
  { "type": "multipleChoice", "data": { "question": "Az asztalnál ülünk.", "options": ["Ad mensam sedemus.", "In horto ambulamus.", "In via currimus."], "correctAnswer": "Ad mensam sedemus." } },
  { "type": "multipleChoice", "data": { "question": "Köszönöm a reggelit.", "options": ["Gratias pro ientaculo.", "Gratias pro aqua.", "Gratias pro pane."], "correctAnswer": "Gratias pro ientaculo." } }
];

const lecke_unnep: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "Az ünnep szép.", "options": ["Festum pulchrum est.", "Bellum malum est.", "Nox obscura est."], "correctAnswer": "Festum pulchrum est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "ünnep", "target": "festum" }, { "known": "ajándék", "target": "donum" }, { "known": "boldog", "target": "laetus" }, { "known": "ma", "target": "hodie" }, { "known": "család", "target": "familia" }] } },
  { "type": "multipleChoice", "data": { "question": "Boldog vagyok.", "options": ["Laetus sum.", "Tristis sum.", "Fessus sum."], "correctAnswer": "Laetus sum." } },
  { "type": "matching", "data": { "pairs": [{ "known": "ünnepel", "target": "celebrat" }, { "known": "énekel", "target": "cantat" }, { "known": "nevet", "target": "ridet" }, { "known": "eszik", "target": "edit" }, { "known": "iszik", "target": "bibit" }] } },
  { "type": "multipleChoice", "data": { "question": "Sok ajándék van.", "options": ["Multa dona sunt.", "Pauci amici sunt.", "Nulla rosa est."], "correctAnswer": "Multa dona sunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "barát", "target": "amicus" }, { "known": "lakoma", "target": "convivium" }, { "known": "bor", "target": "vinum" }, { "known": "rózsa", "target": "rosa" }, { "known": "asztal", "target": "mensa" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a bor?", "options": ["Ubi est vinum?", "Quid est donum?", "Quis est amicus?"], "correctAnswer": "Ubi est vinum?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "szent", "target": "sanctus" }, { "known": "nagy", "target": "magnus" }, { "known": "új", "target": "novus" }, { "known": "első", "target": "primus" }, { "known": "minden", "target": "omnis" }] } },
  { "type": "multipleChoice", "data": { "question": "A család énekel.", "options": ["Familia cantat.", "Milites pugnant.", "Puer dormit."], "correctAnswer": "Familia cantat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "éjszaka", "target": "nox" }, { "known": "fény", "target": "lux" }, { "known": "csillag", "target": "stella" }, { "known": "ég", "target": "caelum" }, { "known": "föld", "target": "terra" }] } },
  { "type": "multipleChoice", "data": { "question": "Ma ünnepelünk.", "options": ["Hodie celebramus.", "Cras laboramus.", "Heri dormivimus."], "correctAnswer": "Hodie celebramus." } },
  { "type": "multipleChoice", "data": { "question": "Serertem az ünnepeket.", "options": ["Amo festa.", "Odi bella.", "Timeo silvas."], "correctAnswer": "Amo festa." } }
];

const lecke_csaszar: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A császár uralkodik.", "options": ["Imperator regnat.", "Milites pugnant.", "Nauta navigat."], "correctAnswer": "Imperator regnat." } },
  { "type": "matching", "data": { "pairs": [{ "known": "császár", "target": "imperator" }, { "known": "trón", "target": "thronus" }, { "known": "korona", "target": "corona" }, { "known": "palota", "target": "palatium" }, { "known": "bíbor", "target": "purpura" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a császár?", "options": ["Ubi est imperator?", "Quis est caesar?", "Quid est hoc?"], "correctAnswer": "Ubi est imperator?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "uralkodik", "target": "regnat" }, { "known": "parancsol", "target": "iubet" }, { "known": "lát", "target": "videt" }, { "known": "hall", "target": "audit" }, { "known": "ül", "target": "sedet" }] } },
  { "type": "multipleChoice", "data": { "question": "A császár a palotában van.", "options": ["Imperator in palatio est.", "Sacerdos in templo est.", "Miles in castris est."], "correctAnswer": "Imperator in palatio est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "szenátus", "target": "senatus" }, { "known": "polgár", "target": "civis" }, { "known": "vezér", "target": "dux" }, { "known": "katona", "target": "miles" }, { "known": "nép", "target": "populus" }] } },
  { "type": "multipleChoice", "data": { "question": "Látod a koronát?", "options": ["Videsne coronam?", "Audisne vocem?", "Sentisne ventum?"], "correctAnswer": "Videsne coronam?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "arany", "target": "aureus" }, { "known": "bíbor", "target": "purpureus" }, { "known": "nagy", "target": "magnus" }, { "known": "hatalmas", "target": "potens" }, { "known": "szent", "target": "sacer" }] } },
  { "type": "multipleChoice", "data": { "question": "A császár parancsol.", "options": ["Imperator iubet.", "Discipulus discit.", "Agricola arat."], "correctAnswer": "Imperator iubet." } },
  { "type": "matching", "data": { "pairs": [{ "known": "Róma", "target": "Roma" }, { "known": "város", "target": "urbs" }, { "known": "birodalom", "target": "imperium" }, { "known": "törvény", "target": "lex" }, { "known": "béke", "target": "pax" }] } },
  { "type": "multipleChoice", "data": { "question": "Az uralkodó a trónon ül.", "options": ["Imperator in throno sedet.", "Puer in sella sedet.", "Nauta in nave est."], "correctAnswer": "Imperator in throno sedet." } },
  { "type": "multipleChoice", "data": { "question": "Üdvöz légy, Cézár!", "options": ["Ave Caesar!", "Salve magister!", "Vale amice!"], "correctAnswer": "Ave Caesar!" } }
];

const lecke_biro: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A bíró a bíróságon van.", "options": ["Iudex in curia est.", "Nauta in mari est.", "Agricola in agro est."], "correctAnswer": "Iudex in curia est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "bíró", "target": "iudex" }, { "known": "törvény", "target": "lex" }, { "known": "igazság", "target": "iustitia" }, { "known": "bíróság", "target": "curia" }, { "known": "valóság", "target": "veritas" }] } },
  { "type": "multipleChoice", "data": { "question": "A törvény szigorú.", "options": ["Lex dura est.", "Lex bona est.", "Lex nova est."], "correctAnswer": "Lex dura est." } },
  { "type": "matching", "data": { "pairs": [{ "known": "büntet", "target": "punit" }, { "known": "meghallgat", "target": "audit" }, { "known": "mond", "target": "dicit" }, { "known": "ítél", "target": "iudicat" }, { "known": "lát", "target": "videt" }] } },
  { "type": "multipleChoice", "data": { "question": "A tanú az igazat mondja.", "options": ["Testis veritatem dicit.", "Puer carmen cantat.", "Magister librum legit."], "correctAnswer": "Testis veritatem dicit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "igazságos", "target": "iustus" }, { "known": "igazságtalan", "target": "iniustus" }, { "known": "szigorú", "target": "severus" }, { "known": "jó", "target": "bonus" }, { "known": "rossz", "target": "malus" }] } },
  { "type": "multipleChoice", "data": { "question": "Hol van a törvény?", "options": ["Ubi est lex?", "Quid est iustitia?", "Quis est iudex?"], "correctAnswer": "Ubi est lex?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "bíró", "target": "iudex" }, { "known": "tanú", "target": "testis" }, { "known": "vádlott", "target": "reus" }, { "known": "polgár", "target": "civis" }, { "known": "barát", "target": "amicus" }] } },
  { "type": "multipleChoice", "data": { "question": "A bíró meghallgatja a tanút.", "options": ["Iudex testem audit.", "Canis lupum videt.", "Rex militem iubet."], "correctAnswer": "Iudex testem audit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "ítélet", "target": "sententia" }, { "known": "büntetés", "target": "poena" }, { "known": "ülés", "target": "sedes" }, { "known": "könyv", "target": "liber" }, { "known": "kapu", "target": "ianua" }] } },
  { "type": "multipleChoice", "data": { "question": "Az igazság szép.", "options": ["Iustitia pulchra est.", "Bellum malum est.", "Via longa est."], "correctAnswer": "Iustitia pulchra est." } },
  { "type": "multipleChoice", "data": { "question": "A törvény bünteti a rosszakat.", "options": ["Lex malos punit.", "Agricola agros arat.", "Pueri in horto ludunt."], "correctAnswer": "Lex malos punit." } }
];

const lecke_verseny: LessonTask[] = [
  { "type": "multipleChoice", "data": { "question": "A verseny elkezdődik.", "options": ["Certamen incipit.", "Bellum venit.", "Puer dormit."], "correctAnswer": "Certamen incipit." } },
  { "type": "matching", "data": { "pairs": [{ "known": "verseny", "target": "certamen" }, { "known": "futó", "target": "cursor" }, { "known": "ló", "target": "equus" }, { "known": "stadion", "target": "stadium" }, { "known": "díj", "target": "praemium" }] } },
  { "type": "multipleChoice", "data": { "question": "Ki a győztes?", "options": ["Quis est victor?", "Ubi est nauta?", "Quid est hoc?"], "correctAnswer": "Quis est victor?" } },
  { "type": "matching", "data": { "pairs": [{ "known": "gyors", "target": "celer" }, { "known": "lassú", "target": "lentus" }, { "known": "első", "target": "primus" }, { "known": "utolsó", "target": "ultimus" }, { "known": "bátor", "target": "fortis" }] } },
  { "type": "multipleChoice", "data": { "question": "A lovak gyorsan futnak.", "options": ["Equi celeriter currunt.", "Aves alte volat.", "Pisces natant."], "correctAnswer": "Equi celeriter currunt." } },
  { "type": "matching", "data": { "pairs": [{ "known": "fut", "target": "currit" }, { "known": "győz", "target": "vincit" }, { "known": "harcol", "target": "pugnat" }, { "known": "néz", "target": "spectat" }, { "known": "tapsol", "target": "plaudit" }] } },
  { "type": "multipleChoice", "data": { "question": "Látom a stadiont.", "options": ["Video stadium.", "Audio vocem.", "Habeo librum."], "correctAnswer": "Video stadium." } },
  { "type": "matching", "data": { "pairs": [{ "known": "arany", "target": "aurum" }, { "known": "argentum", "target": "argentum" }, { "known": "korona", "target": "corona" }, { "known": "pálmaág", "target": "palma" }, { "known": "olajág", "target": "oliva" }] } },
  { "type": "multipleChoice", "data": { "question": "Megkapod a jutalmat.", "options": ["Accipis praemium.", "Vendes cibum.", "Emi aquam."], "correctAnswer": "Accipis praemium." } },
  { "type": "matching", "data": { "pairs": [{ "known": "nép", "target": "populus" }, { "known": "tömeg", "target": "turba" }, { "known": "zaj", "target": "clamor" }, { "known": "jel", "target": "signum" }, { "known": "kapu", "target": "porta" }] } },
  { "type": "multipleChoice", "data": { "question": "A verseny nehéz.", "options": ["Certamen difficile est.", "Via longa est.", "Panis bonus est."], "correctAnswer": "Certamen difficile est." } },
  { "type": "multipleChoice", "data": { "question": "Szeretem a versenyeket.", "options": ["Amo certamina.", "Odi bella.", "Timeo lupos."], "correctAnswer": "Amo certamina." } }
];

export const PRESET_LESSONS: PresetLesson[] = [
  { id: 'holtalalom', title: 'Hol találom? - alapok', topic: 'Útbaigazítás a városban', level: 'A1', tasks: lecke_hol_talalom },
  { id: 'legyunkbaratok', title: 'Legyünk barátok! - alapok', topic: 'Barátkozás és udvarlás', level: 'A1', tasks: lecke_legyunk_baratok },
  { id: 'meseljmagadrol', title: 'Mesélj magadról! - alapok', topic: 'Bemutatkozás', level: 'A1', tasks: lecke_meselj_magadrol },
  { id: 'segitskerlek', title: 'Segíts kérlek! - hétköznapi kérdések', topic: 'Hétköznapi kommunikáció', level: 'A1', tasks: lecke_segits_kerlek },
  { id: 'foldmuvesnapja', title: 'A földműves egy napja', topic: 'Mezőgazdaság és természet', level: 'A1', tasks: lecke_foldmuves_napja },
  { id: 'katonanapja', title: 'A katona egy napja', topic: 'Hadsereg és fegyelem', level: 'A1', tasks: lecke_katona_napja },
  { id: 'szenatornapja', title: 'A szenátor egy napja', topic: 'Politika és közélet', level: 'A1', tasks: lecke_szenator_napja },
  { id: 'felesegnapja', title: 'A feleség egy napja', topic: 'Család és otthon', level: 'A1', tasks: lecke_feleseg_napja },
  { id: 'diaknapja', title: 'A diák egy napja', topic: 'Iskolai élet és tanulás', level: 'A1', tasks: lecke_diak_napja },
  { id: 'polgarnapja', title: 'A polgár egy napja', topic: 'Napi rutin és életmód', level: 'A1', tasks: lecke_polgar_napja },
  { id: 'erdoallatok', title: 'Állatok az erdőben', topic: 'Erdei élővilág', level: 'A1', tasks: lecke_erdo_allatok },
  { id: 'varosiallatok', title: 'Állatok a város utcáin', topic: 'Városi állatvilág és környezet', level: 'A1', tasks: lecke_varosiallatok },
  { id: 'hazallatok', title: 'Állatok a ház körül', topic: 'Háziállatok és viselkedésük', level: 'A1', tasks: lecke_hazallatok },
  { id: 'evidenciak', title: 'Evidenciák', topic: 'Alapvető igazságok', level: 'A1', tasks: lecke_evidenciak },
  { id: 'csillagasz', title: 'Csillagász', topic: 'Égitestek és megfigyelés', level: 'A1', tasks: lecke_csillagasz },
  { id: 'hajo', title: 'Hajó', topic: 'Tengeri utazás és hajózás', level: 'A1', tasks: lecke_hajo },
  { id: 'urszolga', title: 'Az úr dolgos szolgája', topic: 'Munkavégzés és hierarchia', level: 'A1', tasks: lecke_urszolga },
  { id: 'gyerekekutca', title: 'Gyerekek az utcán', topic: 'Játék és mozgás', level: 'A1', tasks: lecke_gyerekekutca },
  { id: 'babamama', title: 'Baba-mama', topic: 'Család és gondoskodás', level: 'A1', tasks: lecke_babamama },
  { id: 'szinek', title: 'Színek', topic: 'Színek és színes dolgok', level: 'A1', tasks: lecke_szinek },
  { id: 'templom', title: 'A Templom', topic: 'Vallás és Épületek', level: 'A1', tasks: lecke_templom },
  { id: 'utca', title: 'Az Utca', topic: 'Közlekedés és Irányok', level: 'A1', tasks: lecke_utca },
  { id: 'iskola', title: 'Az Iskola', topic: 'Tanulás és Tárgyak', level: 'A1', tasks: lecke_iskola },
  { id: 'baratsag', title: 'A Barátság', topic: 'Emberi kapcsolatok', level: 'A1', tasks: lecke_baratsag },
  { id: 'tenger', title: 'A Tenger', topic: 'Természet és Hajózás', level: 'A1', tasks: lecke_tenger },
  { id: 'haboru', title: 'A Háború', topic: 'Történelem és Konfliktus', level: 'A1', tasks: lecke_haboru },
  { id: 'varos', title: 'A Város', topic: 'Városi élet', level: 'A1', tasks: lecke_varos },
  { id: 'piac', title: 'A Piac', topic: 'Vásárlás és Kereskedelem', level: 'A1', tasks: lecke_piac },
  { id: 'szinhaz', title: 'A Színház', topic: 'Kultúra és Szórakozás', level: 'A1', tasks: lecke_szinhaz },
  { id: 'vadaszat', title: 'A Vadászat', topic: 'Természet és Állatok', level: 'A1', tasks: lecke_vadaszat },
  { id: 'arena', title: 'Az Aréna', topic: 'Gladiátorok és Küzdelem', level: 'A1', tasks: lecke_arena },
  { id: 'reggeli', title: 'A Reggeli', topic: 'Étkezés és Reggel', level: 'A1', tasks: lecke_reggeli },
  { id: 'unnep', title: 'Az Ünnep', topic: 'Kultúra és Család', level: 'A1', tasks: lecke_unnep },
  { id: 'csaszar', title: 'A Császár', topic: 'Római Történelem', level: 'A1', tasks: lecke_csaszar },
  { id: 'biro', title: 'A Bíró', topic: 'Jog és Törvény', level: 'A1', tasks: lecke_biro },
  { id: 'verseny', title: 'A Verseny', topic: 'Sport és Játékok', level: 'A1', tasks: lecke_verseny }
];