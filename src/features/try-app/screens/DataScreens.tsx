import { Check, EllipsisVertical, Pencil, Plus, QrCode, Smartphone, Store } from "lucide-react";
import { useState, type ReactNode } from "react";
import { businessAddress, EDITABLE, homeAddress, type DetailKey, type FieldIcon } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, AppButton, FieldGlyph, IconButton, Scroll } from "../components/ui";

const GREEN = "size-4 text-brand-500";
const GREEN_ROW = "size-5 text-brand-500";

const glyph = (icon: FieldIcon, className = GREEN) => <FieldGlyph icon={icon} className={className} />;

function Copyable({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  const { say } = useDemo();
  return (
    <button type="button" onClick={() => say(`${label} copied`)} className={`block w-full rounded-lg text-left transition hover:bg-paper/70 ${className}`}>
      {children}
    </button>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="pt-4.5 pb-2 pl-1 font-sans text-[13px] font-semibold text-muted">{title}</h4>
      <div className="rounded-[20px] border border-line bg-surface px-4 py-3">{children}</div>
    </section>
  );
}

interface Labelled {
  label: string;
  value: string;
  icon: ReactNode;
  wide?: boolean;
}

function LabelledGrid({ items }: { items: Labelled[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
      {items
        .filter((i) => i.value.trim())
        .map((item) => (
          <div key={item.label} className={item.wide ? "col-span-2" : ""}>
            <Copyable label={item.label}>
              <span className="flex items-center gap-1.5">
                {item.icon}
                <span className="truncate text-[13px] font-semibold text-muted">{item.label}</span>
              </span>
              <span className={`mt-0.5 block text-[14.5px] font-medium text-ink ${item.wide ? "" : "truncate"}`}>{item.value}</span>
            </Copyable>
          </div>
        ))}
    </div>
  );
}

interface Row {
  label: string;
  value: string;
  icon: ReactNode;
  bold?: boolean;
}

function RowList({ rows }: { rows: Row[] }) {
  return (
    <div className="-my-0.5">
      {rows
        .filter((r) => r.value.trim())
        .map((r) => (
          <Copyable key={r.label} label={r.label} className="flex items-start gap-3 py-1.25">
            <span className="mt-0.25 shrink-0">{r.icon}</span>
            <span className={`min-w-0 flex-1 text-[14.5px] text-ink ${r.bold ? "font-bold" : "font-medium"}`}>{r.value}</span>
          </Copyable>
        ))}
    </div>
  );
}

function HeroCard({ avatar, title, subtitle, children }: { avatar: ReactNode; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="relative rounded-[20px] bg-[#122542] p-5">
      <div className="flex items-center gap-4">
        {avatar}
        <div className="min-w-0 flex-1 pr-6">
          <p className="line-clamp-2 text-[19px] leading-tight font-bold tracking-[-0.3px] text-white">{title}</p>
          {subtitle && <p className="mt-1 text-[13.5px] font-medium text-on-ink-muted">{subtitle}</p>}
        </div>
      </div>
      {children}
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

export function PersonalScreen() {
  const { details: d, push } = useDemo();
  const socials: Row[] = [
    { label: "Instagram", value: d.instagram, icon: glyph("instagram", GREEN_ROW) },
    { label: "X", value: d.x, icon: glyph("x", GREEN_ROW) },
  ].filter((r) => r.value.trim());
  const work: Row[] = [
    { label: "Designation", value: d.designation, icon: glyph("designation", GREEN_ROW) },
    { label: "Company name", value: d.company, icon: glyph("company", GREEN_ROW) },
    { label: "Work phone", value: d.workPhone, icon: glyph("designation", GREEN_ROW) },
    { label: "Work email", value: d.workEmail, icon: glyph("workEmail", GREEN_ROW) },
  ].filter((r) => r.value.trim());
  const address = homeAddress(d);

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
        <HeroCard
          avatar={
            <span className="grid size-15 shrink-0 place-items-center rounded-full bg-brand-50 text-2xl font-bold text-[#047857]">
              {initialsOf(d.name)}
            </span>
          }
          title={d.name}
          subtitle={[d.dob, d.gender].filter((s) => s.trim()).join(" · ")}
        />
        <Card title="Contact">
          <LabelledGrid
            items={[
              { label: "Primary contact", value: d.phone, icon: glyph("phone") },
              { label: "Secondary contact", value: d.phone2, icon: <Smartphone className={GREEN} /> },
              { label: "Email", value: d.email, icon: glyph("email"), wide: true },
            ]}
          />
        </Card>
        {address && (
          <Card title="Address">
            <LabelledGrid items={[{ label: "Home address", value: address, icon: glyph("address"), wide: true }]} />
          </Card>
        )}
        {work.length > 0 && (
          <Card title="Work">
            <RowList rows={work} />
          </Card>
        )}
        {socials.length > 0 && (
          <Card title="Social media">
            <RowList rows={socials} />
          </Card>
        )}
      </Scroll>
    </>
  );
}

export function BusinessScreen() {
  const { details: d, say, push } = useDemo();
  const [menu, setMenu] = useState(false);
  const address = businessAddress(d);

  return (
    <>
      <AppBar
        back={false}
        title="Business"
        actions={
          <IconButton label="Add business" onClick={() => say("In the app, this opens the business form.")} className="mr-1">
            <Plus className="size-6.5" />
          </IconButton>
        }
      />
      <Scroll className="px-5 pt-6 pb-28">
        <HeroCard
          avatar={
            <span className="grid size-15 shrink-0 place-items-center rounded-full bg-brand-50 text-[#047857]">
              <Store className="size-7" />
            </span>
          }
          title={d.bizName}
          subtitle={d.bizAbout}
        >
          <div className="absolute top-2 right-1.5">
            <IconButton label="More options" onClick={() => setMenu((m) => !m)} className="text-white">
              <EllipsisVertical className="size-5.5" />
            </IconButton>
            {menu && (
              <div role="menu" className="try-pop absolute top-10 right-1 z-10 w-36 overflow-hidden rounded-[14px] bg-surface py-1 shadow-xl ring-1 ring-line">
                {[
                  ["Edit", "In the app, this opens the business form."],
                  ["Delete", "In the app, this asks before deleting the business."],
                ].map(([label, text]) => (
                  <button
                    key={label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenu(false);
                      say(text!);
                    }}
                    className={`block w-full px-4 py-2.5 text-left text-sm font-semibold hover:bg-paper ${label === "Delete" ? "text-[#d92d20]" : "text-ink"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => push({ name: "qr", business: true })}
              className="flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-white/15"
            >
              <QrCode className="size-4" />
              Show QR
            </button>
          </div>
        </HeroCard>
        <Card title="Tax Info">
          <LabelledGrid
            items={[
              { label: "GSTIN", value: d.gstin, icon: glyph("gstin") },
              { label: "PAN", value: d.bizPan, icon: glyph("pan") },
            ]}
          />
        </Card>
        <Card title="Contact : Business owner / Authorised person">
          <RowList
            rows={[
              { label: "Owner", value: d.bizOwner, icon: glyph("owner", GREEN_ROW), bold: true },
              { label: "Primary contact", value: d.bizPhone, icon: glyph("phone", GREEN_ROW) },
              { label: "Business contact", value: d.bizPhone2, icon: <Smartphone className={GREEN_ROW} /> },
              { label: "Business email", value: d.bizEmail, icon: glyph("email", GREEN_ROW) },
              { label: "Website", value: d.bizWebsite, icon: glyph("website", GREEN_ROW) },
            ]}
          />
        </Card>
        {address && (
          <Card title="Address">
            <RowList rows={[{ label: "Address", value: address, icon: glyph("address", GREEN_ROW) }]} />
          </Card>
        )}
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
