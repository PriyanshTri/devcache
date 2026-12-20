import type {
  DashboardStats,
  ItemTypeWithCount,
  ItemWithType,
} from '@/lib/db/items';
import type {
  CollectionWithTypes,
  SidebarCollections,
} from '@/lib/db/collections';

/**
 * Local demo mode.
 *
 * Set NEXT_PUBLIC_DEMO_MODE=true to run DevCache with no database and no
 * third-party secrets: auth is bypassed with a fixed demo user and the
 * dashboard / items / collections / favorites pages render the seed data
 * below instead of querying Prisma.
 *
 * Demo mode is read-only and for local evaluation/screenshots only.
 * Never enable it on a deployed instance — it bypasses authentication.
 */
export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
}

export const demoUser = {
  id: 'demo-user',
  name: 'Priyansh (demo)',
  email: 'demo@devcache.local',
  image: null,
  isPro: true,
};

const TYPES = {
  snippet: { name: 'snippet', icon: 'Code', color: '#f59e0b' },
  prompt: { name: 'prompt', icon: 'Sparkles', color: '#fb923c' },
  command: { name: 'command', icon: 'Terminal', color: '#4ade80' },
  note: { name: 'note', icon: 'StickyNote', color: '#facc15' },
  file: { name: 'file', icon: 'File', color: '#a8a29e' },
  image: { name: 'image', icon: 'Image', color: '#f472b6' },
  link: { name: 'link', icon: 'Link', color: '#2dd4bf' },
} as const;

type DemoItemSeed = {
  id: string;
  title: string;
  description: string;
  content: string | null;
  url?: string | null;
  type: keyof typeof TYPES;
  tags: string[];
  isPinned?: boolean;
  isFavorite?: boolean;
  daysAgo: number;
};

const SEED: DemoItemSeed[] = [
  {
    id: 'demo-1',
    title: 'useDebounce hook (TypeScript)',
    description: 'Generic debounce hook used across the trading UI search boxes.',
    content:
      'export function useDebounce<T>(value: T, delay = 300): T {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const t = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(t);\n  }, [value, delay]);\n  return debounced;\n}',
    type: 'snippet',
    tags: ['react', 'typescript', 'hooks'],
    isPinned: true,
    isFavorite: true,
    daysAgo: 1,
  },
  {
    id: 'demo-2',
    title: 'Code review prompt — React + .NET',
    description: 'Paste a diff, get correctness/perf/a11y issues ranked by severity.',
    content:
      'Review this diff like a senior engineer. Flag correctness bugs first, then performance (re-renders, N+1 queries), then accessibility. Quote the exact line for every finding and suggest the smallest fix.',
    type: 'prompt',
    tags: ['ai', 'code-review'],
    isPinned: true,
    daysAgo: 2,
  },
  {
    id: 'demo-3',
    title: 'Kill whatever is on port 3000',
    description: 'The command I google every single week.',
    content: 'lsof -ti:3000 | xargs kill -9',
    type: 'command',
    tags: ['shell', 'nextjs'],
    isFavorite: true,
    daysAgo: 3,
  },
  {
    id: 'demo-4',
    title: 'ASP.NET Core minimal API + EF Core setup',
    description: 'Boilerplate for a new .NET service with SQL Server.',
    content:
      'var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddDbContext<AppDb>(o =>\n  o.UseSqlServer(builder.Configuration.GetConnectionString("Default")));\nvar app = builder.Build();\napp.MapGet("/health", () => Results.Ok("ok"));\napp.Run();',
    type: 'snippet',
    tags: ['dotnet', 'csharp', 'sql-server'],
    daysAgo: 4,
  },
  {
    id: 'demo-5',
    title: 'OpenFin FDC3 context sharing notes',
    description: 'How intents/context flow between the 50+ trader desktop apps.',
    content:
      'Broadcast instrument context on selection; listeners filter by context type. Always version the context payload — old apps in the fleet break silently otherwise.',
    type: 'note',
    tags: ['openfin', 'fdc3', 'fintech'],
    isFavorite: true,
    daysAgo: 5,
  },
  {
    id: 'demo-6',
    title: 'Git: undo last commit, keep changes',
    description: 'Soft reset cheatsheet.',
    content: 'git reset --soft HEAD~1',
    type: 'command',
    tags: ['git'],
    daysAgo: 6,
  },
  {
    id: 'demo-7',
    title: 'AG Grid → Infragistics migration checklist',
    description: 'What actually moved render time +35%: virtualisation + column defs memoised.',
    content:
      '1. Memoise column definitions\n2. Turn on row virtualisation\n3. Replace cell renderers with formatters where possible\n4. Profile before/after with React DevTools',
    type: 'note',
    tags: ['react', 'performance', 'grids'],
    daysAgo: 7,
  },
  {
    id: 'demo-8',
    title: 'MDN — structuredClone',
    description: 'Deep clone without JSON round-trip hacks.',
    content: null,
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone',
    type: 'link',
    tags: ['javascript', 'reference'],
    daysAgo: 8,
  },
  {
    id: 'demo-9',
    title: 'SQL: find duplicate rows',
    description: 'Window-function dedupe for MS SQL Server.',
    content:
      'SELECT * FROM (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at) AS rn\n  FROM users\n) t WHERE rn > 1;',
    type: 'snippet',
    tags: ['sql-server', 'database'],
    daysAgo: 9,
  },
  {
    id: 'demo-10',
    title: 'Explain-this-error prompt',
    description: 'For cryptic .NET / bundler errors.',
    content:
      'Explain this error in plain language: what it means, the most likely cause in a Next.js + .NET codebase, and the first three things to check. Error: <paste>',
    type: 'prompt',
    tags: ['ai', 'debugging'],
    daysAgo: 10,
  },
];

