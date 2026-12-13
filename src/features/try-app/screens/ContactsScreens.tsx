import { Cake, Clock3, EllipsisVertical, LayoutGrid, ListFilter, Phone, Rows2, Search, Store, Trash2, UserRound, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Contact, ContactKind } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, IconButton, MailFilled, Scroll } from "../components/ui";
import { IdCard, InfoGroup, Initials, SocialChips } from "../components/ContactView";

type Filter = "all" | ContactKind;
type Sort = "recent" | "name";

const FILTERS: { key: Filter; label: string; noun: string; empty: string }[] = [
  { key: "all", label: "All", noun: "saved profiles", empty: "Nothing saved here yet." },
  { key: "individual", label: "Personal", noun: "people", empty: "No personal contacts saved yet." },
  { key: "business", label: "Business", noun: "businesses", empty: "No businesses saved yet." },
];

const detailCount = (c: Contact) =>
  [c.name, c.owner, c.about, c.phone, c.phone2, c.whatsapp, c.email, c.website, c.address].filter((v) => v?.trim()).length;

function MailButton({ contact }: { contact: Contact }) {
  const { say } = useDemo();
  if (!contact.email) return null;
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={`Email ${contact.name}`}
      title="Email"
      onClick={(e) => {
        e.stopPropagation();
        say("In the app, this opens your mail app.");
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.stopPropagation();
          say("In the app, this opens your mail app.");
        }
      }}
      className="grid size-9 place-items-center rounded-full text-ink hover:bg-paper"
    >
      <MailFilled className="size-5" />
    </span>
  );
}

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
  const open = (c: Contact) => () => push({ name: "contact", id: c.id });

  return (
    <>
      <AppBar
        back={false}
        title="Contacts"
        actions={
          <>
            <IconButton label={grid ? "List view" : "Grid view"} onClick={() => setGrid((g) => !g)}>
              {grid ? <Rows2 className="size-5.5" /> : <LayoutGrid className="size-5.5" fill="currentColor" />}
            </IconButton>
            <IconButton label="Trash" onClick={() => say("Trash is empty.")} className="mr-1">
              <Trash2 className="size-5.5" />
            </IconButton>
          </>
        }
      />
      <Scroll className="px-5 pt-5 pb-28">
        <label className="flex items-center gap-3 rounded-[14px] border-[1.5px] border-brand-500/60 bg-surface px-3.5 focus-within:border-2 focus-within:border-brand-500">
          <Search className="size-5.5 shrink-0 text-brand-500" />
          <span className="sr-only">Search contacts</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, email..."
            className="min-w-0 flex-1 bg-transparent py-3.5 text-[15.5px] font-medium text-ink outline-none placeholder:text-muted"
          />
          {q && (
            <IconButton label="Clear search" onClick={() => setQuery("")} className="size-8 text-muted hover:bg-paper">
              <X className="size-5" />
            </IconButton>
          )}
        </label>
        <div className="flex items-center gap-1 pt-4 pb-3">
          <div className="try-scroll flex min-w-0 flex-1 gap-2 overflow-x-auto">
            {FILTERS.map((f) => {
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.key)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition ${
                    on ? "bg-ink text-white" : "bg-surface text-ink ring-1 ring-line hover:ring-ink/30"
                  }`}
                >
                  {f.label} {contacts.filter((c) => f.key === "all" || c.kind === f.key).length}
                </button>
              );
            })}
          </div>
          <IconButton
            label="Sort by name A–Z"
            aria-pressed={sort === "name"}
            onClick={() => {
              setSort("name");
              say("Sorted by name A–Z.");
            }}
            className={`size-8 hover:bg-black/5 ${sort === "name" ? "text-ink" : "text-muted"}`}
          >
            <ListFilter className="size-4.5" />
          </IconButton>
          <IconButton
            label="Sort by recently saved"
            aria-pressed={sort === "recent"}
            onClick={() => {
              setSort("recent");
              say("Sorted by recently saved.");
            }}
            className={`size-8 hover:bg-black/5 ${sort === "recent" ? "text-ink" : "text-muted"}`}
          >
            <Clock3 className="size-4.5" />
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
                  onClick={open(c)}
                  className={`flex h-full w-full flex-col overflow-hidden rounded-[16px] border border-line bg-surface text-left transition hover:shadow-md active:scale-[0.99] ${
                    c.id === "ravi" ? "try-pop" : ""
                  }`}
                >
                  <span className="block px-3.5 pt-3 pb-2.5">
                    <span className="block truncate text-[14.5px] font-bold text-ink">{c.name}</span>
                    <span className="block truncate text-[12px] font-semibold text-brand-500">
                      {c.kind === "business" ? `${detailCount(c)} details` : c.title}
                    </span>
                    {c.phone && (
                      <span className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-muted">
                        <Phone className="size-3.5" />
                        {c.phone}
                      </span>
                    )}
                  </span>
                  <span className="mt-auto flex h-11 items-center bg-paper px-2">
                    <MailButton contact={c} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="overflow-hidden rounded-[20px] bg-surface">
            {shown.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={open(c)}
                className={`mx-4 block w-[calc(100%-2rem)] py-2.5 text-left transition hover:bg-paper/60 ${i > 0 ? "border-t border-line" : ""} ${
                  c.id === "ravi" ? "try-pop" : ""
                }`}
              >
                <span className="block truncate text-[15px] font-semibold text-ink">
                  {c.name}
                  {c.kind === "individual" && c.title && <span className="text-[13.5px] font-medium italic">, {c.title}</span>}
                </span>
                {c.kind === "business" ? (
                  <span className="block text-[13px] font-medium text-muted">{detailCount(c)} details</span>
                ) : (
                  <span className="mt-1 flex items-center">
                    <span className="flex-1 truncate text-[14px] font-medium text-ink">{c.phone}</span>
                    <MailButton contact={c} />
                  </span>
                )}
              </button>
            ))}
          </div>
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
  const business = c.kind === "business";
  const menuItem = (label: string, text: string, danger = false) => (
    <button
      type="button"
      onClick={() => {
        setMenu(false);
        say(text);
      }}
      className={`flex w-full items-center gap-3 px-4 py-3 text-left text-[15px] font-semibold hover:bg-paper ${danger ? "text-[#d92d20]" : "text-ink"}`}
    >
      <Trash2 className="size-5" />
      {label}
    </button>
  );

  return (
    <div className="relative flex h-full flex-col bg-paper">
      <AppBar
        center
        title={business ? "Business" : "Personal"}
        actions={
          <IconButton label="More options" onClick={() => setMenu((m) => !m)} className="mr-1">
            <EllipsisVertical className="size-5.5" />
          </IconButton>
        }
      />
      {menu && (
        <>
          <button type="button" aria-label="Close menu" className="absolute inset-0 z-10" onClick={() => setMenu(false)} />
          <div className="try-pop absolute top-14 right-3 z-20 w-56 overflow-hidden rounded-2xl border border-line bg-surface py-1 shadow-[0_6px_20px_rgba(11,37,69,0.12)]">
            {menuItem("Move to trash", "In the app, this moves the contact to the trash for 30 days.")}
            {menuItem("Delete permanently", "In the app, this asks before deleting for good.", true)}
          </div>
        </>
      )}
      <Scroll className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-4">
          <Initials name={c.name} size={52} />
          <div className="min-w-0">
            <h3 className="text-[21px] leading-tight font-bold tracking-[-0.3px] text-ink">{c.name}</h3>
            {business ? (
              <>
                {c.owner && (
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-muted">
                    <UserRound className="size-3.5" />
                    {c.owner}
                  </p>
                )}
                {c.about && (
                  <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-medium text-muted">
                    <Store className="size-3.5" />
                    {c.about}
                  </p>
                )}
              </>
            ) : (
              c.birthday && (
                <p className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-muted">
                  <Cake className="size-3.5" />
                  {c.birthday}
                </p>
              )
            )}
          </div>
        </div>

        {business ? (
          <InfoGroup
            title="Contact"
            rows={[
              { label: "Primary contact", value: c.phone, actions: ["call"] },
              { label: "Business contact", value: c.phone2, actions: ["call"] },
              { label: "Whatsapp Business number", value: c.whatsapp, actions: ["call"] },
              { label: "Business email", value: c.email, actions: ["mail"] },
            ]}
          />
        ) : (
          <InfoGroup
            title="Personal"
            rows={[
              { label: "Primary contact", value: c.phone, actions: ["call"] },
              { label: "Secondary contact", value: c.phone2, actions: ["call"] },
              { label: "Email", value: c.email, actions: ["mail"] },
            ]}
          />
        )}
        {c.socials && c.socials.length > 0 && <SocialChips socials={c.socials} />}

        <h4 className="pt-5 pb-2 pl-1 font-sans text-[13px] font-semibold text-muted">{business ? "Business" : "Work"}</h4>
        {business ? (
          <IdCard
            title={c.name}
            titleMint
            subtitle={c.owner}
            rows={[
              { icon: "mail", value: c.email },
              { icon: "web", value: c.website },
              { icon: "address", value: c.address },
            ]}
          />
        ) : (
          <IdCard
            kicker={c.company}
            title={c.name}
            subtitle={c.title}
            rows={[
              { icon: "phone", value: c.workPhone },
              { icon: "mail", value: c.workEmail },
            ]}
          />
        )}
        <p className="pt-6 text-center text-[13px] font-medium text-muted">Saved at {c.savedAt}</p>
      </Scroll>
    </div>
  );
}
