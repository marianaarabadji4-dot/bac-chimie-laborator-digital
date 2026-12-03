const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
};

/**
 * Normalizează formulele chimice: convertește indicii Unicode (subscripts/superscripts)
 * în cifre ASCII, elimină spațiile redundante și unifică semnele de sarcină,
 * păstrând însă diferențele chimice semnificative (ex. CO vs. Co).
 */
export function normalizeChemicalFormula(raw: string): string {
  if (!raw) return '';
  let out = raw.trim();

  out = out.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch);
  out = out.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUPERSCRIPT_MAP[ch] ?? ch);
  out = out.replace(/·/g, '.').replace(/•/g, '.');
  out = out.replace(/\s+/g, '');

  return out;
}

/**
 * Normalizează un răspuns text scurt (non-formulă chimică) pentru comparație.
 */
export function normalizeShortText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

/**
 * Compară un răspuns numeric introducând suport pentru virgulă zecimală (ro)
 * și toleranță configurabilă.
 */
export function compareNumericalAnswer(
  input: string | number | undefined,
  expected: number,
  tolerance = 0.05
): boolean {
  if (input === undefined || input === null || input === '') return false;
  const cleaned = String(input).trim().replace(',', '.').replace(/\s+/g, '');
  const numeric = Number(cleaned);
  if (Number.isNaN(numeric) || !Number.isFinite(numeric)) return false;
  return Math.abs(numeric - expected) <= tolerance;
}

/**
 * Verifică dacă un răspuns de tip formulă chimică coincide cu varianta corectă
 * (sau una dintre variantele echivalente separate prin `|`).
 */
export function compareChemicalFormula(input: string, expected: string): boolean {
  const normalizedInput = normalizeChemicalFormula(input);
  if (!normalizedInput) return false;
  const accepted = expected.split('|').map((v) => normalizeChemicalFormula(v));
  return accepted.includes(normalizedInput);
}
