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
  | "designation"
  | "company"
  | "workEmail"
  | "linkedin"
  | "github"
  | "pan"
  | "aadhaar"
  | "passport"
  | "instagram"
  | "x"
  | "bizName"
  | "bizOwner"
  | "gstin"
  | "bizPan"
  | "bizPhone"
  | "bizEmail"
  | "bizAddr1"
  | "bizCity"
  | "bizState"
  | "bizPin"
  | "upi";

export type Details = Record<DetailKey, string>;

export const SAMPLE_DETAILS: Details = {
  name: "Asha Rao",
  phone: "98765 43210",
  phone2: "91234 50000",
  email: "asha.rao@example.com",
  addr1: "12, 4th Cross",
  addr2: "Indiranagar",
  city: "Bengaluru",
  state: "Karnataka",
  pin: "560038",
  dob: "12 Mar",
  designation: "Store Manager",
  company: "Northwind Labs",
  workEmail: "asha@northwind.example",
  linkedin: "linkedin.com/in/asharao",
  github: "github.com/asharao",
  pan: "ABCDE1234F",
  aadhaar: "5000 6000 4321",
  passport: "Z1234567",
  instagram: "instagram.com/asha.rao",
  x: "x.com/asharao",
  bizName: "Asha Stores",
  bizOwner: "Asha Rao",
  gstin: "29ABCDE1234F1Z5",
  bizPan: "ABCDE1234F",
  bizPhone: "80000 12345",
  bizEmail: "billing@ashastores.example",
  bizAddr1: "45, MG Road",
  bizCity: "Bengaluru",
  bizState: "Karnataka",
  bizPin: "560001",
  upi: "ashastores@upi",
};

export const EDITABLE: { key: DetailKey; label: string }[] = [
  { key: "name", label: "Full name" },
  { key: "phone", label: "Primary phone" },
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
  | "workEmail"
  | "linkedin"
  | "github"
  | "instagram"
  | "x"
  | "pan"
  | "business"
  | "gstin"
  | "owner";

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
    { part: "line2", label: `${prefix}address line 2`, value: business ? "" : d.addr2 },
    { part: "city", label: `${prefix}city`, value: business ? d.bizCity : d.city },
    { part: "pincode", label: `${prefix}PIN code`, value: business ? d.bizPin : d.pin },
    { part: "state", label: `${prefix}state`, value: business ? d.bizState : d.state },
  ]
    .filter((p) => p.value.trim())
    .map((p) => ({ key: `${key}.${p.part}`, label: p.label[0]!.toUpperCase() + p.label.slice(1), value: p.value.trim() }));

const formatted = (line1: string, line2: string, city: string, state: string, pin: string) =>
  [line1, line2, city, [state, pin].filter(Boolean).join(" ")].filter((s) => s.trim()).join(", ");

export const homeAddress = (d: Details) => formatted(d.addr1, d.addr2, d.city, d.state, d.pin);
export const businessAddress = (d: Details) => formatted(d.bizAddr1, "", d.bizCity, d.bizState, d.bizPin);

export function personalFields(d: Details): ShareField[] {
  const all: ShareField[] = [
    { key: "fullName", label: "Full name", value: d.name, icon: "name", chip: "Name" },
    { key: "phone", label: "Primary phone", value: d.phone, icon: "phone" },
    { key: "secondaryPhone", label: "Secondary phone", value: d.phone2, icon: "phone" },
    { key: "email", label: "Email", value: d.email, icon: "email" },
    {
      key: "address:home",
      label: "Home address",
      value: homeAddress(d),
      icon: "address",
      sensitive: true,
      parts: addressParts("address:home", "Home ", d, false),
    },
    { key: "designation", label: "Designation", value: d.designation, icon: "designation", noBarcode: true },
    { key: "companyName", label: "Company name", value: d.company, icon: "company", noBarcode: true },
    { key: "workEmail", label: "Work email", value: d.workEmail, icon: "workEmail", noBarcode: true },
    { key: "linkedin", label: "LinkedIn", value: d.linkedin, icon: "linkedin", noBarcode: true },
    { key: "github", label: "GitHub", value: d.github, icon: "github", noBarcode: true },
    { key: "pan", label: "PAN", value: d.pan, icon: "pan", sensitive: true },
    { key: "social:instagram", label: "Instagram", value: d.instagram, icon: "instagram", noBarcode: true, personalSocial: true },
    { key: "social:x", label: "X", value: d.x, icon: "x", noBarcode: true, personalSocial: true },
  ];
  return all.filter((f) => f.value.trim());
}

