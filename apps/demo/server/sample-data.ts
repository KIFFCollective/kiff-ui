// A fixed sample dataset for the demo: 200 projects, made the same way every time.
// A real app would read these rows from a database. See pages/dashboard.server.ts.

export type Project = {
  id: number;
  name: string;
  owner: string;
  region: string;
  status: "Active" | "Paused" | "Failing" | "Archived";
  requests: number;
  updated: string;
};

// A tiny seeded random generator (mulberry32), so the data never changes between runs.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const adjectives = [
  "amber",
  "brisk",
  "calm",
  "daring",
  "eager",
  "fuzzy",
  "gentle",
  "hazy",
  "ivory",
  "jolly",
  "keen",
  "lucid",
  "mellow",
  "nimble",
  "oaken",
  "plucky",
  "quiet",
  "rapid",
  "sunny",
  "tidy",
];
const nouns = [
  "badger",
  "beacon",
  "canyon",
  "comet",
  "delta",
  "ember",
  "falcon",
  "garden",
  "harbor",
  "island",
  "juniper",
  "kestrel",
  "lantern",
  "meadow",
  "nebula",
  "orchard",
  "pebble",
  "quartz",
  "river",
  "summit",
];
const owners = [
  "Avery",
  "Blake",
  "Casey",
  "Drew",
  "Emery",
  "Finley",
  "Harper",
  "Jordan",
  "Kai",
  "Morgan",
  "Quinn",
  "Riley",
];
const regions = ["eu-west", "eu-central", "us-east", "us-west", "ap-south"];
const statuses: Project["status"][] = [
  "Active",
  "Active",
  "Active",
  "Paused",
  "Failing",
  "Archived",
];

function build(): Project[] {
  const random = seeded(2026);
  const pick = <T>(list: readonly T[]): T => list[Math.floor(random() * list.length)];
  const names = new Set<string>();
  const rows: Project[] = [];
  while (rows.length < 200) {
    const name = `${pick(adjectives)}-${pick(nouns)}`;
    if (names.has(name)) continue;
    names.add(name);
    const day = Math.floor(random() * 90);
    rows.push({
      id: rows.length + 1,
      name,
      owner: pick(owners),
      region: pick(regions),
      status: pick(statuses),
      requests: Math.floor(random() ** 3 * 2_000_000),
      updated: new Date(Date.UTC(2026, 10, 30) - day * 86_400_000).toISOString().slice(0, 10),
    });
  }
  return rows;
}

export const PROJECTS: readonly Project[] = build();
