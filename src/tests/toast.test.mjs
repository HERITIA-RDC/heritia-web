import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const toastSource = await readFile(
  new URL("../shared/components/feedback/Toast/Toast.tsx", import.meta.url),
  "utf8",
);
const providerSource = await readFile(
  new URL("../shared/components/feedback/Toast/ToastProvider.tsx", import.meta.url),
  "utf8",
);
const navbarSource = await readFile(
  new URL("../shared/components/navigation/Navbar/NavbarRight.tsx", import.meta.url),
  "utf8",
);
const panelSource = await readFile(
  new URL(
    "../shared/components/navigation/Navbar/Notifications/NotificationPanel.tsx",
    import.meta.url,
  ),
  "utf8",
);

test("les quatre variantes utilisent uniquement un fond et une bordure sobres", () => {
  for (const token of [
    "border-emerald-200 bg-emerald-50/95",
    "border-red-200 bg-red-50/95",
    "border-amber-200 bg-amber-50/95",
    "border-slate-200 bg-slate-50/95",
  ]) {
    assert.match(toastSource, new RegExp(token.replace("/", "\\/")));
  }

  assert.doesNotMatch(toastSource, /lucide-react|shadow-|toast-progress|left-0/);
  assert.match(toastSource, />×<\/span>/);
});

test("la pile apparaît du haut vers le bas, respecte le mouvement réduit et place le plus récent en premier", () => {
  assert.match(toastSource, /duration-\[340ms\]/);
  assert.match(toastSource, /Math\.min\(order, 3\) \* 80/);
  assert.match(toastSource, /motion-reduce:transition-none/);
  assert.match(toastSource, /-translate-y-2\.5 opacity-0/);
  assert.match(
    providerSource,
    /const orderedOpenToasts = \[newToast, \.\.\.openToasts\]/,
  );
  assert.match(providerSource, /visible=\{!closingIds\.has\(item\.id\)\}/);
  assert.match(providerSource, /order=\{index\}/);
  assert.match(providerSource, /top-\[calc\(var\(--heritia-navbar-height,0px\)\+1rem\)\]/);
});

test("les fermetures automatiques et manuelles partagent la sortie animée avec déduplication", () => {
  assert.match(providerSource, /window\.setTimeout\(\(\) => dismiss\(id\), duration\)/);
  assert.match(providerSource, /onClose=\{\(\) => dismiss\(item\.id\)\}/);
  assert.match(providerSource, /item\.title === options\.title/);
  assert.match(providerSource, /error: 6000/);
});

test("le panneau persistant reste distinct des messages temporaires", () => {
  assert.doesNotMatch(navbarSource, /useToast/);
  assert.match(navbarSource, /NotificationPanel/);
  assert.match(panelSource, /<EmptyState/);
  assert.match(panelSource, /Aucune notification/);
});
