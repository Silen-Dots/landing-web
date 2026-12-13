import { Smartphone } from "lucide-react";
import { useState } from "react";
import { barcodeFields, businessFields, HUB_PRESETS, liveFields, presetFields, type ShareField } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, AppButton, Checkbox, Chip, FieldGlyph, FolderTabs, Group, Scroll, SectionTitle, TextButton } from "../components/ui";

const BARCODE_LABELS: Record<string, string> = { phone: "Primary contact & WhatsApp" };

function FieldRow({
  field,
  checked,
  onToggle,
  locked = false,
  barcode = false,
}: {
  field: ShareField;
  checked: boolean;
  onToggle: () => void;
  locked?: boolean;
  barcode?: boolean;
}) {
  const label = (barcode && BARCODE_LABELS[field.key]) || field.label;
  return (
    <label className={`flex min-h-17 items-center gap-4 py-3 pr-4 pl-4 transition ${locked ? "cursor-default" : "cursor-pointer hover:bg-paper/60"}`}>
      <span className="grid w-6 shrink-0 place-items-center">
        {field.key === "secondaryPhone" || field.key === "biz.phone2" ? (
          <Smartphone className="size-5.5 text-muted" />
        ) : (
          <FieldGlyph icon={field.icon} className={`size-5.5 ${field.icon === "whatsapp" ? "text-[#1fa855]" : "text-muted"}`} />
        )}
      </span>
      <span className={`min-w-0 flex-1 ${locked ? "opacity-60" : ""}`}>
        <span className="block text-[15px] leading-tight font-semibold text-ink">{label}</span>
        <span className="mt-0.5 line-clamp-2 block text-[13.5px] font-medium text-muted">{field.value}</span>
      </span>
      <input type="checkbox" checked={checked} disabled={locked} onChange={onToggle} className="peer sr-only" />
      <span className="rounded-md p-1 peer-focus-visible:outline-2 peer-focus-visible:outline-brand-500">
        <Checkbox checked={checked} tone={field.sensitive ? "sensitive" : "primary"} />
      </span>
    </label>
  );
}

function FieldGroup({
  fields,
  selected,
  onToggle,
  locked,
  barcode,
}: {
  fields: ShareField[];
  selected: Set<string>;
  onToggle: (key: string) => void;
  locked?: string;
  barcode?: boolean;
}) {
  return (
    <Group indent={56}>
      {fields.map((f) => (
        <FieldRow
          key={f.key}
          field={f}
          checked={selected.has(f.key)}
          locked={f.key === locked}
          barcode={barcode}
          onToggle={() => onToggle(f.key)}
        />
      ))}
    </Group>
  );
}

const WORK_KEYS = ["designation", "companyName", "workPhone", "workEmail"];

export function PickScreen({ format }: { format: "live" | "barcode" }) {
  const { details, push } = useDemo();
  const live = format === "live";
  const own = live ? liveFields(details) : barcodeFields(details);
  const business = businessFields(details);
  const bizName = details.bizName.trim() || "Business";
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(live ? ["fullName"] : ["fullName", "phone"]),
  );

  const toggle = (key: string) =>
    setSelected((s) => {
      if (live && key === "fullName") return s;
      const next = new Set(s);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const selectAllButton = (group: ShareField[]) => {
    const all = group.every((f) => selected.has(f.key));
    return (
      <TextButton
        onClick={() =>
          setSelected((s) => {
            const next = new Set(s);
            for (const f of group) {
              if (live && f.key === "fullName") continue;
              if (all) next.delete(f.key);
              else next.add(f.key);
            }
            return next;
          })
        }
      >
        {all ? "Clear" : "Select all"}
      </TextButton>
    );
  };

  const presetOn = (fields: ShareField[]) => fields.length > 0 && fields.every((f) => selected.has(f.key));
  const togglePreset = (id: (typeof HUB_PRESETS)[number]["id"]) => {
    const fields = presetFields(id, own);
    const turnOn = !presetOn(fields);
    setSelected((s) => {
      const next = new Set(s);
      if (turnOn) {
        for (const f of fields) next.add(f.key);
        return next;
      }
      const keep = new Set(
        HUB_PRESETS.filter((p) => p.id !== id && presetOn(presetFields(p.id, own))).flatMap((p) => presetFields(p.id, own).map((f) => f.key)),
      );
      for (const f of fields) if (!keep.has(f.key)) next.delete(f.key);
      return next;
    });
  };

  const onBusiness = tab === 1;
  const picks = (onBusiness ? business : own).filter((f) => selected.has(f.key));
  const count = picks.length;

  const continueOn = () => {
    if (count === 0) return;
    const keys = picks.map((f) => f.key);
    if (live) push({ name: "qr", keys });
    else push({ name: "barcode", keys, source: onBusiness ? "business" : "personal", from: "custom" });
  };

  const personalTab = () => {
    const sensitive = own.filter((f) => f.sensitive);
    const work = own.filter((f) => WORK_KEYS.includes(f.key));
    const social = own.filter((f) => f.personalSocial);
    const basic = own.filter((f) => !f.sensitive && !WORK_KEYS.includes(f.key) && !f.personalSocial);
    const sections = live
      ? [
          { title: "Basic", fields: basic },
          { title: "Work", fields: work },
          { title: "Social", fields: social },
        ]
      : [{ title: "", fields: basic }];
    return (
      <>
        <div className="flex items-center gap-1 pt-2 pb-1">
          <div className="try-scroll flex min-w-0 flex-1 gap-2 overflow-x-auto">
            {live &&
              HUB_PRESETS.map((p) => (
                <Chip key={p.id} selected={presetOn(presetFields(p.id, own))} onClick={() => togglePreset(p.id)}>
                  {p.title}
                </Chip>
              ))}
          </div>
          {selectAllButton(own)}
        </div>
        {sections
          .filter((sec) => sec.fields.length)
          .map((sec) => (
            <div key={sec.title || "all"}>
              {sec.title ? <SectionTitle color="text-ink">{sec.title}</SectionTitle> : <div className="h-2" />}
              <FieldGroup fields={sec.fields} selected={selected} onToggle={toggle} locked={live ? "fullName" : undefined} barcode={!live} />
            </div>
          ))}
        {sensitive.length > 0 && (
          <>
            <SectionTitle color="text-[#ea7a0c]">Sensitive Info</SectionTitle>
            <FieldGroup fields={sensitive} selected={selected} onToggle={toggle} />
          </>
        )}
      </>
    );
  };

  const businessTab = () => (
    <>
      <SectionTitle color="text-ink" trailing={selectAllButton(business)}>
        {bizName}
      </SectionTitle>
      <FieldGroup fields={business} selected={selected} onToggle={toggle} />
    </>
  );

  return (
    <div className="flex h-full flex-col bg-paper">
      <AppBar
        title={live ? "Share as QR code" : "Share as barcode"}
        bottom={<FolderTabs labels={["Personal", "Business"]} index={tab} onChange={setTab} />}
      />
      <Scroll className="px-5 pt-2 pb-6">{onBusiness ? businessTab() : personalTab()}</Scroll>
      <div className="px-4 pt-2 pb-4">
        <p className="pb-2.5 text-center text-[13px] font-semibold text-muted">
          {count === 0 ? "Select something to share" : `${count} ${count === 1 ? "detail" : "details"} selected`}
        </p>
        <AppButton disabled={count === 0} onClick={continueOn}>
          Continue
        </AppButton>
      </div>
    </div>
  );
}
