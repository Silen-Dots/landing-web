export type DetailKey =
  | "name"
  | "phone"
  | "phone2"
  | "email"
  | "addr1"
  | "addr2"
  | "city"
  | "state"
  | "pin"
  | "dob"
  | "gender"
  | "designation"
  | "company"
  | "workPhone"
  | "workEmail"
  | "instagram"
  | "x"
  | "bizName"
  | "bizAbout"
  | "bizOwner"
  | "gstin"
  | "bizPan"
  | "bizPhone"
  | "bizPhone2"
  | "bizEmail"
  | "bizWebsite"
  | "bizAddr1"
  | "bizAddr2"
  | "bizCity"
  | "bizState"
  | "bizPin";

export type Details = Record<DetailKey, string>;

export const SAMPLE_DETAILS: Details = {
  name: "Asha Rao",
  phone: "9000010101",
  phone2: "9000010102",
  email: "asha.rao@example.com",
  addr1: "24, Sample Street",
  addr2: "Example Layout",
  city: "Bengaluru",
  state: "Karnataka",
  pin: "560001",
  dob: "14 Mar 1994",
  gender: "Female",
  designation: "Product Designer",
  company: "Pixelgrove Studio",
  workPhone: "9000010103",
  workEmail: "asha@pixelgrove.example.com",
  instagram: "@asha.rao.example",
  x: "@asharao_example",
  bizName: "Example Traders Pvt Ltd",
  bizAbout: "Wholesale groceries and household goods",
  bizOwner: "Asha Rao",
  gstin: "29AAACE1234F1Z5",
  bizPan: "AAACE1234F",
  bizPhone: "9000010201",
  bizPhone2: "9000010202",
  bizEmail: "accounts@example.com",
  bizWebsite: "exampletraders.example.com",
  bizAddr1: "12, Sample Street",
  bizAddr2: "Example Layout",
  bizCity: "Bengaluru",
  bizState: "Karnataka",
  bizPin: "560001",
};

export const EDITABLE: { key: DetailKey; label: string }[] = [
  { key: "name", label: "Full name" },
  { key: "phone", label: "Primary contact" },
  { key: "email", label: "Email" },
  { key: "designation", label: "Designation" },
];

export type FieldIcon =
  | "name"
  | "phone"
  | "email"
  | "address"
  | "designation"
  | "company"
  | "workPhone"
  | "workEmail"
  | "instagram"
  | "x"
  | "pan"
  | "business"
  | "gstin"
  | "owner"
  | "website"
  | "whatsapp"
  | "dob";

export interface ShareField {
  key: string;
  label: string;
  value: string;
  icon: FieldIcon;
  chip?: string;
  sensitive?: boolean;
  noBarcode?: boolean;
  personalSocial?: boolean;
  parts?: { key: string; label: string; value: string }[];
}

const addressParts = (key: string, prefix: string, d: Details, business: boolean) =>
  [
    { part: "line1", label: `${prefix}address line 1`, value: business ? d.bizAddr1 : d.addr1 },
    { part: "line2", label: `${prefix}address line 2`, value: business ? d.bizAddr2 : d.addr2 },
    { part: "city", label: `${prefix}city`, value: business ? d.bizCity : d.city },
    { part: "pincode", label: `${prefix}PIN code`, value: business ? d.bizPin : d.pin },
    { part: "state", label: `${prefix}state`, value: business ? d.bizState : d.state },
  ]
    .filter((p) => p.value.trim())
    .map((p) => ({ key: `${key}.${p.part}`, label: p.label[0]!.toUpperCase() + p.label.slice(1), value: p.value.trim() }));

const formatted = (line1: string, line2: string, city: string, state: string, pin: string) =>
  [line1, line2, city, [state, pin].filter(Boolean).join(" ")].filter((s) => s.trim()).join(", ");

export const homeAddress = (d: Details) => formatted(d.addr1, d.addr2, d.city, d.state, d.pin);
export const businessAddress = (d: Details) => formatted(d.bizAddr1, d.bizAddr2, d.bizCity, d.bizState, d.bizPin);

