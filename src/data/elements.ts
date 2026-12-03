import { ChemicalElement, ElementCategory } from '../types';

export const ELEMENT_CATEGORIES: Record<
  ElementCategory,
  { label: string; colorClass: string; badgeBg: string; description: string }
> = {
  'metale-alcaline': {
    label: 'Metale alcaline',
    colorClass: 'bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300',
    badgeBg: 'bg-rose-500',
    description: 'Elemente din grupa IA (cu excepția H), foarte reactive, cu un electron de valență ns¹.',
  },
  'metale-alcalino-pamantoase': {
    label: 'Metale alcalino-pământoase',
    colorClass: 'bg-amber-500/15 border-amber-500/40 text-amber-800 dark:text-amber-300',
    badgeBg: 'bg-amber-500',
    description: 'Elemente din grupa IIA cu configurația externă ns² și stare de oxidare +2.',
  },
  'metale-tranzitie': {
    label: 'Metale de tranziție',
    colorClass: 'bg-sky-500/15 border-sky-500/40 text-sky-800 dark:text-sky-300',
    badgeBg: 'bg-sky-500',
    description: 'Elemente ale blocului d cu stări de oxidare variabile și compuși colorați.',
  },
  'metale-post-tranzitie': {
    label: 'Metale post-tranziție',
    colorClass: 'bg-teal-500/15 border-teal-500/40 text-teal-800 dark:text-teal-300',
    badgeBg: 'bg-teal-500',
    description: 'Metale ale blocului p cu proprietăți metalice mai slabe decât metalele alcaline.',
  },
  metaloizi: {
    label: 'Metaloizi (Semimetale)',
    colorClass: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-300',
    badgeBg: 'bg-emerald-500',
    description: 'Elemente cu proprietăți intermediare între metale și nemetale, adesea semiconductori.',
  },
  'nemetale-reactive': {
    label: 'Nemetale reactive',
    colorClass: 'bg-cyan-500/15 border-cyan-500/40 text-cyan-800 dark:text-cyan-300',
    badgeBg: 'bg-cyan-500',
    description: 'Elemente cu electronegativitate ridicată, esențiale în chimia vieții și a compușilor organici.',
  },
  halogeni: {
    label: 'Halogeni',
    colorClass: 'bg-indigo-500/15 border-indigo-500/40 text-indigo-800 dark:text-indigo-300',
    badgeBg: 'bg-indigo-500',
    description: 'Elemente din grupa VIIA (17) cu 7 electroni pe stratul de valență, formând săruri cu metalele.',
  },
  'gaze-nobile': {
    label: 'Gaze nobile',
    colorClass: 'bg-violet-500/15 border-violet-500/40 text-violet-800 dark:text-violet-300',
    badgeBg: 'bg-violet-500',
    description: 'Elemente din grupa VIIIA (18) cu octet complet (dublet la He) și stabilitate chimică foarte mare.',
  },
  lantanide: {
    label: 'Lantanide',
    colorClass: 'bg-fuchsia-500/15 border-fuchsia-500/40 text-fuchsia-800 dark:text-fuchsia-300',
    badgeBg: 'bg-fuchsia-500',
    description: 'Elemente ale blocului 4f (Z = 57–71), cunoscute și ca pământuri rare.',
  },
  actinide: {
    label: 'Actinide',
    colorClass: 'bg-orange-500/15 border-orange-500/40 text-orange-800 dark:text-orange-300',
    badgeBg: 'bg-orange-500',
    description: 'Elemente ale blocului 5f (Z = 89–103), toate cu izotopi radioactivi.',
  },
};

type RawEl = [
  number,
  string,
  string,
  string,
  number,
  number,
  number,
  number,
  ElementCategory,
  string,
  number | null,
  string,
  'Solid' | 'Lichid' | 'Gaz',
  string
];

