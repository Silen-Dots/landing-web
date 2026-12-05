import { useState } from "react";
import { barcodeFields, businessFields, HUB_PRESETS, liveFields, presetFields, type ShareField } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, AppButton, Checkbox, Chip, FieldGlyph, FolderTabs, Group, Scroll, SectionTitle, TextButton } from "../components/ui";

function FieldRow({ field, checked, onToggle }: { field: ShareField; checked: boolean; onToggle: () => void }) {
  return (
    <label className="flex min-h-18 cursor-pointer items-center gap-4 py-3 pr-4 pl-4 transition hover:bg-paper/60">
      <span className="grid w-6 shrink-0 place-items-center">
        <FieldGlyph icon={field.icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15.5px] leading-tight font-bold text-ink">{field.label}</span>
        <span className="mt-0.5 line-clamp-2 block text-sm font-medium text-muted">{field.value}</span>
      </span>
      <input type="checkbox" checked={checked} onChange={onToggle} className="peer sr-only" />
      <span className="rounded-md p-1 peer-focus-visible:outline-2 peer-focus-visible:outline-brand-500">
        <Checkbox checked={checked} tone={field.sensitive ? "sensitive" : "primary"} />
      </span>
    </label>
  );
}

function FieldGroup({ fields, selected, onToggle }: { fields: ShareField[]; selected: Set<string>; onToggle: (key: string) => void }) {
  return (
    <Group indent={56}>
      {fields.map((f) => (
        <FieldRow key={f.key} field={f} checked={selected.has(f.key)} onToggle={() => onToggle(f.key)} />
      ))}
    </Group>
  );
}

export function PickScreen({ format }: { format: "live" | "barcode" }) {
  const { details, push } = useDemo();
  const live = format === "live";
  const own = live ? liveFields(details) : barcodeFields(details);
  const business = businessFields(details);
  const bizName = details.bizName.trim() || "Business";
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set((live ? presetFields("personal", own) : own.filter((f) => ["fullName", "phone"].includes(f.key))).map((f) => f.key)),
  );

  const toggle = (key: string) =>
    setSelected((s) => {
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
    const picked = own.filter((f) => selected.has(f.key));
    const normal = own.filter((f) => !f.sensitive && !selected.has(f.key));
    const sensitive = own.filter((f) => f.sensitive && !selected.has(f.key));
    const hasPicks = picked.length > 0;
    const showTitle = !live;
    const headTrailing = showTitle ? selectAllButton(own) : undefined;
    return (
      <>
        {live && (
          <div className="flex items-center gap-1 pt-1 pb-1">
            <div className="try-scroll flex min-w-0 flex-1 gap-2 overflow-x-auto">
              {HUB_PRESETS.map((p) => (
                <Chip key={p.id} selected={presetOn(presetFields(p.id, own))} onClick={() => togglePreset(p.id)}>
                  {p.title}
                </Chip>
              ))}
            </div>
            {selectAllButton(own)}
          </div>
        )}
        {hasPicks && (
          <>
            <SectionTitle first={!showTitle} trailing={headTrailing}>
              Selected
            </SectionTitle>
            <FieldGroup fields={picked} selected={selected} onToggle={toggle} />
          </>
        )}
        {normal.length > 0 && (hasPicks || showTitle) && (
          <SectionTitle first={!hasPicks && !showTitle} trailing={hasPicks ? undefined : headTrailing}>
            {hasPicks ? "Add more" : "Choose what to share"}
          </SectionTitle>
        )}
        {normal.length > 0 && <FieldGroup fields={normal} selected={selected} onToggle={toggle} />}
        {sensitive.length > 0 && (
          <>
            <SectionTitle color="text-[#ea7a0c]">Sensitive Info</SectionTitle>
            <FieldGroup fields={sensitive} selected={selected} onToggle={toggle} />
          </>
        )}
      </>
    );
  };

  const businessTab = () => {
    const picked = business.filter((f) => selected.has(f.key));
    const left = business.filter((f) => !selected.has(f.key));
    return (
      <>
        {picked.length > 0 && (
          <>
            <SectionTitle>Selected</SectionTitle>
            <FieldGroup fields={picked} selected={selected} onToggle={toggle} />
          </>
        )}
        <SectionTitle color="text-[#122542]" trailing={selectAllButton(business)}>
          {bizName}
        </SectionTitle>
        {left.length > 0 ? (
          <FieldGroup fields={left} selected={selected} onToggle={toggle} />
        ) : (
          <p className="px-1 text-[12.5px] font-medium text-muted">All {business.length} details selected above</p>
        )}
      </>
    );
  };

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