export function personalFields(d: Details): ShareField[] {
  const all: ShareField[] = [
    { key: "fullName", label: "Full name", value: d.name, icon: "name", chip: "Name" },
    { key: "phone", label: "Primary contact", value: d.phone, icon: "phone" },
    { key: "whatsapp", label: "WhatsApp number", value: d.phone, icon: "whatsapp", noBarcode: true },
    { key: "secondaryPhone", label: "Secondary contact", value: d.phone2, icon: "phone" },
    { key: "email", label: "Email", value: d.email, icon: "email" },
    { key: "dob", label: "Date of birth", value: d.dob.split(" ").slice(0, 2).join(" "), icon: "dob", noBarcode: true },
    {
      key: "address:home",
      label: "Home address",
      value: homeAddress(d),
      icon: "address",
      sensitive: true,
      parts: addressParts("address:home", "", d, false),
    },
    { key: "designation", label: "Designation", value: d.designation, icon: "designation", noBarcode: true },
    { key: "companyName", label: "Company name", value: d.company, icon: "company", noBarcode: true },
    { key: "workPhone", label: "Work phone", value: d.workPhone, icon: "phone", noBarcode: true },
    { key: "workEmail", label: "Work email", value: d.workEmail, icon: "workEmail", noBarcode: true },
    { key: "social:instagram", label: "Instagram", value: d.instagram, icon: "instagram", noBarcode: true, personalSocial: true },
    { key: "social:x", label: "X", value: d.x, icon: "x", noBarcode: true, personalSocial: true },
  ];
  return all.filter((f) => f.value.trim());
}

export function businessFields(d: Details): ShareField[] {
  const all: ShareField[] = [
    { key: "biz.businessName", label: "Business name", value: d.bizName, icon: "business" },
    { key: "biz.owner", label: "Owner / authorised person", value: d.bizOwner, icon: "owner" },
    { key: "biz.about", label: "Nature of business", value: d.bizAbout, icon: "business" },
    { key: "biz.gstin", label: "GSTIN", value: d.gstin, icon: "gstin" },
    { key: "biz.pan", label: "PAN", value: d.bizPan, icon: "pan" },
    { key: "biz.phone", label: "Business primary contact", value: d.bizPhone, icon: "phone" },
    { key: "biz.phone2", label: "Business contact", value: d.bizPhone2, icon: "phone" },
    { key: "biz.email", label: "Business email", value: d.bizEmail, icon: "email" },
    { key: "biz.website", label: "Website", value: d.bizWebsite, icon: "website", noBarcode: true },
    {
      key: "biz.address",
      label: "Business address",
      value: businessAddress(d),
      icon: "address",
      parts: addressParts("biz.address", "Business ", d, true),
    },
  ];
  return all.filter((f) => f.value.trim());
}

export type PresetId = "personal" | "social" | "work";

export const HUB_PRESETS: { id: PresetId; title: string; subtitle: string }[] = [
  { id: "personal", title: "Basic", subtitle: "Name, contact, email" },
  { id: "social", title: "Social", subtitle: "Instagram, X & more" },
  { id: "work", title: "Work", subtitle: "Designation, company & more" },
];

const PRESET_KEYS: Record<PresetId | "individual", string[]> = {
  personal: ["fullName", "phone", "email"],
  social: ["fullName"],
  work: ["fullName", "designation", "companyName", "workPhone", "workEmail"],
  individual: ["fullName", "phone", "secondaryPhone", "email", "address:home"],
};

export function presetFields(id: PresetId | "individual", fields: ShareField[]): ShareField[] {
  const keys = new Set(PRESET_KEYS[id]);
  return fields.filter((f) => keys.has(f.key) || (id === "social" && f.personalSocial));
}

export const liveFields = (d: Details) => personalFields(d);
export const barcodeFields = (d: Details) => personalFields(d).filter((f) => !f.noBarcode);
export const counterBusinessFields = (d: Details) => businessFields(d).filter((f) => f.key !== "biz.pan" && !f.noBarcode);
export const businessQrFields = (d: Details) =>
  businessFields(d).filter((f) => !["biz.gstin", "biz.pan", "biz.email"].includes(f.key));

export interface BarcodeStep {
  key: string;
  label: string;
  value: string;
  partLabel?: string;
  alt?: { label: string; value: string };
}

export interface StepGroup {
  label: string;
  steps: number[];
}

const SECONDARY: Record<string, string> = { phone: "secondaryPhone", "biz.phone": "biz.phone2" };

const BARCODE_ORDER = [
  "biz.gstin",
  "phone",
  "biz.phone",
  "fullName",
  "email",
  "biz.email",
  "biz.businessName",
  "biz.owner",
  "biz.about",
];

const rank = (key: string) => {
  const i = BARCODE_ORDER.indexOf(key);
  return i < 0 ? BARCODE_ORDER.length : i;
};

