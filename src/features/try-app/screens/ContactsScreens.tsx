import {
  ArrowDownWideNarrow,
  ChevronRight,
  ContactRound,
  EllipsisVertical,
  LayoutGrid,
  Mail,
  MessageSquareText,
  Phone,
  Rows2,
  Search,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { siInstagram, siWhatsapp } from "simple-icons";
import type { Channel, Contact, ContactKind } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, Brand, Chip, Group, IconBadge, IconButton, LinkedInMark, Scroll } from "../components/ui";
import { ActionChip, DetailRow } from "./ScanScreens";

function ChannelIcon({ channel }: { channel: Channel }) {
  if (channel === "email") return <Mail className="size-4.5 text-ink" aria-label="Email" />;
  if (channel === "linkedin") return <LinkedInMark size={18} />;
  return <Brand icon={channel === "whatsapp" ? siWhatsapp : siInstagram} color={channel === "whatsapp" ? "#25d366" : "#e1306c"} />;
}

function Kinds({ contact, max }: { contact: Contact; max?: number }) {
  const shown = max ? contact.channels.slice(0, max) : contact.channels;
  return (
    <span className="flex items-center gap-2.5">
      {shown.map((ch) => (
        <ChannelIcon key={ch} channel={ch} />
      ))}
      {contact.extra ? <span className="text-[11.5px] font-semibold text-muted">+{contact.extra}</span> : null}
    </span>
  );
}

type Filter = "all" | ContactKind;
type Sort = "recent" | "name";

const FILTERS: { key: Filter; label: string; noun: string; empty: string }[] = [
  { key: "all", label: "All", noun: "saved profiles", empty: "Nothing saved here yet." },
  { key: "individual", label: "Individual", noun: "individuals", empty: "No individuals saved yet." },
  { key: "business", label: "Business", noun: "businesses", empty: "No businesses saved yet." },
];

export function ContactsScreen() {
  const { contacts, push, say } = useDemo();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [grid, setGrid] = useState(false);
  const [sort, setSort] = useState<Sort>("recent");

  const q = query.trim();
  const shown = useMemo(() => {
    const list = contacts.filter(
      (c) =>
        (filter === "all" || c.kind === filter) &&
        (!q || [c.name, c.phone, c.email, c.title].some((v) => v?.toLowerCase().includes(q.toLowerCase()))),
    );
    return sort === "name" ? [...list].sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [contacts, filter, q, sort]);

  const active = FILTERS.find((f) => f.key === filter)!;

  return (
    <>
      <AppBar
        back={false}
        title="Contacts"
        actions={
          <>
            <IconButton label={grid ? "List view" : "Grid view"} onClick={() => setGrid((g) => !g)}>
              {grid ? <Rows2 className="size-5.5" /> : <LayoutGrid className="size-5.5" />}
            </IconButton>
            <IconButton label="Trash" onClick={() => say("Trash is empty.")} className="mr-1">
              <Trash2 className="size-5.5" />
            </IconButton>
          </>
        }
      />
      <Scroll className="px-5 pt-6 pb-28">
        <label className="flex items-center gap-3 rounded-[14px] border-[1.5px] border-brand-500/55 bg-surface px-3 shadow-[0_6px_18px_rgba(5,150,105,0.14)] focus-within:border-2 focus-within:border-brand-500">
          <Search className="size-6 shrink-0 text-brand-500" />
          <span className="sr-only">Search contacts</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, email…"
            className="min-w-0 flex-1 bg-transparent py-4.25 text-base font-medium text-ink outline-none placeholder:text-muted"
          />
          {q && (
            <IconButton label="Clear search" onClick={() => setQuery("")} className="size-8 text-muted hover:bg-paper">
              <X className="size-5" />
            </IconButton>
          )}
        </label>
        <div className="flex items-center pt-4 pb-2">
          <div className="try-scroll flex min-w-0 flex-1 gap-2 overflow-x-auto">
            {FILTERS.map((f) => (
              <Chip key={f.key} selected={filter === f.key} onClick={() => setFilter(f.key)}>
                {f.label} {contacts.filter((c) => f.key === "all" || c.kind === f.key).length}
              </Chip>
            ))}
          </div>
          <IconButton
            label={`Sort: ${sort === "recent" ? "Recently saved" : "Name A–Z"}`}
            onClick={() => {
              const next = sort === "recent" ? "name" : "recent";
              setSort(next);
              say(next === "name" ? "Sorted by name A–Z." : "Sorted by recently saved.");
            }}
            className="size-9 text-muted hover:bg-black/5"
          >
            <ArrowDownWideNarrow className="size-5" />
          </IconButton>
        </div>

        {shown.length === 0 ? (
          <p className="py-8 text-center text-sm font-medium text-muted">{q ? `No ${active.noun} match “${q}”.` : active.empty}</p>
        ) : grid ? (
          <ul className="grid grid-cols-2 gap-2.5">
            {shown.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => push({ name: "contact", id: c.id })}
                  className={`flex h-full w-full flex-col rounded-[20px] border-[0.6px] border-[#122542] bg-surface p-4 text-left transition hover:shadow-md active:scale-[0.99] ${
                    c.id === "ravi" ? "try-pop" : ""
                  }`}
                >
                  <span className="line-clamp-2 text-[15.5px] leading-tight font-semibold text-ink">{c.name}</span>
                  {c.title && <span className="truncate text-[12.5px] font-medium text-ink">{c.title}</span>}
                  <span className="mt-0.5 truncate text-sm font-medium text-muted">{c.phone}</span>
                  <span className="mt-auto pt-3">
                    <Kinds contact={c} max={3} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <Group>
            {shown.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => push({ name: "contact", id: c.id })}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left transition hover:bg-paper/60 ${c.id === "ravi" ? "try-pop" : ""}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15.5px] font-semibold text-ink">
                    {c.name}
                    {c.title && <span className="text-[14.5px] font-medium italic">, {c.title}</span>}
                  </span>
                  <span className="mt-0.5 flex items-center gap-2">
                    <span className="truncate text-sm font-medium text-muted">{c.phone}</span>
                    <span className="ml-auto">
                      <Kinds contact={c} />
                    </span>
                  </span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-muted" />
              </button>
            ))}
          </Group>
        )}
        {shown.length > 0 && (
          <p className="pt-4 text-center text-[12.5px] font-medium text-muted">Swipe left to call or email. Press and hold to select.</p>
        )}
      </Scroll>
    </>
  );
}

