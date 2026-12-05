/**
 * What a shop can ask for, using the app's own field codes (ProfileField in
 * the Flutter app). The app ignores any code not on its own lists, so Aadhaar,
 * passport, driving licence and bank numbers cannot be requested even by a
 * hand-made code.
 */
export interface AskField {
  code: string;
  label: string;
}

export interface AskGroup {
  title: string;
  fields: AskField[];
}

export type Section = "personal" | "business";

export interface AskSection {
  key: Section;
  title: string;
  hint: string;
  groups: AskGroup[];
}

const ADDRESS_LINES: AskField[] = [
  { code: "a1", label: "Address line 1" },
  { code: "a2", label: "Address line 2" },
  { code: "ct", label: "City" },
  { code: "st", label: "State" },
  { code: "pc", label: "PIN code" },
];

export const SECTIONS: AskSection[] = [
  {
    key: "personal",
    title: "Personal details",
    hint: "The customer’s own details, from their Personal tab.",
    groups: [
      {
        title: "Contact",
        fields: [
          { code: "nm", label: "Full name" },
          { code: "ph", label: "Phone number" },
          { code: "wa", label: "WhatsApp number" },
          { code: "em", label: "Email" },
        ],
      },
      { title: "Address", fields: [{ code: "ad", label: "Full address" }, ...ADDRESS_LINES] },
      {
        title: "Other",
        fields: [
          { code: "dob", label: "Date of birth" },
          { code: "pan", label: "PAN" },
        ],
      },
    ],
  },
  {
    key: "business",
    title: "Business details",
    hint: "For customers billing to a business, like a GST invoice. They pick which of their businesses to share.",
    groups: [
      {
        title: "Business",
        fields: [
          { code: "bn", label: "Business name" },
          { code: "nm", label: "Owner / authorised person" },
          { code: "gst", label: "GSTIN" },
          { code: "pan", label: "PAN" },
        ],
      },
      {
        title: "Contact",
        fields: [
          { code: "ph", label: "Phone number" },
          { code: "em", label: "Email" },
        ],
      },
      { title: "Address", fields: ADDRESS_LINES },
    ],
  },
];

export const FULL_ADDRESS = "p:ad";
export const ADDRESS_PARTS = new Set(ADDRESS_LINES.map((f) => `p:${f.code}`));
export const BUSINESS_MAX = 60;

export const keyOf = (section: Section, code: string) => `${section === "personal" ? "p" : "b"}:${code}`;

const codeOf = (key: string) => key.slice(2);

const ORDER = SECTIONS.flatMap((s) => s.groups.flatMap((g) => g.fields.map((f) => ({ key: keyOf(s.key, f.code), ...f }))));
const LABELS = new Map(ORDER.map((f) => [f.key, f.label]));

export const labelOf = (key: string) => LABELS.get(key) ?? key;

/** Picked keys of one section in form order: the app shows the barcodes in this order. */
export const orderedKeys = (section: Section, picked: ReadonlySet<string>) =>
  ORDER.map((f) => f.key).filter((k) => k.startsWith(`${keyOf(section, "")}`) && picked.has(k));

/** The code's contents, read by BusinessRequest.tryParse in the app. */
export const requestPayload = (business: string, picked: ReadonlySet<string>, optional: ReadonlySet<string>) => {
  const list = (section: Section) => orderedKeys(section, picked);
  const codes = (keys: string[]) => keys.map(codeOf);
  const optionalOf = (keys: string[]) => codes(keys.filter((k) => optional.has(k)));
  const personal = list("personal");
  const company = list("business");
  const rq: Record<string, unknown> = { b: business.trim() };
  if (personal.length) rq.f = codes(personal);
  if (optionalOf(personal).length) rq.o = optionalOf(personal);
  if (company.length) rq.bf = codes(company);
  if (optionalOf(company).length) rq.bo = optionalOf(company);
  return JSON.stringify({ rfl: 1, rq });
};