export function barcodeSteps(fields: ShareField[]): { steps: BarcodeStep[]; groups: StepGroup[] } {
  const steps: BarcodeStep[] = [];
  const groups: StepGroup[] = [];
  const secondaries = new Set(Object.values(SECONDARY));
  const byKey = new Map(fields.map((f) => [f.key, f]));
  const ordered = [...fields].sort((a, b) => rank(a.key) - rank(b.key));
  for (const f of ordered) {
    const primary = Object.entries(SECONDARY).find(([, s]) => s === f.key)?.[0];
    if (secondaries.has(f.key) && primary && byKey.has(primary)) continue;
    if (f.parts && f.parts.length) {
      const group: StepGroup = { label: f.key.startsWith("biz.") ? "Business address" : "Address", steps: [] };
      for (const p of f.parts) {
        group.steps.push(steps.length);
        steps.push({ key: p.key, label: p.label, value: p.value, partLabel: p.label });
      }
      groups.push(group);
      continue;
    }
    const second = SECONDARY[f.key] ? byKey.get(SECONDARY[f.key]!) : undefined;
    if (SECONDARY[f.key]) {
      groups.push({ label: "Contact", steps: [steps.length] });
      steps.push({
        key: f.key,
        label: "Primary contact",
        value: f.value,
        alt: second ? { label: "Secondary contact", value: second.value } : undefined,
      });
      continue;
    }
    groups.push({ label: f.label, steps: [steps.length] });
    steps.push({ key: f.key, label: f.label, value: f.value });
  }
  return { steps, groups };
}

export type ContactKind = "individual" | "business";

export interface Contact {
  id: string;
  name: string;
  kind: ContactKind;
  title?: string;
  company?: string;
  owner?: string;
  about?: string;
  phone?: string;
  phone2?: string;
  whatsapp?: string;
  email?: string;
  birthday?: string;
  workPhone?: string;
  workEmail?: string;
  website?: string;
  address?: string;
  socials?: { label: string; value: string }[];
  savedAt: string;
}

const person = (
  n: number,
  name: string,
  title: string,
  company: string,
  birthday: string,
  domain: string,
): Contact => {
  const slug = name.toLowerCase().replace(/\s+/g, ".");
  const phone = (k: number) => `90000${String(10000 + n * 3 - 2 + k).padStart(5, "0")}`;
  return {
    id: `p${n}`,
    name,
    kind: "individual",
    title,
    company,
    phone: phone(0),
    phone2: phone(1),
    email: `${slug}@example.com`,
    birthday,
    workPhone: phone(2),
    workEmail: `${slug}@${domain}`,
    savedAt: `13 Dec 2026, ${10 - (n % 3)}:${String(33 - n).padStart(2, "0")} pm`,
  };
};

const shop = (n: number, name: string, owner: string, about: string, site: string, street: string): Contact => ({
  id: `b${n}`,
  name,
  kind: "business",
  owner,
  about,
  phone: `90000${String(10060 + n * 3 + 1).padStart(5, "0")}`,
  phone2: `90000${String(10060 + n * 3 + 2).padStart(5, "0")}`,
  whatsapp: `90000${String(10060 + n * 3 + 3).padStart(5, "0")}`,
  email: `hello@${site}`,
  website: site,
  address: `${street}, Example Nagar, Bengaluru, Karnataka 560001`,
  savedAt: `12 Dec 2026, ${11 - (n % 3)}:${String(46 - n).padStart(2, "0")} pm`,
});

export const SAMPLE_CONTACTS: Contact[] = [
  person(1, "Tarun Mishra", "Product Manager", "Bluefin Labs", "14 Mar", "example.org"),
  shop(0, "Nimbus Bakery & Cafe", "Kavya Menon", "Bakery, cafe and custom cakes", "nimbusbakerycafe.example.com", "11, Sample Market Road"),
  person(2, "Ishita Verma", "UX Designer", "Pixelgrove Studio", "2 Jun", "example.org"),
  shop(1, "Greenleaf Organics", "Rahul Nair", "Organic groceries and fresh produce", "greenleaforganics.example.com", "8, Demo Bazaar Street"),
  person(3, "Rohan Desai", "Backend Engineer", "Northwind Labs", "21 Aug", "example.org"),
  shop(2, "Urban Threads Boutique", "Neha Kulkarni", "Clothing and tailoring", "urbanthreads.example.com", "5, Test Lane"),
  person(4, "Meera Iyer", "Chartered Accountant", "Ledgerline Associates", "9 Nov", "example.org"),
  shop(3, "Spark Electricals", "Imran Sheikh", "Electrical supplies and repairs", "sparkelectricals.example.com", "19, Sample Circle"),
  person(5, "Kabir Malhotra", "Sales Director", "Brightline Retail", "30 Jan", "example.org"),
  person(6, "Ananya Reddy", "Mobile Developer", "Bluefin Labs", "17 Jul", "example.org"),
];

export const SCANNED_FRIEND: Contact = {
  id: "ravi",
  name: "Ravi Kumar",
  kind: "individual",
  title: "Store Manager",
  company: "Greenleaf Organics",
  phone: "9000010131",
  email: "ravi.kumar@example.com",
  workEmail: "ravi@example.org",
  socials: [{ label: "Instagram", value: "@ravi.kumar.example" }],
  savedAt: "14 Dec 2026, 9:41 am",
};
