/**
 * What a shop can ask for, using the app's own field codes (ProfileField in
 * the Flutter app). The app ignores any code not on its own list, so ID and
 * bank numbers cannot be requested even by a hand-made code.
 */
export interface AskField {
  code: string;
  label: string;
}

export interface AskGroup {
  title: string;
  fields: AskField[];
}

export const FIELD_GROUPS: AskGroup[] = [
  {
    title: "Contact",
    fields: [
      { code: "nm", label: "Full name" },
      { code: "ph", label: "Phone number" },
      { code: "em", label: "Email" },
    ],
  },
  {
    title: "Address",
    fields: [
      { code: "ad", label: "Full address" },
      { code: "a1", label: "Address line 1" },
      { code: "a2", label: "Address line 2" },
      { code: "ct", label: "City" },
      { code: "st", label: "State" },
      { code: "pc", label: "PIN code" },
    ],
  },
  {
    title: "Work and other",
    fields: [
      { code: "cmp", label: "Company name" },
      { code: "dsg", label: "Designation" },
      { code: "wem", label: "Work email" },
      { code: "dob", label: "Date of birth" },
    ],
  },
];

export const FULL_ADDRESS = "ad";
export const ADDRESS_PARTS = new Set(["a1", "a2", "ct", "st", "pc"]);
export const BUSINESS_MAX = 60;

const ORDER = FIELD_GROUPS.flatMap((g) => g.fields);
const LABELS = new Map(ORDER.map((f) => [f.code, f.label]));

/** Picked codes in form order: the app shows the barcodes in this order. */
export const orderedCodes = (picked: Set<string>) => ORDER.map((f) => f.code).filter((c) => picked.has(c));

export const labelOf = (code: string) => LABELS.get(code) ?? code;

/** The code's contents, read by BusinessRequest.tryParse in the app. */
export const requestPayload = (business: string, codes: string[]) =>
  JSON.stringify({ rfl: 1, rq: { b: business.trim(), f: codes } });
