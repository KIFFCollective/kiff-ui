<script lang="ts">
  import LayoutDashboard from "@lucide/svelte/icons/layout-dashboard";
  import Table2 from "@lucide/svelte/icons/folder";
  import House from "@lucide/svelte/icons/house";
  import Palette from "@lucide/svelte/icons/palette";
  import Layers from "@lucide/svelte/icons/layers";
  import CreditCard from "@lucide/svelte/icons/credit-card";
  import Users from "@lucide/svelte/icons/users";
  import Server from "@lucide/svelte/icons/server";
  import Gauge from "@lucide/svelte/icons/gauge";
  import Rocket from "@lucide/svelte/icons/rocket";
  import { Badge, Button, Card, DashboardLayout, DropdownMenu, PageHeader, StatCard, ThemeToggle } from "@kiffcollective/ui";
  import { DataTable, type Column } from "@kiffcollective/ui/table";
  import { BarChart, LineChart } from "@kiffcollective/ui/charts";
  import Brand from "../client/Brand.svelte";
  import type { Props } from "./dashboard.server.ts";
  import type { Project } from "../server/sample-data.ts";

  let { rows, total, table, requestSeries, statuses }: Props = $props();

  const groups = [
    {
      label: "Workspace",
      items: [
        { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
        { href: "/dashboard#data-table", label: "Projects", icon: Table2 },
      ],
    },
    {
      label: "Kit demo",
      collapsible: true,
      items: [
        { href: "/", label: "Home", icon: House },
        { href: "/pricing", label: "Pricing", icon: CreditCard },
        { href: "/components", label: "Components", icon: Layers },
        { href: "/tokens", label: "Tokens", icon: Palette },
      ],
    },
  ];

  const columns: Column<Project>[] = [
    { key: "name", label: "Project", sortable: true, rowHeader: true },
    { key: "status", label: "Status", sortable: true, cell: status },
    { key: "owner", label: "Owner", sortable: true },
    { key: "region", label: "Region", sortable: true },
    { key: "requests", label: "Requests", sortable: true, align: "end", cell: requests },
    { key: "updated", label: "Updated", sortable: true },
  ];

  const statusVariant = { Active: "success", Paused: "warning", Failing: "danger", Archived: "neutral" } as const;
</script>

{#snippet status(row: Project)}
  <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
{/snippet}
{#snippet requests(row: Project)}
  {row.requests.toLocaleString("en-GB")}
{/snippet}

<DashboardLayout {groups} current="/dashboard">
  {#snippet brand()}<Brand />{/snippet}
  {#snippet actions()}
    <ThemeToggle />
    <DropdownMenu
      label="Account"
      variant="ghost"
      items={[{ label: "Profile", href: "/dashboard" }, { label: "Settings", href: "/dashboard" }, { separator: true }, { label: "Sign out", href: "/" }]}
    />
  {/snippet}

  {#snippet sidebarFooter({ rail })}
    {#if !rail}<Button variant="ghost" href="/signin">Sign out</Button>{/if}
  {/snippet}

  <PageHeader
    title="Overview"
    description="A sample dashboard. The numbers are made up."
    breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dashboard" }]}
  >
    {#snippet actions()}
      <Button href="/dashboard#data-table">Jump to projects</Button>
      <Button variant="primary" href="/components">New project</Button>
    {/snippet}
  </PageHeader>

  <div class="kiff-stat-grid">
    <StatCard label="Requests" value="1.28M" change="+12.5%" trend="up" hint="vs last month" icon={Gauge} />
    <StatCard label="Active projects" value="119" change="+4" trend="up" hint="this week" icon={Rocket} />
    <StatCard label="Error rate" value="0.42%" change="-0.08%" trend="up" hint="lower is better" icon={Server} />
    <StatCard label="Members" value="26" change="0" trend="flat" hint="no change" icon={Users} />
  </div>

  <div class="kiff-grid" style="--kiff-grid-min:min(100%,24rem)">
    <Card title="Requests over time" description="Thousands per day, last 30 days" level={2}>
      <LineChart data={requestSeries} x="day" y={["total", "cached"]} label="Requests per day over 30 days, total and cached" yLabel="Requests (thousands)" formatY={(v) => `${v}k`} />
    </Card>
    <Card title="Projects by status" description="All 200 projects" level={2}>
      <BarChart data={statuses} x="status" y="projects" label="Number of projects by status" yLabel="Projects" />
    </Card>
  </div>

  <section id="data-table" aria-labelledby="projects-h">
    <h2 id="projects-h" style="font-size:var(--kiff-text-lg);margin-block-end:var(--kiff-space-3)">Projects</h2>
    <DataTable
      caption="Projects, 200 in total. Column headers are links that sort the table."
      {columns}
      {rows}
      {total}
      sort={table.sort}
      dir={table.dir}
      q={table.q}
      page={table.page}
      size={table.size}
      baseHref="/dashboard"
      hash="data-table"
      defaults={{ defaultSort: "name", defaultDir: "asc", defaultSize: 10 }}
      sizes={[10, 25, 50]}
      rowKey={(r) => r.id}
      searchLabel="Search projects"
    />
  </section>
</DashboardLayout>
