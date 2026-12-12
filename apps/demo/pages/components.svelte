<script lang="ts">
  import Plus from "@lucide/svelte/icons/plus";
  import Settings from "@lucide/svelte/icons/settings";
  import {
    Accordion, Alert, Badge, Button, Card, Checkbox, CheckboxGroup, Combobox, Dialog, DropdownMenu, Field, Input, Pagination,
    RadioGroup, Section, Select, Skeleton, Switch, TableScroll, Tabs, Textarea, toast, Tooltip,
  } from "@kiffcollective/ui";
  import SiteShell from "../client/SiteShell.svelte";

  const countries = [
    { value: "de", label: "Germany" },
    { value: "fr", label: "France" },
    { value: "ie", label: "Ireland" },
    { value: "nl", label: "Netherlands" },
    { value: "pt", label: "Portugal" },
    { value: "se", label: "Sweden", disabled: true },
    { value: "gb", label: "United Kingdom" },
  ];
  const plans = [
    { value: "self", label: "Self-host" },
    { value: "starter", label: "Hosted Starter" },
    { value: "locked", label: "Hosted Team (not yet)", disabled: true },
  ];

  let country = $state("");
  let preset = $state("ie");
  let city = $state("");
  let plan = $state("self");
  let agree = $state(false);
  let notifications = $state(true);
  let networks = $state(["a"]);
  let name = $state("");
  let message = $state("");
  let dialogOpen = $state(false);
  let page = $state(3);
  const tabs = [
    { value: "one", label: "Overview" },
    { value: "two", label: "Details" },
    { value: "three", label: "Disabled", disabled: true },
  ];
  const faqs = [
    { value: "a", title: "First question", content: "Answers open and close. Arrow keys move between questions." },
    { value: "b", title: "Second question", content: "Without scripts these are native details elements." },
  ];
</script>