function toItem(seed: DemoItemSeed): ItemWithType {
  const when = new Date(Date.now() - seed.daysAgo * 24 * 60 * 60 * 1000);
  return {
    id: seed.id,
    title: seed.title,
    description: seed.description,
    content: seed.content,
    url: seed.url ?? null,
    isFavorite: seed.isFavorite ?? false,
    isPinned: seed.isPinned ?? false,
    itemType: TYPES[seed.type],
    tags: seed.tags,
    fileUrl: null,
    fileName: null,
    fileSize: null,
    createdAt: when,
    updatedAt: when,
  };
}

export const demoItems: ItemWithType[] = SEED.map(toItem);

const COLLECTION_SEED: Array<{
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
  itemIds: string[];
  daysAgo: number;
}> = [
  {
    id: 'demo-col-1',
    name: 'Trading UI toolkit',
    description: 'Hooks, grid notes and FDC3 references for the desktop apps.',
    isFavorite: true,
    itemIds: ['demo-1', 'demo-5', 'demo-7'],
    daysAgo: 1,
  },
  {
    id: 'demo-col-2',
    name: 'Daily commands',
    description: 'Shell and git one-liners I reach for every week.',
    isFavorite: false,
    itemIds: ['demo-3', 'demo-6'],
    daysAgo: 3,
  },
  {
    id: 'demo-col-3',
    name: 'AI prompts that work',
    description: 'Review and debugging prompts, kept honest.',
    isFavorite: true,
    itemIds: ['demo-2', 'demo-10'],
    daysAgo: 2,
  },
  {
    id: 'demo-col-4',
    name: '.NET + SQL Server',
    description: 'Service boilerplate and queries.',
    isFavorite: false,
    itemIds: ['demo-4', 'demo-9'],
    daysAgo: 4,
  },
];

function collectionTypes(itemIds: string[]) {
  const counts = new Map<string, { name: string; icon: string; color: string; count: number }>();
  for (const id of itemIds) {
    const item = demoItems.find((i) => i.id === id);
    if (!item) continue;
    const key = item.itemType.name;
    const existing = counts.get(key);
    if (existing) existing.count += 1;
    else counts.set(key, { ...item.itemType, count: 1 });
  }
  return [...counts.values()];
}

export const demoCollections: CollectionWithTypes[] = COLLECTION_SEED.map((c) => {
  const when = new Date(Date.now() - c.daysAgo * 24 * 60 * 60 * 1000);
  const itemTypes = collectionTypes(c.itemIds);
  return {
    id: c.id,
    name: c.name,
    description: c.description,
    isFavorite: c.isFavorite,
    itemCount: c.itemIds.length,
    itemTypes,
    dominantColor: itemTypes[0]?.color ?? null,
    createdAt: when,
    updatedAt: when,
  };
});

export const demoStats: DashboardStats = {
  totalItems: demoItems.length,
  totalCollections: demoCollections.length,
  favoriteItems: demoItems.filter((i) => i.isFavorite).length,
  favoriteCollections: demoCollections.filter((c) => c.isFavorite).length,
};

export const demoItemTypesWithCounts: ItemTypeWithCount[] = Object.values(TYPES).map(
  (type) => ({
    ...type,
    count: demoItems.filter((i) => i.itemType.name === type.name).length,
  })
);

export const demoSidebarCollections: SidebarCollections = {
  favorites: demoCollections
    .filter((c) => c.isFavorite)
    .map((c) => ({
      id: c.id,
      name: c.name,
      itemCount: c.itemCount,
      isFavorite: c.isFavorite,
      dominantColor: c.dominantColor,
    })),
  recents: demoCollections
    .filter((c) => !c.isFavorite)
    .map((c) => ({
      id: c.id,
      name: c.name,
      itemCount: c.itemCount,
      isFavorite: c.isFavorite,
      dominantColor: c.dominantColor,
    })),
};
