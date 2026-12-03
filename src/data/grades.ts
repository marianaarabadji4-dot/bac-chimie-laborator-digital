import { Grade } from '../types';

export interface GradeInfo {
  grade: Grade;
  label: string;
  route: string;
  domainTitle: string;
  subtitle: string;
  description: string;
  profileNote: string;
  image: string;
  migrationTargetLessons: number;
  migrationTargetAssessments: number;
}

export const MIGRATION_TARGETS = {
  totalLessonsTarget: 80,
  totalAssessmentsTarget: 98,
  originalSiteUrl: 'https://sites.google.com/view/ghidbacchimie/home',
};

export const GRADES_INFO: GradeInfo[] = [
  {
    grade: 10,
    label: 'Clasa a X-a',
    route: '/clasa-10',
    domainTitle: 'Chimia generală și anorganică',
    subtitle: 'Fundamente atomice, legături, stoechiometrie și compuși anorganici',
    description:
      'Consolidarea bazei științifice: structura atomului, legea periodică, tipurile de legături chimice, calculele stoechiometrice, soluțiile, echilibrul chimic, reacțiile redox și clasele principale de compuși anorganici.',
    profileNote:
      'Conform Curriculumului Național al Republicii Moldova (MEC), temele acoperă trunchiul comun și extinderile pentru profilul real (echilibre, calcule avansate și aplicații redox).',
    image: '/src/assets/images/grade10_inorganic_crystal_1796221928084.jpg',
    migrationTargetLessons: 28,
    migrationTargetAssessments: 34,
  },
  {
    grade: 11,
    label: 'Clasa a XI-a',
    route: '/clasa-11',
    domainTitle: 'Chimia organică',
    subtitle: 'Hidrocarburi și compuși organici cu funcțiuni simple',
    description:
      'Studiul structurii, nomenclaturii IUPAC, izomeriei și reactivității compușilor organici: alcani, alchene, alcadiene, alchine, arene, alcooli, fenoli, aldehide, cetone, acizi carboxilici și esteri.',
    profileNote:
      'Include diferențieri metodice între Profilul Real (mecanisme, izomerie optică/geometrică, calcule cu randament) și Profilul Umanist (noțiuni fundamentale și aplicații cotidiene).',
    image: '/src/assets/images/grade11_organic_benzene_1796221927647.jpg',
    migrationTargetLessons: 28,
    migrationTargetAssessments: 34,
  },
  {
    grade: 12,
    label: 'Clasa a XII-a',
    route: '/clasa-12',
    domainTitle: 'Compuși biologic activi, polimeri și sinteză BAC',
    subtitle: 'Biomolecule, compuși macromoleculari, chimia mediului și recapitulare',
    description:
      'Integrarea cunoștințelor pentru examenul de Bacalaureat: glucide, lipide, aminoacizi, proteine, compuși cu azot, polimeri, mase plastice, cauciucuri, fibre, chimie aplicată și recapitulare interdisciplinară.',
    profileNote:
      'Structurat în acord cu Programa de examen ANCE pentru Bacalaureat: integrarea chimiei anorganice, organice și analitice în itemi de nivel I, II și III.',
    image: '/src/assets/images/grade12_biomolecules_polymer_1796221929041.jpg',
    migrationTargetLessons: 24,
    migrationTargetAssessments: 30,
  },
];
