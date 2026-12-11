# Mail · Android Web advertising prototype

Interactive mobile-browser prototype, separate from the [Android application](https://afinarus.github.io/vk-advertising-android-app/). Uses the same presentation layout as the app demo: scenario panel, Before/Proposed comparison and a mobile viewport. The mail interface retains the original saved Mail stylesheet unchanged. Browser chrome identifies the web experience.

Serve this directory over HTTP. GitHub Pages serves the root of `master`. No build, external assets, analytics, backend or account connection is required. `index.html` holds presentation controls; `mail.html` embeds the original mobile web interface. Communication accepts only same-origin messages from the known frame/parent.

## Proposed scenarios

1. A targeted, dismissible mascot with a tap-to-open offer sheet. A mock segment controls eligibility. It stays above the bottom toolbar in a reserved area, hides during reading/search/composition and when another list ad is visible. Dismissal suppresses it until the demo is explicitly reset or the comparison changes.
2. A new native insertion after the sixth message.
3. Replace the entry overlay with a native insertion after the third message.
4. Let the top billboard scroll with the message list instead of remaining pinned.

Scenarios 2 and 3 are distinct experiments. The combined view uses one insertion after message six and removes the entry overlay; it does not stack a second insertion after message three. The replacement variant can be explored on its own. Positions and frequency are conceptual demonstration parameters, not assertions about production configuration. The present-state view models the top billboard and entry overlay.

Share a specific scenario with `?scenario=mascot&variant=after`. Other scenarios: `all`, `infeed`, `overlay`, `unstick`. Variants: `before`, `after`.

All messages, names and ads are fictional. Targeting uses a manual demonstration segment and never examines email contents. Composing a message and advertising CTAs are simulated and do not send mail, install software, make purchases or navigate to retailers. No confidential source documents, original screenshots, campaign identifiers, audience statistics or financial projections are included.
