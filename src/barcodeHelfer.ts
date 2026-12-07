import { BARCODE_CONFIG } from './tabs';

export function calculateEANCheckDigit(digits: string): number {
  const len = digits.length;
  let sum = 0;
  for (let i = 0; i < len; i++) {
    const d = parseInt(digits[i]);
    // GS1: von rechts gezählt erhält die letzte Datenziffer Gewicht 3, dann abwechselnd 1/3
    // (gilt für EAN-13, EAN-8 und ITF-14/GTIN-14 gleichermaßen)
    sum += d * (((len - i) % 2 === 1) ? 3 : 1);
  }
  const remainder = sum % 10;
  return remainder === 0 ? 0 : 10 - remainder;
}

export function calculateUPCCheckDigit(digits: string): number {
  let sum = 0;
  for (let i = 0; i < 11; i++) {
    const d = parseInt(digits[i]);
    sum += d * ((i % 2 === 0) ? 3 : 1);
  }
  const remainder = sum % 10;
  return remainder === 0 ? 0 : 10 - remainder;
}

export function getCheckDigitSteps(digits: string, _type: string): { multiplied: string[]; sum: number; nextMultiple: number; checkDigit: number } {
  const multiplied: string[] = [];
  let sum = 0;

  for (let i = 0; i < digits.length; i++) {
    const d = parseInt(digits[i]);
    // GS1-Gewichtung von rechts: letzte Datenziffer ×3, dann abwechselnd ×1/×3 (UPC-A ergibt so 3,1,3,…)
    const weight = ((digits.length - i) % 2 === 1) ? 3 : 1;
    const product = d * weight;
    multiplied.push(`${d} × ${weight} = ${product}`);
    sum += product;
  }

  const nextMultiple = Math.ceil(sum / 10) * 10;
  if (nextMultiple === sum) {
    return { multiplied, sum, nextMultiple: sum + 10, checkDigit: 0 };
  }
  return { multiplied, sum, nextMultiple, checkDigit: nextMultiple - sum };
}

export function validateBarcode(input: string, type: string): boolean {
  const config = BARCODE_CONFIG[type];
  if (!config || !config.checkDigit) return true;
  const expectedLength = config.length + 1;
  if (input.length !== expectedLength) return false;
  const digits = input.slice(0, -1);
  const givenCheck = parseInt(input[input.length - 1]);
  const calculated = type === 'upca' ? calculateUPCCheckDigit(digits) : calculateEANCheckDigit(digits);
  return givenCheck === calculated;
}
