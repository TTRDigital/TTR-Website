import { test } from "node:test";
import assert from "node:assert/strict";
import { HELD, LATE_MS, earlyFormScript, takeOverForm } from "../lib/early-form.ts";

const LATE = "Please call us.";

/** The smallest form: one field and the line under the button. */
function makeForm(ours = true) {
  const note = { textContent: "", shown: 0, scrollIntoView: () => note.shown++ };
  return { note, isConnected: true, hasAttribute: () => ours, getAttribute: () => LATE, querySelector: () => note };
}

/** Runs the inline script on a page of its own. press() tells whether the press went on to the form's own handler. */
function page(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const on = {};
  globalThis.window = {};
  new Function("window", "document", earlyFormScript)(globalThis.window, { addEventListener: (type, f) => (on[type] = f) });
  return {
    type: (form) => on.input({ target: { form } }),
    press(form) {
      let through = true;
      on.submit({ target: form, preventDefault: () => (through = false), stopImmediatePropagation() {} });
      return through;
    },
  };
}

test("a press before the form is ready is held once, and handed over when it is", (t) => {
  const p = page(t);
  const form = makeForm();
  assert.equal(p.press(form), false);
  assert.equal(p.press(form), false);
  assert.equal(form.note.textContent, HELD);
  assert.equal(form.note.shown, 1);
  assert.deepEqual(takeOverForm(form), { used: form, held: true });
  assert.equal(form.note.textContent, "");
  t.mock.timers.tick(LATE_MS);
  assert.equal(form.note.textContent, "");
  assert.equal(p.press(form), true);
  assert.equal(takeOverForm(form), null);
});

test("a visitor who waits too long is asked to call, and the press still counts", (t) => {
  const p = page(t);
  const form = makeForm();
  p.press(form);
  t.mock.timers.tick(LATE_MS);
  assert.equal(form.note.textContent, LATE);
  assert.deepEqual(takeOverForm(form), { used: form, held: true });
  assert.equal(form.note.textContent, "");
});

test("typing alone hands over the words and no press", (t) => {
  const p = page(t);
  const form = makeForm();
  p.type(form);
  assert.deepEqual(takeOverForm(form), { used: form, held: false });
});

test("a form nobody used, and other forms, are left alone", (t) => {
  const p = page(t);
  assert.equal(takeOverForm(makeForm()), null);
  assert.equal(p.press(makeForm(false)), true);
  assert.equal(takeOverForm(makeForm()), null);
});

test("a page drawn anew: the new form gets the old one's words and press", (t) => {
  const p = page(t);
  const old = makeForm();
  p.type(old);
  p.press(old);
  old.isConnected = false;
  const form = makeForm();
  assert.deepEqual(takeOverForm(form), { used: old, held: true });
  t.mock.timers.tick(LATE_MS);
  assert.equal(form.note.textContent, "");
});
