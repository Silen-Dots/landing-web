import {
  AtSign,
  Building2,
  Car,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  FingerprintPattern,
  Globe,
  Landmark,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  QrCode,
  Receipt,
  Smartphone,
  Store,
  Trash2,
  User,
  BriefcaseBusiness,
  ExternalLink,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { siGithub, siInstagram, siX } from "simple-icons";
import { businessAddress, EDITABLE, homeAddress, maskId, type Details, type DetailKey } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, AppButton, Brand, Group, IconButton, LinkedInMark, Scroll, WhatsAppMark } from "../components/ui";

interface Item {
  label: string;
  value: string;
  icon?: ReactNode;
  wide?: boolean;
  whatsapp?: boolean;
  copyable?: boolean;
  link?: boolean;
}

interface DataGroupSpec {
  title: string;
  items: Item[];
  labels?: boolean;
  revealed?: Item[];
}

const ic = (Icon: typeof User) => <Icon className="size-3.75 text-brand-500" />;

function DataValue({ item, showLabel }: { item: Item; showLabel: boolean }) {
  const { say } = useDemo();
  const body = (
    <span className="block min-w-0">
      {showLabel && (
        <span className="flex items-center gap-1.5">
          {item.icon}
          {item.whatsapp && <WhatsAppMark />}
          <span className="truncate text-[13px] font-semibold text-muted">{item.label}</span>
        </span>
      )}
      <span className={`flex items-start gap-2 ${showLabel ? "mt-0.75" : ""}`}>
        {!showLabel && item.icon && <span className="mt-0.5 shrink-0 *:size-4.5">{item.icon}</span>}
        <span className={`min-w-0 flex-1 text-sm font-medium text-ink ${item.wide ? "line-clamp-3" : "truncate"}`}>{item.value}</span>
        {item.link && <ExternalLink className="mt-0.5 size-4.5 shrink-0 text-brand-500" />}
      </span>
    </span>
  );
  if (item.copyable === false) return body;
  return (
    <button type="button" onClick={() => say(`${item.label} copied`)} className="w-full rounded-lg text-left transition hover:bg-paper/70">
      {body}
    </button>
  );
}

function DataGrid({ items, showLabel }: { items: Item[]; showLabel: (item: Item) => boolean }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
      {items.map((item) => (
        <div key={item.label} className={item.wide ? "col-span-2" : ""}>
          <DataValue item={item} showLabel={showLabel(item)} />
        </div>
      ))}
    </div>
  );
}