export function ContactDetailScreen({ id }: { id: string }) {
  const { contacts, say } = useDemo();
  const [menu, setMenu] = useState(false);
  const c = contacts.find((x) => x.id === id);
  if (!c) return null;
  const opens = (what: string) => () => say(`In the app, this opens ${what}.`);
  const menuItem = (label: string, Icon: typeof Mail, text: string, danger = false) => (
    <button
      type="button"
      onClick={() => {
        setMenu(false);
        say(text);
      }}
      className={`flex w-full items-center gap-3.5 px-4 py-3 text-left text-[15.5px] font-bold hover:bg-paper ${danger ? "text-[#d92d20]" : "text-ink"}`}
    >
      <Icon className="size-5.5" />
      {label}
    </button>
  );
  return (
    <div className="relative flex h-full flex-col bg-paper">
      <AppBar
        actions={
          <IconButton label="More options" onClick={() => setMenu((m) => !m)} className="mr-1">
            <EllipsisVertical className="size-5.5" />
          </IconButton>
        }
      />
      {menu && (
        <>
          <button type="button" aria-label="Close menu" className="absolute inset-0 z-10" onClick={() => setMenu(false)} />
          <div className="try-pop absolute top-14 right-3 z-20 w-60 overflow-hidden rounded-2xl border border-line bg-surface py-1 shadow-[0_6px_20px_rgba(11,37,69,0.12)]">
            {menuItem("Save to Phone Contacts", UserPlus, "In the app, this opens your phone’s contacts.")}
            <div className="my-1 h-px bg-line" />
            {menuItem("Move to trash", Trash2, "In the app, this moves the contact to the trash for 30 days.")}
            {menuItem("Delete permanently", Trash2, "In the app, this asks before deleting for good.", true)}
          </div>
        </>
      )}
      <Scroll className="px-5 pt-6 pb-6">
        <IconBadge tone="ink" size={56}>
          <ContactRound className="size-7" />
        </IconBadge>
        <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.5px] text-ink">{c.name}</h3>
        <p className="mt-1 text-sm font-medium text-muted">Scanned from SilenDot on {c.scannedOn}</p>
        <div className="mt-6">
          <Group>
            <DetailRow label="Name" value={c.name} />
            <DetailRow
              label="Primary phone"
              value={c.phone}
              actions={
                <>
                  <ActionChip icon={<Phone className="size-4" />} label="Call" onClick={opens("your dialler")} />
                  <ActionChip icon={<MessageSquareText className="size-4" />} label="WhatsApp" onClick={opens("WhatsApp")} />
                </>
              }
            />
            {c.email && <DetailRow label="Email" value={c.email} actions={<ActionChip icon={<Mail className="size-4" />} label="Email" onClick={opens("your mail app")} />} />}
            {c.title && <DetailRow label="Designation" value={c.title} />}
            {c.company && <DetailRow label="Company name" value={c.company} />}
            {c.address && <DetailRow label="Address" value={c.address} />}
          </Group>
        </div>
      </Scroll>
    </div>
  );
}
