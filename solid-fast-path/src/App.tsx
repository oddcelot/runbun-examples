import { For, Show, createSignal, createStore } from "solid-js";
import { formatDistanceToNow } from "date-fns";

// On the fast path each file is a data: URL in the page's import map; from
// Bun's dev server (`bun index.html`), an ordinary http: URL.
const fast = import.meta.url.startsWith("data:");

// A clock for the "2 minutes ago" labels, ticking every 15 seconds.
const [now, setNow] = createSignal(Date.now());
setInterval(() => setNow(Date.now()), 15_000);

type Note = { text: string; at: number };

export function App() {
  const [notes, setNotes] = createStore<Note[]>([
    { text: "Open this page with the fast path on", at: Date.now() - 90_000 },
    { text: "Add a note, then edit src/App.tsx", at: Date.now() },
  ]);
  // Reads the clock, so each label updates as it ticks.
  const ago = (at: number) => (
    now(),
    formatDistanceToNow(at, { addSuffix: true })
  );

  return (
    <main>
      <header>
        <h1>Solid 2, no install</h1>
        <p class="how" data-fast={fast ? "" : undefined}>
          {/* The fast path reads the page's files as text and rules out any
              that name Bun's API, even in a string: write "bundled", not the call. */}
          <Show when={fast} fallback={<>Installed and bundled</>}>
            Fast path: no install
          </Show>
        </p>
      </header>

      <ol class="steps">
        <li>
          This page showed before any <code>node_modules</code> existed:{" "}
          <code>solid-js</code>, <code>@solidjs/web</code> and{" "}
          <code>date-fns</code> come from esm.sh through an import map.
        </li>
        <li>
          <code>runbun.json</code> asks for that with{" "}
          <code>"fastPath": true</code>. There is no server: the playground
          compiles each file with Solid's compiler.
        </li>
        <li>
          Edit this file and save: the page is built again. There is no dev
          server, so its state (the notes) starts over.
        </li>
      </ol>

      <section class="card">
        <h2>Notes</h2>
        <ul>
          <For each={notes}>
            {(note) => (
              <li>
                <span>{note.text}</span>
                <time>{ago(note.at)}</time>
              </li>
            )}
          </For>
        </ul>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const input = event.currentTarget.elements.namedItem(
              "note",
            ) as HTMLInputElement;
            const text = input.value.trim();
            if (text)
              setNotes((list) => void list.push({ text, at: Date.now() }));
            input.value = "";
          }}
        >
          <input
            name="note"
            placeholder="A new note"
            aria-label="A new note"
            autocomplete="off"
          />
          <button>Add</button>
        </form>
      </section>
    </main>
  );
}
