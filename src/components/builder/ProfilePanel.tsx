import type { Dispatch, SetStateAction } from "react";
import type { Profile, Project } from "../../types";
import { Group, ImageField, TextInput } from "./ui";

interface Props {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
}

export function ProfilePanel({ project, setProject }: Props) {
  const p = project.profile;
  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => setProject((cur) => ({ ...cur, profile: { ...cur.profile, [k]: v } }));
  return (
    <div>
      <Group title="Identity" hint="Used in the hero, navigation, footer and page title.">
        <TextInput label="Name" value={p.name} onChange={(v) => set("name", v)} placeholder="Your name" />
        <TextInput label="Role / headline" value={p.role} onChange={(v) => set("role", v)} placeholder="Product Designer" />
        <TextInput label="Tagline" area rows={3} value={p.tagline} onChange={(v) => set("tagline", v)} placeholder="One sentence about what you do" />
        <ImageField label="Portrait / logo" value={p.avatar} onChange={(v) => set("avatar", v)} />
      </Group>
      <Group title="Contact">
        <TextInput label="Email" type="email" value={p.email} onChange={(v) => set("email", v)} placeholder="you@example.com" />
        <TextInput label="Location" value={p.location} onChange={(v) => set("location", v)} placeholder="City, Country" />
      </Group>
      <div className="px-5 py-5 text-[12.5px] leading-relaxed text-black/45">
        Tip: change the buttons and badge of your hero in <b className="font-medium text-black/70">Sections → Hero</b>.
      </div>
    </div>
  );
}