const RAW_ELEMENTS: RawEl[] = [
  [1, 'H', 'Hidrogen', '1.008', 1, 1, 1, 1, 'nemetale-reactive', '1s¹', 2.20, '-1, +1', 'Gaz', 'Element fundamental în acizi, baze, apă și hidrocarburi.'],
  [2, 'He', 'Heliu', '4.0026', 1, 18, 1, 18, 'gaze-nobile', '1s²', null, '0', 'Gaz', 'Gaz nobil cu configurație stabilă de dublet; inert chimic.'],
  [3, 'Li', 'Litiu', '6.94', 2, 1, 2, 1, 'metale-alcaline', '[He] 2s¹', 0.98, '+1', 'Solid', 'Cel mai ușor metal; reacționează energic cu apa formând LiOH.'],
  [4, 'Be', 'Beriliu', '9.0122', 2, 2, 2, 2, 'metale-alcalino-pamantoase', '[He] 2s²', 1.57, '+2', 'Solid', 'Metal ușor din grupa IIA; formează compuși cu caracter amfoter.'],
  [5, 'B', 'Bor', '10.81', 2, 13, 2, 13, 'metaloizi', '[He] 2s² 2p¹', 2.04, '+3', 'Solid', 'Metaloid prezent în acidul boric și borax.'],
  [6, 'C', 'Carbon', '12.011', 2, 14, 2, 14, 'nemetale-reactive', '[He] 2s² 2p²', 2.55, '-4, +2, +4', 'Solid', 'Elementul central al chimiei organice (tetravalent); formează alotropii diamant și grafit.'],
  [7, 'N', 'Azot', '14.007', 2, 15, 2, 15, 'nemetale-reactive', '[He] 2s² 2p³', 3.04, '-3, +1..+5', 'Gaz', 'Component major al aerului (78%); formează NH₃, HNO₃, amine și proteine.'],
  [8, 'O', 'Oxigen', '15.999', 2, 16, 2, 16, 'nemetale-reactive', '[He] 2s² 2p⁴', 3.44, '-2, -1', 'Gaz', 'Agent oxidant esențial; prezent în oxizi, alcooli, acizi și glucide.'],
  [9, 'F', 'Fluor', '18.998', 2, 17, 2, 17, 'halogeni', '[He] 2s² 2p⁵', 3.98, '-1', 'Gaz', 'Cel mai electronegativ element chimic; cel mai puternic nemetal oxidant.'],
  [10, 'Ne', 'Neon', '20.180', 2, 18, 2, 18, 'gaze-nobile', '[He] 2s² 2p⁶', null, '0', 'Gaz', 'Gaz nobil cu octet complet pe stratul de valență.'],
  [11, 'Na', 'Sodiu', '22.990', 3, 1, 3, 1, 'metale-alcaline', '[Ne] 3s¹', 0.93, '+1', 'Solid', 'Metal alcalin foarte reactiv; NaCl și NaOH sunt compuși cheie la BAC.'],
  [12, 'Mg', 'Magneziu', '24.305', 3, 2, 3, 2, 'metale-alcalino-pamantoase', '[Ne] 3s²', 1.31, '+2', 'Solid', 'Metal esențial în clorofilă; arde cu flacără albă strălucitoare formând MgO.'],
  [13, 'Al', 'Aluminiu', '26.982', 3, 13, 3, 13, 'metale-post-tranzitie', '[Ne] 3s² 3p¹', 1.61, '+3', 'Solid', 'Metal amfoter important; Al₂O₃ și Al(OH)₃ reacționează atât cu acizii, cât și cu bazele.'],
  [14, 'Si', 'Siliciu', '28.085', 3, 14, 3, 14, 'metaloizi', '[Ne] 3s² 3p²', 1.90, '-4, +4', 'Solid', 'Semiconductor fundamental; formează dioxidul de siliciu (cuarț) și silicați.'],
  [15, 'P', 'Fosfor', '30.974', 3, 15, 3, 15, 'nemetale-reactive', '[Ne] 3s² 3p³', 2.19, '-3, +3, +5', 'Solid', 'Formează H₃PO₄ și îngrășăminte fosfatice; esențial în ADN și ATP.'],
  [16, 'S', 'Sulf', '32.06', 3, 16, 3, 16, 'nemetale-reactive', '[Ne] 3s² 3p⁴', 2.58, '-2, +4, +6', 'Solid', 'Nemetal folosit la vulcanizarea cauciucului și obținerea H₂SO₄.'],
  [17, 'Cl', 'Clor', '35.45', 3, 17, 3, 17, 'halogeni', '[Ne] 3s² 3p⁵', 3.16, '-1, +1..+7', 'Gaz', 'Halogen frecvent în reacțiile de substituție la alcani, adiție la alchene și în HCl.'],
  [18, 'Ar', 'Argon', '39.948', 3, 18, 3, 18, 'gaze-nobile', '[Ne] 3s² 3p⁶', null, '0', 'Gaz', 'Al treilea component al aerului atmosferic (~0,93%).'],
  [19, 'K', 'Potasiu', '39.098', 4, 1, 4, 1, 'metale-alcaline', '[Ar] 4s¹', 0.82, '+1', 'Solid', 'Metal alcalin foarte activ; sărurile sale (KNO₃, KCl) sunt îngrășăminte chimice.'],
  [20, 'Ca', 'Calciu', '40.078', 4, 2, 4, 2, 'metale-alcalino-pamantoase', '[Ar] 4s²', 1.00, '+2', 'Solid', 'Present în CaCO₃ (calcar), CaO (var nestins) și Ca(OH)₂ (var stins).'],
  [21, 'Sc', 'Scandiu', '44.956', 4, 3, 4, 3, 'metale-tranzitie', '[Ar] 3d¹ 4s²', 1.36, '+3', 'Solid', 'Primul metal tranzițional al blocului 3d.'],
  [22, 'Ti', 'Titan', '47.867', 4, 4, 4, 4, 'metale-tranzitie', '[Ar] 3d² 4s²', 1.54, '+2, +3, +4', 'Solid', 'Metal rezistent la coroziune, utilizat în aliaje aerospațiale.'],
  [23, 'V', 'Vanadiu', '50.942', 4, 5, 4, 5, 'metale-tranzitie', '[Ar] 3d³ 4s²', 1.63, '+2..+5', 'Solid', 'V₂O₅ este catalizator industrial la oxidarea SO₂ în procesul de obținere a H₂SO₄.'],
  [24, 'Cr', 'Crom', '51.996', 4, 6, 4, 6, 'metale-tranzitie', '[Ar] 3d⁵ 4s¹', 1.66, '+2, +3, +6', 'Solid', 'Excepție la configurația electronică; K₂Cr₂O₇ este oxidant utilizat în chimia organică.'],
  [25, 'Mn', 'Mangan', '54.938', 4, 7, 4, 7, 'metale-tranzitie', '[Ar] 3d⁵ 4s²', 1.55, '+2, +4, +7', 'Solid', 'KMnO₄ este un reactant cheie pentru oxidarea alchenelor și în reacțiile redox.'],
  [26, 'Fe', 'Fier', '55.845', 4, 8, 4, 8, 'metale-tranzitie', '[Ar] 3d⁶ 4s²', 1.83, '+2, +3', 'Solid', 'Metal fundamental în metalurgie (fontă, oțel) și în hemoglobină.'],
  [27, 'Co', 'Cobalt', '58.933', 4, 9, 4, 9, 'metale-tranzitie', '[Ar] 3d⁷ 4s²', 1.88, '+2, +3', 'Solid', 'Metal tranzițional prezent în vitamina B₁₂ și aliaje magnetice.'],
  [28, 'Ni', 'Nichel', '58.693', 4, 10, 4, 10, 'metale-tranzitie', '[Ar] 3d⁸ 4s²', 1.91, '+2, +3', 'Solid', 'Catalizator clasic pentru hidrogenarea alchenelor, alchinelor și grăsimilor.'],
  [29, 'Cu', 'Cupru', '63.546', 4, 11, 4, 11, 'metale-tranzitie', '[Ar] 3d¹⁰ 4s¹', 1.90, '+1, +2', 'Solid', 'Situat după hidrogen în seria activității; Cu(OH)₂ este utilizat la identificarea glucozei și aldehidelor.'],
  [30, 'Zn', 'Zinc', '65.38', 4, 12, 4, 12, 'metale-tranzitie', '[Ar] 3d¹⁰ 4s²', 1.65, '+2', 'Solid', 'Metal cu caracter amfoter; utilizat în laborator pentru obținerea hidrogenului cu HCl.'],
  [31, 'Ga', 'Galiu', '69.723', 4, 13, 4, 13, 'metale-post-tranzitie', '[Ar] 3d¹⁰ 4s² 4p¹', 1.81, '+3', 'Solid', 'Element prezis de Mendeleev (eka-aluminiu), cu punct de topire scăzut (29,8°C).'],
  [32, 'Ge', 'Germaniu', '72.630', 4, 14, 4, 14, 'metaloizi', '[Ar] 3d¹⁰ 4s² 4p²', 2.01, '+2, +4', 'Solid', 'Metaloid semiconductor prezis de Mendeleev (eka-siliciu).'],
  [33, 'As', 'Arsen', '74.922', 4, 15, 4, 15, 'metaloizi', '[Ar] 3d¹⁰ 4s² 4p³', 2.18, '-3, +3, +5', 'Solid', 'Metaloid din grupa VA (15) folosit în doparea semiconductorilor.'],
  [34, 'Se', 'Seleniu', '78.971', 4, 16, 4, 16, 'nemetale-reactive', '[Ar] 3d¹⁰ 4s² 4p⁴', 2.55, '-2, +4, +6', 'Solid', 'Nemetal fotoconductor din grupa calcogenilor.'],
  [35, 'Br', 'Brom', '79.904', 4, 17, 4, 17, 'halogeni', '[Ar] 3d¹⁰ 4s² 4p⁵', 2.96, '-1, +1, +5', 'Lichid', 'Singurul nemetal lichid la temperatura camerei; apa de brom este test pentru legături duble/triple.'],
  [36, 'Kr', 'Kripton', '83.798', 4, 18, 4, 18, 'gaze-nobile', '[Ar] 3d¹⁰ 4s² 4p⁶', 3.00, '0, +2', 'Gaz', 'Gaz nobil utilizat în lămpi speciale și lasere.'],
  [37, 'Rb', 'Rubidiu', '85.468', 5, 1, 5, 1, 'metale-alcaline', '[Kr] 5s¹', 0.82, '+1', 'Solid', 'Metal alcalin foarte reactiv din perioada 5.'],
  [38, 'Sr', 'Stronțiu', '87.62', 5, 2, 5, 2, 'metale-alcalino-pamantoase', '[Kr] 5s²', 0.95, '+2', 'Solid', 'Colorează flacăra în roșu-carmin; utilizat în pirotehnie.'],
  [39, 'Y', 'Ytriu', '88.906', 5, 3, 5, 3, 'metale-tranzitie', '[Kr] 4d¹ 5s²', 1.22, '+3', 'Solid', 'Metal folosit în supraconductori și fosfori LED.'],
  [40, 'Zr', 'Zirconiu', '91.224', 5, 4, 5, 4, 'metale-tranzitie', '[Kr] 4d² 5s²', 1.33, '+4', 'Solid', 'Metal rezistent la temperaturi înalte și coroziune.'],
  [41, 'Nb', 'Niobiu', '92.906', 5, 5, 5, 5, 'metale-tranzitie', '[Kr] 4d⁴ 5s¹', 1.60, '+5', 'Solid', 'Utilizat în aliaje de oțel și magneți supraconductori.'],
  [42, 'Mo', 'Molibden', '95.95', 5, 6, 5, 6, 'metale-tranzitie', '[Kr] 4d⁵ 5s¹', 2.16, '+4, +6', 'Solid', 'Microelement esențial în enzime și oțeluri speciale.'],
  [43, 'Tc', 'Technețiu', '(98)', 5, 7, 5, 7, 'metale-tranzitie', '[Kr] 4d⁵ 5s²', 1.90, '+4, +7', 'Solid', 'Primul element radioactiv produs artificial; izotopul ⁹⁹ᵐTc este folosit în medicină.'],
  [44, 'Ru', 'Ruteniu', '101.07', 5, 8, 5, 8, 'metale-tranzitie', '[Kr] 4d⁷ 5s¹', 2.20, '+3, +4, +8', 'Solid', 'Metal platinic utilizat în cataliză și contacte electrice.'],
  [45, 'Rh', 'Rodiu', '102.91', 5, 9, 5, 9, 'metale-tranzitie', '[Kr] 4d⁸ 5s¹', 2.28, '+3', 'Solid', 'Catalizator eficient în convertoarele catalitice auto.'],
  [46, 'Pd', 'Paladiu', '106.42', 5, 10, 5, 10, 'metale-tranzitie', '[Kr] 4d¹⁰', 2.20, '+2, +4', 'Solid', 'Catalizator important în reacțiile de hidrogenare organică.'],
  [47, 'Ag', 'Argint', '107.87', 5, 11, 5, 11, 'metale-tranzitie', '[Kr] 4d¹⁰ 5s¹', 1.93, '+1', 'Solid', 'Reactivul Tollens [Ag(NH₃)₂]OH identifică aldehidele și glucoza („oglinda de argint”).'],
  [48, 'Cd', 'Cadmiu', '112.41', 5, 12, 5, 12, 'metale-tranzitie', '[Kr] 4d¹⁰ 5s²', 1.69, '+2', 'Solid', 'Metal greu toxic, reglementat strict din punct de vedere ecologic.'],
  [49, 'In', 'Indiu', '114.82', 5, 13, 5, 13, 'metale-post-tranzitie', '[Kr] 4d¹⁰ 5s² 5p¹', 1.78, '+3', 'Solid', 'Utilizat în ecrane tactile transparente (ITO).'],
  [50, 'Sn', 'Staniu (Cositor)', '118.71', 5, 14, 5, 14, 'metale-post-tranzitie', '[Kr] 4d¹⁰ 5s² 5p²', 1.96, '+2, +4', 'Solid', 'Component al bronzului și aliajelor de lipit.'],
  [51, 'Sb', 'Stibiu (Antimoniu)', '121.76', 5, 15, 5, 15, 'metaloizi', '[Kr] 4d¹⁰ 5s² 5p³', 2.05, '-3, +3, +5', 'Solid', 'Metaloid folosit în aliaje și materiale ignifuge.'],
  [52, 'Te', 'Telur', '127.60', 5, 16, 5, 16, 'metaloizi', '[Kr] 4d¹⁰ 5s² 5p⁴', 2.10, '-2, +4, +6', 'Solid', 'Metaloid utilizat în celule solare și aliaje.'],
  [53, 'I', 'Iod', '126.90', 5, 17, 5, 17, 'halogeni', '[Kr] 4d¹⁰ 5s² 5p⁵', 2.66, '-1, +1, +5, +7', 'Solid', 'Sublimează la încălzire; soluția de iod colorează amidonul în albastru intens.'],
  [54, 'Xe', 'Xenon', '131.29', 5, 18, 5, 18, 'gaze-nobile', '[Kr] 4d¹⁰ 5s² 5p⁶', 2.60, '0, +2, +4, +6', 'Gaz', 'Gaz nobil capabil să formeze fluoruri în condiții speciale.'],
  [55, 'Cs', 'Cesiu', '132.91', 6, 1, 6, 1, 'metale-alcaline', '[Xe] 6s¹', 0.79, '+1', 'Solid', 'Metal alcalin cu reactivitate extremă și electronegativitate minimă.'],
  [56, 'Ba', 'Bariu', '137.33', 6, 2, 6, 2, 'metale-alcalino-pamantoase', '[Xe] 6s²', 0.89, '+2', 'Solid', 'Ionii Ba²⁺ formează precipitat alb insolubil BaSO₄ (test pentru anionul sulfat SO₄²⁻).'],
  [57, 'La', 'Lantan', '138.91', 6, 3, 9, 4, 'lantanide', '[Xe] 5d¹ 6s²', 1.10, '+3', 'Solid', 'Primul element din seria lantanidelor.'],
  [58, 'Ce', 'Ceriu', '140.12', 6, 3, 9, 5, 'lantanide', '[Xe] 4f¹ 5d¹ 6s²', 1.12, '+3, +4', 'Solid', 'Cel mai abundent element din grupa lantanidelor.'],
  [59, 'Pr', 'Praseodim', '140.91', 6, 3, 9, 6, 'lantanide', '[Xe] 4f³ 6s²', 1.13, '+3', 'Solid', 'Utilizat în sticle optice și magneți permanenți.'],
  [60, 'Nd', 'Neodim', '144.24', 6, 3, 9, 7, 'lantanide', '[Xe] 4f⁴ 6s²', 1.14, '+3', 'Solid', 'Component al celor mai puternici magneți permanenți (NdFeB).'],
  [61, 'Pm', 'Promețiu', '(145)', 6, 3, 9, 8, 'lantanide', '[Xe] 4f⁵ 6s²', 1.13, '+3', 'Solid', 'Singurul lantanid fără izotopi stabili.'],
  [62, 'Sm', 'Samariu', '150.36', 6, 3, 9, 9, 'lantanide', '[Xe] 4f⁶ 6s²', 1.17, '+2, +3', 'Solid', 'Folosit în magneți rezistenți la temperaturi înalte.'],
  [63, 'Eu', 'Europiu', '151.96', 6, 3, 9, 10, 'lantanide', '[Xe] 4f⁷ 6s²', 1.20, '+2, +3', 'Solid', 'Utilizat în elemente de securitate ale bancnotelor și fosfori.'],
  [64, 'Gd', 'Gadoliniu', '157.25', 6, 3, 9, 11, 'lantanide', '[Xe] 4f⁷ 5d¹ 6s²', 1.20, '+3', 'Solid', 'Compușii săi sunt folosiți ca agenți de contrast în RMN.'],
  [65, 'Tb', 'Terbiu', '158.93', 6, 3, 9, 12, 'lantanide', '[Xe] 4f⁹ 6s²', 1.20, '+3', 'Solid', 'Utilizat în fosfori verzi pentru ecrane și lămpi fluorescente.'],
  [66, 'Dy', 'Disprosiu', '162.50', 6, 3, 9, 13, 'lantanide', '[Xe] 4f¹⁰ 6s²', 1.22, '+3', 'Solid', 'Îmbunătățește stabilitatea termică a magneților de neodim.'],
  [67, 'Ho', 'Holmiu', '164.93', 6, 3, 9, 14, 'lantanide', '[Xe] 4f¹¹ 6s²', 1.23, '+3', 'Solid', 'Are unul dintre cele mai mari momente magnetice dintre elementele naturale.'],
  [68, 'Er', 'Erbiu', '167.26', 6, 3, 9, 15, 'lantanide', '[Xe] 4f¹² 6s²', 1.24, '+3', 'Solid', 'Utilizat în amplificatoare pentru fibre optice.'],
  [69, 'Tm', 'Tuliu', '168.93', 6, 3, 9, 16, 'lantanide', '[Xe] 4f¹³ 6s²', 1.25, '+3', 'Solid', 'Folosit în surse portabile de raze X.'],
  [70, 'Yb', 'Yterbiu', '173.05', 6, 3, 9, 17, 'lantanide', '[Xe] 4f¹⁴ 6s²', 1.10, '+2, +3', 'Solid', 'Utilizat în ceasuri atomice și lasere industriale.'],
  [71, 'Lu', 'Lutețiu', '174.97', 6, 3, 9, 18, 'lantanide', '[Xe] 4f¹⁴ 5d¹ 6s²', 1.27, '+3', 'Solid', 'Ultimul element al seriei lantanidelor.'],
  [72, 'Hf', 'Hafniu', '178.49', 6, 4, 6, 4, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d² 6s²', 1.30, '+4', 'Solid', 'Metal refractar utilizat în reactoare nucleare și microprocesoare.'],
  [73, 'Ta', 'Tantal', '180.95', 6, 5, 6, 5, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d³ 6s²', 1.50, '+5', 'Solid', 'Foarte rezistent la acizi, folosit în condensatoare electronice.'],
  [74, 'W', 'Wolfram (Tungsten)', '183.84', 6, 6, 6, 6, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d⁴ 6s²', 2.36, '+4, +6', 'Solid', 'Metalul cu cel mai ridicat punct de topire (3422°C).'],
  [75, 'Re', 'Reniu', '186.21', 6, 7, 6, 7, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d⁵ 6s²', 1.90, '+4, +7', 'Solid', 'Utilizat în superaliaje pentru turbine de avion.'],
  [76, 'Os', 'Osmiu', '190.23', 6, 8, 6, 8, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d⁶ 6s²', 2.20, '+4, +8', 'Solid', 'Cel mai dens element chimic natural (22,59 g/cm³).'],
  [77, 'Ir', 'Iridiu', '192.22', 6, 9, 6, 9, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d⁷ 6s²', 2.20, '+3, +4', 'Solid', 'Extrem de rezistent la coroziune chiar și la temperaturi înalte.'],
  [78, 'Pt', 'Platină', '195.08', 6, 10, 6, 10, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d⁹ 6s¹', 2.28, '+2, +4', 'Solid', 'Catalizator prețios în reacțiile de hidrogenare și sinteza HNO₃.'],
  [79, 'Au', 'Aur', '196.97', 6, 11, 6, 11, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', 2.54, '+1, +3', 'Solid', 'Metal nobil maleabil; se dizolvă doar în apă regală (HCl + HNO₃).'],
  [80, 'Hg', 'Mercur', '200.59', 6, 12, 6, 12, 'metale-tranzitie', '[Xe] 4f¹⁴ 5d¹⁰ 6s²', 2.00, '+1, +2', 'Lichid', 'Singurul metal lichid la 25°C; formează aliaje numite amalgame.'],
  [81, 'Tl', 'Taliu', '204.38', 6, 13, 6, 13, 'metale-post-tranzitie', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', 1.62, '+1, +3', 'Solid', 'Metal post-tranzițional moale, toxic.'],
  [82, 'Pb', 'Plumb', '207.2', 6, 14, 6, 14, 'metale-post-tranzitie', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', 2.33, '+2, +4', 'Solid', 'Metal greu utilizat în acumulatori auto și ecranare împotriva radiațiilor.'],
  [83, 'Bi', 'Bismut', '208.98', 6, 15, 6, 15, 'metale-post-tranzitie', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', 2.02, '+3, +5', 'Solid', 'Cel mai greu element practic stabil, cu cristale irizate caracteristice.'],
  [84, 'Po', 'Poloniu', '(209)', 6, 16, 6, 16, 'metaloizi', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', 2.00, '+2, +4', 'Solid', 'Element radioactiv descoperit de Marie și Pierre Curie în 1898.'],
  [85, 'At', 'Astatin', '(210)', 6, 17, 6, 17, 'halogeni', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', 2.20, '-1, +1', 'Solid', 'Cel mai rar element natural, halogen radioactiv.'],
  [86, 'Rn', 'Radon', '(222)', 6, 18, 6, 18, 'gaze-nobile', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', 2.20, '0, +2', 'Gaz', 'Gaz nobil radioactiv format prin dezintegrarea radiului.'],
  [87, 'Fr', 'Franciu', '(223)', 7, 1, 7, 1, 'metale-alcaline', '[Rn] 7s¹', 0.70, '+1', 'Solid', 'Metal alcalin radioactiv cu timp de înjumătățire foarte scurt.'],
  [88, 'Ra', 'Radiu', '(226)', 7, 2, 7, 2, 'metale-alcalino-pamantoase', '[Rn] 7s²', 0.90, '+2', 'Solid', 'Metal alcalino-pământos radioactiv descoperit de soții Curie.'],
  [89, 'Ac', 'Actiniu', '(227)', 7, 3, 10, 4, 'actinide', '[Rn] 6d¹ 7s²', 1.10, '+3', 'Solid', 'Elementul care dă numele seriei actinidelor.'],
  [90, 'Th', 'Toriu', '232.04', 7, 3, 10, 5, 'actinide', '[Rn] 6d² 7s²', 1.30, '+4', 'Solid', 'Actinid slab radioactiv utilizat în cercetări energetice nucleare.'],
  [91, 'Pa', 'Protactiniu', '231.04', 7, 3, 10, 6, 'actinide', '[Rn] 5f² 6d¹ 7s²', 1.50, '+5', 'Solid', 'Element radioactiv rar din seria dezintegrării uraniului.'],
  [92, 'U', 'Uraniu', '238.03', 7, 3, 10, 7, 'actinide', '[Rn] 5f³ 6d¹ 7s²', 1.38, '+4, +6', 'Solid', 'Combustibil nuclear principal (²³⁵U) în reactoarele de fisiune.'],
  [93, 'Np', 'Neptuniu', '(237)', 7, 3, 10, 8, 'actinide', '[Rn] 5f⁴ 6d¹ 7s²', 1.36, '+3..+7', 'Solid', 'Primul element transuranian obținut sintetic.'],
  [94, 'Pu', 'Plutoniu', '(244)', 7, 3, 10, 9, 'actinide', '[Rn] 5f⁶ 7s²', 1.28, '+3..+6', 'Solid', 'Actinid utilizat în generatoare termoelectrice pentru sonde spațiale.'],
  [95, 'Am', 'Americiu', '(243)', 7, 3, 10, 10, 'actinide', '[Rn] 5f⁷ 7s²', 1.30, '+3', 'Solid', 'Izotopul ²⁴¹Am este folosit în detectoarele de fum cu ionizare.'],
  [96, 'Cm', 'Curiu', '(247)', 7, 3, 10, 11, 'actinide', '[Rn] 5f⁷ 6d¹ 7s²', 1.30, '+3', 'Solid', 'Numit în onoarea lui Marie și Pierre Curie.'],
  [97, 'Bk', 'Berkeliu', '(247)', 7, 3, 10, 12, 'actinide', '[Rn] 5f⁹ 7s²', 1.30, '+3, +4', 'Solid', 'Element transuranian sintetizat la Berkeley.'],
  [98, 'Cf', 'Californiu', '(251)', 7, 3, 10, 13, 'actinide', '[Rn] 5f¹⁰ 7s²', 1.30, '+3', 'Solid', 'Emițător intens de neutroni utilizat în pornirea reactoarelor.'],
  [99, 'Es', 'Einsteiniu', '(252)', 7, 3, 10, 14, 'actinide', '[Rn] 5f¹¹ 7s²', 1.30, '+3', 'Solid', 'Numit în onoarea lui Albert Einstein.'],
  [100, 'Fm', 'Fermiu', '(257)', 7, 3, 10, 15, 'actinide', '[Rn] 5f¹² 7s²', 1.30, '+3', 'Solid', 'Numit în onoarea fizicianului Enrico Fermi.'],
  [101, 'Md', 'Mendeleviu', '(258)', 7, 3, 10, 16, 'actinide', '[Rn] 5f¹³ 7s²', 1.30, '+2, +3', 'Solid', 'Numit în onoarea lui Dmitri Mendeleev, autorul legii periodice.'],
  [102, 'No', 'Nobeliu', '(259)', 7, 3, 10, 17, 'actinide', '[Rn] 5f¹⁴ 7s²', 1.30, '+2, +3', 'Solid', 'Numit în onoarea lui Alfred Nobel.'],
  [103, 'Lr', 'Lawrenciu', '(266)', 7, 3, 10, 18, 'actinide', '[Rn] 5f¹⁴ 7s² 7p¹', 1.30, '+3', 'Solid', 'Ultimul element din seria actinidelor.'],
  [104, 'Rf', 'Rutherfordiu', '(267)', 7, 4, 7, 4, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d² 7s²', null, '+4', 'Solid', 'Element supergreu sintetizat în laborator; omagiu lui Ernest Rutherford.'],
  [105, 'Db', 'Dubniu', '(268)', 7, 5, 7, 5, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d³ 7s²', null, '+5', 'Solid', 'Element transactinidic sintetic.'],
  [106, 'Sg', 'Seaborgiu', '(269)', 7, 6, 7, 6, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d⁴ 7s²', null, '+6', 'Solid', 'Omagiu chimistului Glenn Seaborg.'],
  [107, 'Bh', 'Bohriu', '(270)', 7, 7, 7, 7, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d⁵ 7s²', null, '+7', 'Solid', 'Numit după Niels Bohr, autorul modelului atomic planetar cuantic.'],
  [108, 'Hs', 'Hassiu', '(277)', 7, 8, 7, 8, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d⁶ 7s²', null, '+8', 'Solid', 'Element supergreu din grupa 8.'],
  [109, 'Mt', 'Meitneriu', '(278)', 7, 9, 7, 9, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d⁷ 7s²', null, '+3', 'Solid', 'Numit în onoarea fizicienei Lise Meitner.'],
  [110, 'Ds', 'Darmstadtiu', '(281)', 7, 10, 7, 10, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d⁸ 7s²', null, '+2', 'Solid', 'Element supergreu sintetizat la Darmstadt.'],
  [111, 'Rg', 'Roentgeniu', '(282)', 7, 11, 7, 11, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d⁹ 7s²', null, '+3', 'Solid', 'Numit după Wilhelm Röntgen, descoperitorul razelor X.'],
  [112, 'Cn', 'Coperniciu', '(285)', 7, 12, 7, 12, 'metale-tranzitie', '[Rn] 5f¹⁴ 6d¹⁰ 7s²', null, '+2', 'Solid', 'Numit în onoarea lui Nicolaus Copernicus.'],
  [113, 'Nh', 'Nihoniu', '(286)', 7, 13, 7, 13, 'metale-post-tranzitie', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', null, '+1', 'Solid', 'Primul element descoperit în Asia (Japonia).'],
  [114, 'Fl', 'Fleroviu', '(289)', 7, 14, 7, 14, 'metale-post-tranzitie', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', null, '+2', 'Solid', 'Element supergreu din grupa carbonului.'],
  [115, 'Mc', 'Moscoviu', '(290)', 7, 15, 7, 15, 'metale-post-tranzitie', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', null, '+1, +3', 'Solid', 'Element supergreu din grupa 15.'],
  [116, 'Lv', 'Livermoriu', '(293)', 7, 16, 7, 16, 'metale-post-tranzitie', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', null, '+2', 'Solid', 'Element sintetic din grupa calcogenilor.'],
  [117, 'Ts', 'Tennessin', '(294)', 7, 17, 7, 17, 'halogeni', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', null, '-1, +1', 'Solid', 'Element supergreu din grupa halogenilor.'],
  [118, 'Og', 'Oganesson', '(294)', 7, 18, 7, 18, 'gaze-nobile', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', null, '0, +2', 'Gaz', 'Cel mai greu element confirmat din Sistemul Periodic (Z = 118).'],
];

const ELEMENT_DETAILS: Record<
  number,
  { props: string; occ: string; uses: string; bio: string }
> = {
  1: { props: 'Gaz incolor, inodor, inflamabil; cea mai mică densitate.', occ: 'Cel mai abundent element în Univers; pe Pământ în apă și compuși organici.', uses: 'Sinteza amoniacului, hidrogenarea grăsimilor, pile de combustie.', bio: 'Component esențial al apei și al tuturor biomoleculelor (glucide, proteine, ADN).' },
  2: { props: 'Gaz monoatomic inert, incolor, foarte ușor, neinflamabil.', occ: 'În atmosferă (urme) și în zăcăminte de gaze naturale.', uses: 'Răcirea magneților supraconductori (RMN), baloane meteorologice, atmosferă inertă.', bio: 'Inert biologic; utilizat în amestecuri respiratorii pentru scufundători de mare adâncime.' },
  6: { props: 'Nemetal tetravalent; prezintă alotropie (diamant dur, grafit conductor).', occ: 'În atmosferă (CO₂), carbonați (CaCO₃), cărbune, petrol și toate organismele vii.', uses: 'Materiale compozite, electrozi, oțeluri, combustibili și sinteze organice.', bio: 'Elementul structural fundamental al tuturor moleculelor organice ale vieții.' },
  7: { props: 'Gaz diatomic incolor (N≡N), puțin reactiv la temperatura camerei.', occ: '78% din volumul aerului atmosferic; în azotați naturali și sol.', uses: 'Sinteza NH₃ (procedeul Haber-Bosch), îngrășăminte azotate, atmosferă protectoare.', bio: 'Indispensabil în aminoacizi, proteine, clorofilă și acizi nucleici (ADN/ARN).' },
  8: { props: 'Gaz diatomic incolor, întreține arderea și respirația; formează ozon (O₃).', occ: '21% din aer, ~89% din masa apei și ~46% din scoarța terestră.', uses: 'Respiratoare medicale, metalurgie, sudură, tratarea apelor.', bio: 'Esențial pentru respirația celulară aerobă și sinteza ATP.' },
  11: { props: 'Metal alcalin moale, argintiu, foarte reactiv cu apa și oxigenul.', occ: 'Numai sub formă de compuși: sare gemă (NaCl), silvină, ape marine.', uses: 'Obținerea NaOH, Na₂CO₃, lămpi cu vapori de sodiu, industrie chimică.', bio: 'Ionul Na⁺ reglează echilibrul hidric, presiunea osmotică și impulsul nervos.' },
  12: { props: 'Metal ușor, argintiu, arde cu flacără albă strălucitoare.', occ: 'În dolomit, magnezit, apă de mare.', uses: 'Aliaje ușoare aerospațiale, medicină (antiacide, sulfat de magneziu).', bio: 'Atomul central al moleculei de clorofilă; cofactor pentru peste 300 de enzime.' },
  13: { props: 'Metal ușor, ductil, rezistent la coroziune datorită peliculei de Al₂O₃.', occ: 'Cel mai abundent metal din scoarța terestră (bauxită, aluminosilicați).', uses: 'Aviație, construcții, cabluri electrice, ambalaje reciclabile.', bio: 'Fără rol biologic esențial cunoscut; în exces poate fi neurotoxic.' },
  15: { props: 'Nemetal cu mai multe forme alotropice (fosfor alb toxic, fosfor roșu stabil).', occ: 'În fosforite și apatit Ca₃(PO₄)₂.', uses: 'Îngrășăminte fosfatice, acid fosforic, chibrituri (fosfor roșu).', bio: 'Component structural al oaselor, dinților, fosfolipidelor, ATP și ADN.' },
  16: { props: 'Solid galben, fragil, insolubil în apă, bun izolator electric.', occ: 'Sulf nativ vulcanic, sulfuri (pirită FeS₂) și sulfați (gips).', uses: 'Obținerea acidului sulfuric (H₂SO₄), vulcanizarea cauciucului, fungicide.', bio: 'Prezent în aminoacizii cisteină și metionină; stabilizează structura proteinelor.' },
  17: { props: 'Gaz galben-verzui cu miros înțepător, toxic, oxidant puternic.', occ: 'În stare combinată în cloruri (NaCl, KCl, MgCl₂).', uses: 'Dezinfecția apei potabile, sinteza PVC, HCl și agenți de înălbire.', bio: 'Ionul Cl⁻ menține echilibrul osmotic și formează acidul gastric (HCl).' },
  19: { props: 'Metal alcalin foarte moale și reactiv; colorează flacăra în violet.', occ: 'În silvină (KCl), feldspați și cenușa plantelor.', uses: 'Îngrășăminte potasice, KOH pentru săpunuri lichide, sticlă specială.', bio: 'Principalul cation intracelular; esențial pentru funcția cardiacă și musculară.' },
  20: { props: 'Metal alcalino-pământos argintiu, reacționează cu apa degajând H₂.', occ: 'În calcar, marmură, cretă (CaCO₃) și gips (CaSO₄·2H₂O).', uses: 'Materiale de construcții (var, ciment), metalurgie.', bio: 'Component mineral major al oaselor și dinților; necesar coagulării sângelui.' },
  26: { props: 'Metal feromagnetic, maleabil, ruginește în aer umed.', occ: 'În hematit (Fe₂O₃), magnetit (Fe₃O₄), pirită (FeS₂).', uses: 'Producerea fontei și a oțelului, construcții, catalizator Haber-Bosch.', bio: 'Component central al hemoglobinei și mioglobinei pentru transportul oxigenului.' },
  29: { props: 'Metal roșiatic cu conductivitate electrică și termică foarte ridicată.', occ: 'Cupru nativ, calcopirită (CuFeS₂), malachit.', uses: 'Conductori electrici, aliaje (alamă, bronz), sulfat de cupru în viticultură.', bio: 'Oligoelement necesar enzimelor respiratorii și sintezei colagenului.' },
  30: { props: 'Metal alb-albăstrui cu caracter amfoter; rezistă la coroziune prin pasivare.', occ: 'În blendă (ZnS) și calamină (ZnCO₃).', uses: 'Galvanizarea oțelului, pile electrice, aliaje (alamă), unguente cu ZnO.', bio: 'Cofactor enzimatic esențial pentru imunitate și sinteza proteinelor.' },
  53: { props: 'Solid cenușiu-violet cu luciu metalic; sublimează ușor în vapori violeți.', occ: 'În ioduri din alge marine și ape minerale.', uses: 'Antiseptic (tinctură de iod), reactiv pentru amidon, sarea iodată.', bio: 'Indispensabil pentru sinteza hormonilor glandei tiroide (tiroxina).' },
};

function buildGeneralProps(el: { category: ElementCategory; stateAt25C: string; electronegativity: number | null }): string {
  const enText = el.electronegativity ? `electronegativitate ${el.electronegativity.toFixed(2)}` : 'electronegativitate nedefinită (gaz inert/element sintetic)';
  const catText = ELEMENT_CATEGORIES[el.category].label.toLowerCase();
  return `Element din categoria ${catText}, stare de agregare ${el.stateAt25C.toLowerCase()} la 25 °C, ${enText}.`;
}

function buildOccurrence(category: ElementCategory): string {
  switch (category) {
    case 'gaze-nobile': return 'Prezent în urme în atmosfera terestră sau obținut prin dezintegrare radioactivă.';
    case 'metale-alcaline': return 'Răspândit în natură exclusiv sub formă de săruri (cloruri, silicați) datorită reactivității ridicate.';
    case 'metale-alcalino-pamantoase': return 'Se găsește în scoarța terestră sub formă de carbonați, sulfați și silicați.';
    case 'lantanide': return 'Răspândit în minerale de pământuri rare (monazit, bastnasit).';
    case 'actinide': return 'Elemente radioactive naturale în minereuri de uraniu/toriu sau obținute artificial în reactoare.';
    default: return 'Întâlnit în scoarța terestră în stare nativă sau combinată (oxizi, sulfuri, săruri minerale).';
  }
}

function buildUses(category: ElementCategory, nameRo: string): string {
  switch (category) {
    case 'gaze-nobile': return `${nameRo} este utilizat în atmosfere inerte de protecție, iluminat special și cercetare criogenică.`;
    case 'metale-tranzitie': return `${nameRo} are aplicații în aliaje metalice speciale, cataliză industrială și tehnologii avansate.`;
    case 'lantanide': return `${nameRo} este folosit în magneți permanenți, ecrane optice, lasere și catalizatori.`;
    case 'actinide': return `${nameRo} este studiat și utilizat în fizica nucleară, surse de energie și cercetare fundamentală.`;
    default: return `${nameRo} are aplicații specifice în sinteze chimice, materiale moderne și analize de laborator.`;
  }
}

export const ELEMENTS: ChemicalElement[] = RAW_ELEMENTS.map((item) => {
  const z = item[0];
  const custom = ELEMENT_DETAILS[z];
  const category = item[8];
  const stateAt25C = item[12];
  const electronegativity = item[10];

  return {
    atomicNumber: z,
    symbol: item[1],
    nameRo: item[2],
    atomicMass: item[3],
    period: item[4],
    group: item[5],
    gridRow: item[6],
    gridCol: item[7],
    category,
    electronConfig: item[9],
    electronegativity,
    oxidationStates: item[11],
    stateAt25C,
    bacNote: item[13],
    generalProperties: custom?.props ?? buildGeneralProps({ category, stateAt25C, electronegativity }),
    naturalOccurrence: custom?.occ ?? buildOccurrence(category),
    uses: custom?.uses ?? buildUses(category, item[2]),
    biologicalImportance:
      custom?.bio ??
      (z > 83
        ? 'Nu are rol biologic; izotopii săi sunt radioactivi și necesită măsuri stricte de radioprotecție.'
        : 'Nu este un macroelement biologic esențial, fiind studiat în principal pentru proprietățile sale fizico-chimice și industriale.'),
  };
});

