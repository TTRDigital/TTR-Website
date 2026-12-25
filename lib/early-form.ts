/**
 * A press on the lead form's button before the page's scripts have loaded used to be the browser's own: the page opened
 * again with everything the visitor typed in its address, and nothing was sent. This small inline script (in the page's
 * HTML, so it runs at once) holds such a press and says so under the button. Once the form is ready, LeadForm calls
 * takeOverForm and sends the request. After 15 seconds the line asks the visitor to call instead (the form's
 * data-late), because the scripts may never come.
 *
 * It also remembers the form that was typed in: when a browser's translator changed the page first, React draws the page
 * anew with an empty form, and the words have to be fetched from the old one.
 */

export const HELD = "Sending your request. Please keep this page open.";
export const LATE_MS = 15000;

/** `live`: React handles the form. `held`: the timer of a press that waits. */
type EarlyForm = HTMLFormElement & { live?: boolean; held?: number };
type EarlyWindow = Window & { __ttrEarlyForm?: EarlyForm };

export const earlyFormScript = `(function(){function early(e){var f=e.target.form||e.target;return !f.live&&f.hasAttribute("data-late")&&(window.__ttrEarlyForm=f)}document.addEventListener("input",early,true);document.addEventListener("submit",function(e){var f=early(e);if(!f)return;e.preventDefault();e.stopImmediatePropagation();if(f.held)return;var n=f.querySelector("[data-early-note]");n.textContent=${JSON.stringify(HELD)};n.scrollIntoView({block:"center"});f.held=setTimeout(function(){n.textContent=f.getAttribute("data-late")},${LATE_MS})},true)})();`;

/**
 * Called once React handles the form: from now on a press is its own. Returns the form that the visitor had already
 * used (this one, or the one it replaced) and whether a press waits on it, or null if nobody had used it.
 */
export function takeOverForm(form: HTMLFormElement) {
  const w = window as EarlyWindow;
  (form as EarlyForm).live = true;
  const used = w.__ttrEarlyForm;
  delete w.__ttrEarlyForm;
  if (!used || (used !== form && used.isConnected)) return null;
  clearTimeout(used.held);
  form.querySelector("[data-early-note]")!.textContent = "";
  return { used, held: !!used.held };
}
