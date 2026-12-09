/** Bangladeshi mobile numbers: 01[3-9] followed by 8 digits, optional +880/880 prefix, spaces or dashes allowed. */
const BD_MOBILE = /^(?:\+?880|0)1[3-9]\d{8}$/;

export function normalizeBdMobile(input: string): string {
  return input.replace(/[\s-]/g, "");
}

export function isBdMobile(input: string): boolean {
  return BD_MOBILE.test(normalizeBdMobile(input));
}