export function businessFields(d: Details): ShareField[] {
  const all: ShareField[] = [
    { key: "biz.businessName", label: "Business name", value: d.bizName, icon: "business" },
    { key: "biz.owner", label: "Owner / authorised person", value: d.bizOwner, icon: "owner" },
    { key: "biz.gstin", label: "GSTIN", value: d.gstin, icon: "gstin" },
    { key: "biz.pan", label: "PAN", value: d.bizPan, icon: "pan" },
    { key: "biz.phone", label: "Business primary phone", value: d.bizPhone, icon: "phone" },
    { key: "biz.email", label: "Business email", value: d.bizEmail, icon: "email" },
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
  { id: "personal", title: "Basic", subtitle: "Name, contact number, email" },
  { id: "social", title: "Social", subtitle: "Name, Instagram, X and more" },
  { id: "work", title: "Work", subtitle: "Name, designation, company, email" },
];

const PRESET_KEYS: Record<PresetId | "individual", string[]> = {
  personal: ["fullName", "phone", "secondaryPhone", "email"],
  social: ["fullName"],
  work: ["fullName", "designation", "companyName", "workEmail", "github", "linkedin"],
  individual: ["fullName", "phone", "secondaryPhone", "email", "address:home", "pan"],
};

export function presetFields(id: PresetId | "individual", fields: ShareField[]): ShareField[] {
  const keys = new Set(PRESET_KEYS[id]);
  return fields.filter((f) => keys.has(f.key) || (id === "social" && f.personalSocial));
}

export const liveFields = (d: Details) => personalFields(d);
export const barcodeFields = (d: Details) => personalFields(d).filter((f) => !f.noBarcode);
export const counterBusinessFields = (d: Details) => businessFields(d).filter((f) => f.key !== "biz.pan");

export interface BarcodeStep {
  key: string;
  label: string;
  value: string;
  partLabel?: string;
}

export interface StepGroup {
  label: string;
  steps: number[];
}

export function barcodeSteps(fields: ShareField[]): { steps: BarcodeStep[]; groups: StepGroup[] } {
  const steps: BarcodeStep[] = [];
  const groups: StepGroup[] = [];
  for (const f of fields) {
    if (f.parts && f.parts.length) {
      const group: StepGroup = { label: f.key.startsWith("biz.") ? "Business address" : "Address", steps: [] };
      for (const p of f.parts) {
        group.steps.push(steps.length);
        steps.push({ key: p.key, label: p.label, value: p.value, partLabel: p.label });
      }
      groups.push(group);
    } else {
      groups.push({ label: f.label, steps: [steps.length] });
      steps.push({ key: f.key, label: f.label, value: f.value });
    }
  }
  return { steps, groups };
}

export const maskId = (value: string) => {
  const v = value.replace(/\s+/g, "");
  if (v.length <= 4) return v;
  return `${"X".repeat(v.length - 4)}${v.slice(-4)}`.replace(/(.{4})/g, "$1 ").trim();
};

export type ContactKind = "individual" | "business";
export type Channel = "whatsapp" | "linkedin" | "instagram" | "email";

export interface Contact {
  id: string;
  name: string;
  kind: ContactKind;
  title?: string;
  phone: string;
  email?: string;
  company?: string;
  address?: string;
  channels: Channel[];
  extra?: number;
  scannedOn: string;
}

export const SAMPLE_CONTACTS: Contact[] = [
  { id: "c1", name: "Rohan Iyer", kind: "individual", title: "QA Engineer", phone: "90000 10001", email: "rohan@example.com", company: "Brightline Labs", channels: ["whatsapp", "linkedin", "instagram"], extra: 3, scannedOn: "24 Nov 2026" },
  { id: "c2", name: "Aarav Sharma", kind: "individual", title: "Data Scientist", phone: "90000 10002", email: "aarav@example.com", company: "Northwind Labs", address: "128, Adyar Main Road, Chennai, Tamil Nadu 600021", channels: ["linkedin", "instagram", "email"], extra: 1, scannedOn: "28 Nov 2026" },
  { id: "c3", name: "Sri Lakshmi Traders", kind: "business", phone: "90000 10003", email: "orders@srilakshmi.example", address: "Avenue Road, Bengaluru 560002", channels: ["whatsapp", "instagram", "email"], extra: 1, scannedOn: "22 Nov 2026" },
  { id: "c4", name: "Diya Rao", kind: "individual", title: "Software Engineer", phone: "90000 10004", email: "diya@example.com", channels: ["whatsapp", "linkedin", "instagram"], extra: 3, scannedOn: "19 Nov 2026" },
  { id: "c5", name: "Annapoorna Sweets", kind: "business", phone: "90000 10005", channels: ["instagram", "email"], scannedOn: "18 Nov 2026" },
  { id: "c6", name: "Sneha Nair", kind: "individual", title: "QA Engineer", phone: "90000 10006", email: "sneha@example.com", channels: ["whatsapp", "linkedin", "instagram"], extra: 3, scannedOn: "15 Nov 2026" },
  { id: "c7", name: "Ganesh Hardware", kind: "business", phone: "90000 10007", address: "Jayanagar 4th Block, Bengaluru 560011", channels: ["whatsapp", "linkedin", "instagram"], extra: 3, scannedOn: "12 Nov 2026" },
  { id: "c8", name: "Karthik Menon", kind: "individual", title: "DevOps Engineer", phone: "90000 10008", email: "karthik@example.com", channels: ["whatsapp", "instagram", "email"], scannedOn: "9 Nov 2026" },
];

export const SCANNED_FRIEND: Contact = {
  id: "ravi",
  name: "Ravi Kumar",
  kind: "individual",
  phone: "90000 20001",
  email: "ravi.kumar@example.com",
  channels: ["whatsapp", "email"],
  scannedOn: "1 Dec 2026",
};

export const SAMPLE_SHOP = {
  name: "Annapoorna Sweets",
  asks: ["fullName", "phone"],
};