function DataGroupView({ group }: { group: DataGroupSpec }) {
  const [shown, setShown] = useState(false);
  const items = shown && group.revealed ? group.revealed : group.items;
  return (
    <section>
      <div className="flex items-center pt-4.5 pb-1.5 pl-1">
        <h4 className="flex-1 font-sans text-[13px] font-semibold text-muted">{group.title}</h4>
        {group.revealed && (
          <button
            type="button"
            aria-label={shown ? `Hide ${group.title}` : `Show ${group.title}`}
            title={shown ? `Hide ${group.title}` : `Show ${group.title}`}
            onClick={() => setShown((s) => !s)}
            className="grid size-7 place-items-center rounded-full text-brand-500 hover:bg-brand-50"
          >
            {shown ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        )}
      </div>
      <Group>
        <div className="px-4 py-3">
          <DataGrid items={items} showLabel={(item) => group.labels !== false && item.label !== group.title} />
        </div>
      </Group>
    </section>
  );
}

function DataHero({ avatar, title, subtitle, trailing, rounded = true }: { avatar: ReactNode; title: string; subtitle?: string; trailing?: ReactNode; rounded?: boolean }) {
  return (
    <div className={`flex items-center gap-4 bg-[#122542] p-5 ${rounded ? "rounded-[20px]" : ""}`}>
      {avatar}
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 font-display text-xl font-bold tracking-[-0.3px] text-white">{title}</p>
        {subtitle && <p className="mt-1 text-sm font-medium text-on-ink-muted">{subtitle}</p>}
      </div>
      {trailing}
    </div>
  );
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const nonEmpty = (items: Item[]) => items.filter((i) => i.value.trim());

function personalGroups(d: Details): DataGroupSpec[] {
  const ids = (masked: boolean): Item[] =>
    nonEmpty([
      { label: "Aadhaar", value: masked ? maskId(d.aadhaar) : d.aadhaar, icon: ic(FingerprintPattern), copyable: false },
      { label: "PAN", value: masked ? maskId(d.pan) : d.pan, icon: ic(CreditCard), copyable: false },
      { label: "Passport", value: masked ? maskId(d.passport) : d.passport, icon: ic(Globe), copyable: false },
      { label: "Driving licence", value: "", icon: ic(Car), copyable: false },
    ]);
  return [
    {
      title: "Contact",
      items: nonEmpty([
        { label: "Primary phone", value: d.phone, icon: ic(Phone), whatsapp: true },
        { label: "Secondary phone", value: d.phone2, icon: ic(Smartphone) },
        { label: "Email", value: d.email, icon: ic(Mail), wide: true },
      ]),
    },
    { title: "Address", items: nonEmpty([{ label: "Home address", value: homeAddress(d), icon: ic(MapPin), wide: true }]) },
    {
      title: "Work",
      labels: false,
      items: nonEmpty([
        { label: "Designation", value: d.designation, icon: ic(BriefcaseBusiness), wide: true },
        { label: "Company name", value: d.company, icon: ic(Building2), wide: true },
        { label: "Work email", value: d.workEmail, icon: ic(AtSign), wide: true },
        { label: "LinkedIn", value: d.linkedin, icon: <LinkedInMark size={18} />, wide: true, link: true },
        { label: "GitHub", value: d.github, icon: <Brand icon={siGithub} />, wide: true, link: true },
      ]),
    },
    { title: "Sensitive Info", items: ids(true), revealed: ids(false) },
    {
      title: "Social links",
      labels: false,
      items: nonEmpty([
        { label: "Instagram", value: d.instagram, icon: <Brand icon={siInstagram} color="#e1306c" />, wide: true, link: true },
        { label: "X", value: d.x, icon: <Brand icon={siX} />, wide: true, link: true },
      ]),
    },
  ].filter((g) => g.items.length);
}

function businessGroups(d: Details): DataGroupSpec[] {
  return [
    {
      title: "Tax Info",
      items: nonEmpty([
        { label: "GSTIN", value: d.gstin, icon: ic(Receipt) },
        { label: "PAN", value: d.bizPan, icon: ic(CreditCard) },
      ]),
    },
    {
      title: "Contact",
      items: nonEmpty([
        { label: "Owner / authorised person", value: d.bizOwner, icon: ic(User), wide: true },
        { label: "Primary phone", value: d.bizPhone, icon: ic(Phone), whatsapp: true },
        { label: "Email", value: d.bizEmail, icon: ic(Mail), wide: true },
      ]),
    },
    { title: "Address", items: nonEmpty([{ label: "Address", value: businessAddress(d), icon: ic(MapPin), wide: true }]) },
    {
      title: "Bank & UPI",
      items: nonEmpty([
        { label: "Current account", value: "XXXX XXXX 4321 · HDFC0001234", icon: ic(Landmark), wide: true, copyable: false },
        { label: "UPI ID", value: d.upi, icon: ic(QrCode), wide: true },
      ]),
    },
  ].filter((g) => g.items.length);
}

export function PersonalScreen() {
  const { details: d, push } = useDemo();
  return (
    <>
      <AppBar
        back={false}
        title="Personal"
        actions={
          <IconButton label="Edit details" onClick={() => push({ name: "edit" })} className="mr-1">
            <Pencil className="size-5.5" />
          </IconButton>
        }
      />
      <Scroll className="px-5 pt-6 pb-28">
        <DataHero
          avatar={
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-brand-50 font-display text-xl font-bold text-brand-500">
              {initialsOf(d.name)}
            </span>
          }
          title={d.name}
          subtitle={d.dob}
        />
        {personalGroups(d).map((g) => (
          <DataGroupView key={g.title} group={g} />
        ))}
      </Scroll>
    </>
  );
}

export function BusinessScreen() {
  const { details: d, say } = useDemo();
  return (
    <>
      <AppBar
        back={false}
        title="Business"
        actions={
          <IconButton label="Add business" onClick={() => say("In the app, this opens the business form.")} className="mr-1">
            <Plus className="size-6" />
          </IconButton>
        }
      />
      <Scroll className="px-5 pt-6 pb-28">
        <div className="overflow-hidden rounded-[20px] border border-line bg-surface">
          <DataHero
            rounded={false}
            avatar={
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
                <Store className="size-6" />
              </span>
            }
            title={d.bizName}
            subtitle={[d.bizCity, d.bizState].filter(Boolean).join(", ")}
            trailing={
              <span className="flex text-white">
                <IconButton label="Edit" onClick={() => say("In the app, this opens the business form.")}>
                  <Pencil className="size-5.5" />
                </IconButton>
                <IconButton label="Delete" onClick={() => say("In the app, this asks before deleting the business.")}>
                  <Trash2 className="size-5.5" />
                </IconButton>
              </span>
            }
          />
          {businessGroups(d).map((g, i) => (
            <div key={g.title}>
              {i > 0 && <div className="mx-4 h-px bg-line" />}
              <div className="p-4">
                <p className="text-[13px] font-semibold text-muted">{g.title}</p>
                <div className="mt-2.5">
                  <DataGrid items={g.items} showLabel={(item) => item.label !== g.title} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Scroll>
    </>
  );
}

export function EditScreen() {
  const { details, saveDetails, pop, say } = useDemo();
  const [draft, setDraft] = useState(() => Object.fromEntries(EDITABLE.map(({ key }) => [key, details[key]])) as Record<DetailKey, string>);
  const valid = draft.name.trim().length > 0;

  const save = () => {
    saveDetails(Object.fromEntries(EDITABLE.map(({ key }) => [key, draft[key].trim()])));
    say("Details saved on this phone.");
    pop();
  };

  return (
    <div className="flex h-full flex-col bg-paper">
      <AppBar title="Edit details" />
      <Scroll className="px-5 pt-5 pb-3">
        <p className="px-1 text-[12.5px] font-medium text-muted">Try your own name. It stays in this browser tab and is gone when you leave.</p>
        <div className="mt-4 space-y-4">
          {EDITABLE.map(({ key, label }) => (
            <label key={key} className="relative block">
              <span className="absolute -top-2 left-3 bg-paper px-1 text-[13px] font-semibold text-ink">{label}</span>
              <input
                value={draft[key]}
                onChange={(e) => setDraft((dr) => ({ ...dr, [key]: e.target.value }))}
                inputMode={key === "phone" ? "tel" : key === "email" ? "email" : "text"}
                maxLength={60}
                autoComplete="off"
                className="w-full rounded-[14px] border border-line bg-surface px-4 py-4.5 text-base font-medium text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink"
              />
            </label>
          ))}
        </div>
      </Scroll>
      <div className="px-4 pt-2 pb-4">
        <AppButton disabled={!valid} onClick={save} icon={<Check className="size-4.5" />}>
          Save
        </AppButton>
      </div>
    </div>
  );
}

