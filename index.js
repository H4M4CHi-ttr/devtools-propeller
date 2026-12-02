const rotorFrames = [
  ["", "  ========o========", "          |"],
  ["            .====", "        .-o-", "    ==='  |"],
  ["          /", "          o", "          /"],
  ["    ====.", "         -o-.", "          |  '==="],
];

const penguin = [
  "          |",
  "        .-^-.",
  "       /_____\\",
  "      / o   o \\",
  "     |    v    |",
  "   .-|  .---.  |-.",
  "   \\_| (     ) |_/",
  "      \\ '---' /",
  "       `-._.-'",
  "       _/   \\_",
].join("\n");

const frames = rotorFrames.map((rotor) => "\n" + rotor.join("\n") + "\n" + penguin + "\n");
let stopActive;

/** Start the propeller with an optional message above it. Returns a cleanup function. */
export function startPropeller({ message = "" } = {}) {
  if (stopActive) return stopActive;

  // Keep comment delimiters inert if the DOM is serialized back to HTML.
  const label = message.replace(/<!--|--!?>/g, (delimiter) => delimiter.replaceAll("-", "‐"));
  const animation = label ? frames.map((frame) => "\n" + label + frame) : frames;

  let frame = 0;
  let timer;
  const comment = document.createComment(animation[frame]);
  document.insertBefore(comment, document.documentElement);

  function tick() {
    frame = (frame + 1) % animation.length;
    comment.data = animation[frame];
  }

  function syncVisibility() {
    clearInterval(timer);
    if (!document.hidden) timer = setInterval(tick, 80);
  }

  function stop() {
    if (stopActive !== stop) return;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", syncVisibility);
    comment.remove();
    stopActive = undefined;
  }

  stopActive = stop;
  document.addEventListener("visibilitychange", syncVisibility);
  syncVisibility();
  return stop;
}