<SiteShell current="/components">
  <Section narrow>
    <div class="kiff-stack" style="--kiff-stack-gap:var(--kiff-space-6)">
      <div>
        <h1>Components</h1>
        <p class="kiff-text-muted">Every form block and Bits UI part in its states. Tab through them to check focus.</p>
      </div>

      <Card title="Buttons" level={2}>
        <div class="kiff-cluster">
          <Button variant="primary">Primary</Button>
          <Button>Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
          <Button href="/dashboard">Link button</Button>
        </div>
        <div class="kiff-cluster">
          <Button size="sm" variant="primary">Small</Button>
          <Button size="md" variant="primary">Medium</Button>
          <Button size="lg" variant="primary">Large</Button>
          <Button icon aria-label="Add item" variant="primary"><Plus aria-hidden="true" size={18} /></Button>
          <Button icon aria-label="Settings"><Settings aria-hidden="true" size={18} /></Button>
        </div>
      </Card>

      <Card title="Text fields" level={2}>
        <Field label="Name" hint="As it appears on your invoice.">
          <Input bind:value={name} autocomplete="name" />
        </Field>
        <Field label="Email" required error="Enter an email address, like name@example.com.">
          <Input type="email" value="not-an-email" />
        </Field>
        <Field label="Disabled field">
          {#snippet children({ id })}
            <Input {id} disabled value="Cannot edit this" />
          {/snippet}
        </Field>
        <Field label="Message" hint="A few sentences.">
          {#snippet children({ id, describedby })}
            <Textarea {id} bind:value={message} aria-describedby={describedby} />
          {/snippet}
        </Field>
      </Card>

      <Card title="Select and combobox" level={2}>
        <Field label="Country (empty)">
          {#snippet children({ id })}<Select {id} items={countries} bind:value={country} placeholder="Choose a country" />{/snippet}
        </Field>
        <Field label="Country (chosen)" hint="Sweden is disabled.">
          {#snippet children({ id, describedby })}<Select {id} items={countries} bind:value={preset} aria-describedby={describedby} />{/snippet}
        </Field>
        <Field label="Select with an error" error="Choose a country.">
          {#snippet children({ id, describedby, invalid })}
            <Select {id} items={countries} placeholder="Choose a country" aria-describedby={describedby} aria-invalid={invalid} />
          {/snippet}
        </Field>
        <Field label="Disabled select">
          {#snippet children({ id })}<Select {id} items={countries} disabled placeholder="Not available" />{/snippet}
        </Field>
        <Field label="City (combobox)" hint="Type to narrow the list.">
          {#snippet children({ id, describedby })}
            <Combobox {id} items={countries} bind:value={city} placeholder="Search countries…" aria-describedby={describedby} />
          {/snippet}
        </Field>
      </Card>

      <Card title="Checkbox, radio, switch" level={2}>
        <div class="kiff-choices">
          <Checkbox label="I agree to the terms" bind:checked={agree} />
          <Checkbox label="Checked" checked />
          <Checkbox label="Mixed (indeterminate)" indeterminate />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled and checked" disabled checked />
        </div>
        <Checkbox>A label with <strong>markup</strong></Checkbox>
        <CheckboxGroup
          legend="Networks"
          inline
          items={[{ value: "a", label: "First" }, { value: "b", label: "Second" }, { value: "c", label: "Third", disabled: true }]}
          bind:value={networks}
        />
        <RadioGroup legend="Plan" items={plans} bind:value={plan} />
        <div class="kiff-choices">
          <Switch label="Email notifications" bind:checked={notifications} />
          <Switch label="Disabled switch" disabled />
        </div>
        <p class="kiff-hint">Agree: {agree ? "yes" : "no"} · Plan: {plan} · Notifications: {notifications ? "on" : "off"}</p>
      </Card>

      <Card title="Dialog, tooltip, dropdown menu" level={2}>
        <div class="kiff-cluster">
          <Dialog bind:open={dialogOpen} title="Delete project?" description="This cannot be undone." triggerLabel="Open dialog">
            {#snippet footer({ close })}
              <Button onclick={close}>Cancel</Button>
              <Button
                variant="danger"
                onclick={() => {
                  close();
                  toast.show({ title: "Project deleted", variant: "success" });
                }}>Delete</Button>
            {/snippet}
          </Dialog>
          <Tooltip text="Adds a new item">
            {#snippet children(props)}
              <Button {...props} icon aria-label="Add"><Plus aria-hidden="true" size={18} /></Button>
            {/snippet}
          </Tooltip>
          <DropdownMenu
            label="Actions"
            items={[
              { label: "Rename" },
              { label: "Duplicate" },
              { label: "Archive", disabled: true },
              { separator: true },
              { label: "Delete", danger: true, onSelect: () => toast.show({ title: "Deleted", variant: "danger" }) },
            ]}
          />
        </div>
      </Card>

      <Card title="Tabs" level={2}>
        <Tabs items={tabs} label="Example tabs">
          {#snippet panel(item)}<p>Content of the “{item.label}” tab.</p>{/snippet}
        </Tabs>
      </Card>

      <Card title="Toast" level={2}>
        <div class="kiff-cluster">
          <Button onclick={() => toast.show({ title: "Saved", description: "Your changes are saved.", variant: "success" })}>Success</Button>
          <Button onclick={() => toast.show({ title: "Something went wrong", description: "Try again in a moment.", variant: "danger" })}>Danger</Button>
          <Button onclick={() => toast.show({ title: "Heads up", variant: "warning" })}>Warning</Button>
          <Button onclick={() => toast.show({ title: "FYI", description: "Toasts pause while you hover them.", variant: "info" })}>Info</Button>
          <Button onclick={() => toast.show({ title: "Stays until closed", duration: 0 })}>Persistent</Button>
        </div>
      </Card>

      <Card title="Plain table" level={2}>
        <TableScroll label="Monthly figures">
          <table>
            <thead><tr><th>Month</th>{#each ["Posts", "Replies", "Reposts", "Likes", "Follows", "Clicks"] as h (h)}<th>{h}</th>{/each}</tr></thead>
            <tbody><tr><th>November</th>{#each [120, 340, 56, 1204, 88, 432] as n, i (i)}<td>{n} in total</td>{/each}</tr></tbody>
          </table>
        </TableScroll>
      </Card>

      <Card title="Badge and alert" level={2}>
        <div class="kiff-cluster">
          <Badge>Neutral</Badge><Badge variant="accent">Accent</Badge><Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge><Badge variant="danger">Danger</Badge><Badge variant="info">Info</Badge>
        </div>
        <Alert variant="info" title="Information">A neutral note that can be read at any time.</Alert>
        <Alert variant="success" title="Success">The change was saved.</Alert>
        <Alert variant="warning" title="Warning">Check this before you carry on.</Alert>
        <Alert variant="danger" title="Error">That did not work. Nothing was changed.</Alert>
      </Card>

      <Card title="Pagination" level={2}>
        <Pagination {page} pages={12} href={(p) => `/components?page=${p}#pagination`} />
        <div id="pagination" class="kiff-hint">Links only. Page links point to this page.</div>
        <Button size="sm" onclick={() => (page = page === 3 ? 7 : 3)}>Move current page</Button>
      </Card>

      <Card title="Skeleton" level={2}>
        <div class="kiff-stack" style="--kiff-stack-gap:var(--kiff-space-2)">
          <div class="kiff-cluster"><Skeleton circle width="3rem" height="3rem" /><div style="flex:1"><Skeleton width="40%" /><br /><Skeleton width="70%" /></div></div>
          <Skeleton height="6rem" />
        </div>
      </Card>

      <Card title="Accordion" level={2}>
        <Accordion items={faqs} />
      </Card>
    </div>
  </Section>
</SiteShell>
