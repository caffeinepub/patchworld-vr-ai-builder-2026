import type { Block } from "./blocks";

function blockRef(b: Block): string {
  return `<strong>${b.name}</strong> <span style="opacity:0.6">(${b.category})</span>`;
}

export function generateAIResponse(prompt: string, blocks: Block[]): string {
  const p = prompt.toLowerCase();

  const relevant = blocks
    .filter((b) => {
      const inName = b.name
        .toLowerCase()
        .split(" ")
        .some((w) => p.includes(w) && w.length > 3);
      const inCat = p.includes(b.category.toLowerCase());
      const inDesc = b.desc
        .toLowerCase()
        .split(" ")
        .some((w) => w.length > 5 && p.includes(w));
      return inName || inCat || inDesc;
    })
    .slice(0, 6);

  if (p.match(/drum|percussion|beat machine|step sequencer/)) {
    const picks = blocks.filter((b) =>
      [
        "Drum Machine",
        "Sampler",
        "Metronome",
        "Mixer",
        "Delay",
        "Audio Analyzer",
      ].includes(b.name),
    );
    return buildResponse(
      "Drum Machine / Beat Maker",
      "\u{1F941}",
      picks,
      [
        "Connect <strong>Metronome</strong> clock output \u2192 <strong>Drum Machine</strong> to sync BPM",
        "Route each drum channel from <strong>Drum Machine</strong> \u2192 <strong>Mixer</strong> for blend control",
        "Add <strong>Delay</strong> on the mix bus for a rolling echo effect",
        "Tap <strong>Audio Analyzer</strong> beat output to drive <strong>Particles</strong> visual bursts",
      ],
      "Drum Machine (Advanced) is your powerhouse \u2014 feed it custom samples via Sampler for unique sounds.",
    );
  }

  if (p.match(/music|instrument|melody|chord|synth|piano|keyboard/)) {
    const picks = blocks.filter((b) =>
      ["Oscillator", "Envelope", "Filter", "Reverb", "Mixer", "Piano"].includes(
        b.name,
      ),
    );
    return buildResponse(
      "Musical Instrument",
      "\u{1F3B9}",
      picks,
      [
        "<strong>Oscillator</strong> \u2192 <strong>Envelope</strong> \u2192 <strong>Filter</strong> \u2192 <strong>Mixer</strong> is your core signal chain",
        "Add <strong>Reverb</strong> after Mixer for beautiful spaciousness",
        "Use <strong>Piano</strong> (Interfaces) to trigger notes with touch in VR",
        "Layer 3 Oscillators with different waveforms into Mixer for a fat, lush pad",
      ],
      "Connect Piano output \u2192 Oscillator pitch input for a fully playable VR instrument.",
    );
  }

  if (p.match(/light show|visual|glow|neon|laser|beam|rave|color/)) {
    const picks = blocks.filter((b) =>
      [
        "Particles",
        "Vfx",
        "Laser",
        "Glow",
        "Bloom",
        "Magic Spotlight",
        "Audio Analyzer",
      ].includes(b.name),
    );
    return buildResponse(
      "Light Show / Visual Experience",
      "\u2728",
      picks,
      [
        "<strong>Audio Analyzer</strong> beat output \u2192 <strong>Particles</strong> intensity for reactive bursts",
        "<strong>Timer</strong> \u2192 <strong>Magic Spotlight</strong> color for rhythmic color-chase",
        "<strong>Laser</strong> + <strong>Trail</strong> combo creates stunning sweeping light beams",
        "Enable <strong>Bloom</strong> post-process last \u2014 it transforms every glowing element",
      ],
      "Bloom (Visual, Advanced) is the secret sauce \u2014 enable it after placing all other visuals.",
    );
  }

  if (p.match(/fly|floating|hover|levitat|zero.?g|weightless/)) {
    const picks = blocks.filter((b) =>
      [
        "Field",
        "Rigidbody",
        "Set Position",
        "Gravity",
        "Tween",
        "Shake",
      ].includes(b.name),
    );
    return buildResponse(
      "Flying / Floating Mechanics",
      "\u{1F680}",
      picks,
      [
        "<strong>Field</strong> with upward force direction \u2192 <strong>Rigidbody</strong> = levitation physics",
        "Set <strong>Gravity</strong> to 0 on the object to negate default fall",
        "<strong>Tween</strong> the Y position for a smooth hover oscillation",
        "Add <strong>Shake</strong> for slight vibration that makes hovering feel alive",
      ],
      "Field (Motion, Advanced) lets you shape any gravitational field \u2014 try radial attraction for orbits.",
    );
  }

  if (p.match(/game|score|enemy|level|spawn|health|lives/)) {
    const picks = blocks.filter((b) =>
      [
        "Trigger Zone",
        "Score Tracker",
        "Spawn Point",
        "Health System",
        "Game Over",
        "Round Timer",
      ].includes(b.name),
    );
    return buildResponse(
      "Game with Scoring and Enemies",
      "\u{1F3AE}",
      picks,
      [
        "<strong>Trigger Zone</strong> detects player entry \u2192 <strong>Score Tracker</strong> adds points",
        "<strong>Round Timer</strong> counts down \u2192 fires <strong>Game Over</strong> on zero",
        "<strong>Spawn Point</strong> generates enemies on a <strong>Timer</strong> interval",
        "<strong>Health System</strong> (Advanced) \u2192 <strong>Game Over</strong> when HP hits 0",
      ],
      "Wire Spawn Point spawn-rate to Score Tracker output \u2014 difficulty increases as score rises!",
    );
  }

  if (p.match(/physics|gravity|bounce|collision|rigid|spring|ragdoll/)) {
    const picks = blocks.filter((b) =>
      ["Field", "Rigidbody", "Collider", "Spring", "Joint", "Ragdoll"].includes(
        b.name,
      ),
    );
    return buildResponse(
      "Physics Simulation",
      "\u2699\uFE0F",
      picks,
      [
        "Add <strong>Rigidbody</strong> + <strong>Collider</strong> to every interactive object",
        "<strong>Field</strong> (custom gravity) \u2192 <strong>Rigidbody</strong> drives per-object gravity",
        "<strong>Spring</strong> connects objects with bouncy, elastic physics",
        "<strong>Ragdoll</strong> (Advanced) is perfect for dramatic character collapse",
      ],
      "Combine Spring + Joint for chain or rope-like physics without the Rope block!",
    );
  }

  if (p.match(/ar|passthrough|mixed.?reality|real.?world|mxr/)) {
    const picks = blocks.filter((b) =>
      ["Ar Window", "Passthrough", "Vr Window", "Raycast", "Hologram"].includes(
        b.name,
      ),
    );
    return buildResponse(
      "AR / Mixed Reality Experience",
      "\u{1F97D}",
      picks,
      [
        "Enable <strong>Passthrough</strong> as the base layer for full mixed reality",
        "<strong>Ar Window</strong> creates a floating portal into the real world",
        "<strong>Raycast</strong> (Motion) lets virtual objects land on real-world surfaces",
        "<strong>Hologram</strong> (Advanced) projects scan-line holograms over physical objects",
      ],
      "Trigger Zone + Ar Window = users step into AR zones as they physically walk around!",
    );
  }

  if (p.match(/interface|ui|control|panel|dashboard|hud/)) {
    const picks = blocks.filter((b) =>
      ["Button", "Slider", "Knob", "XY Pad", "Color Picker", "Fader"].includes(
        b.name,
      ),
    );
    return buildResponse(
      "Interactive Control Interface",
      "\u{1F39B}\uFE0F",
      picks,
      [
        "<strong>Slider</strong> \u2192 any audio or visual parameter for live VR tweaking",
        "<strong>Knob</strong> is perfect for synth cutoff, reverb, or FX amount",
        "<strong>XY Pad</strong> (Advanced) controls 2 parameters at once",
        "<strong>Color Picker</strong> \u2192 Particles/Glow color input for live color mixing",
      ],
      "XY Pad is the most expressive controller \u2014 try X=pitch, Y=filter cutoff for a theremin feel!",
    );
  }

  if (relevant.length >= 3) {
    const blockLines = relevant
      .map((b) => `\u2022 ${blockRef(b)} \u2014 ${b.desc}`)
      .join("<br>");
    return `\u{1F916} <strong>For "${prompt}" \u2014 here's what I'd reach for:</strong><br><br>${blockLines}<br><br><strong>Quick-start approach:</strong><br>1. Start with the Basic blocks to get something working fast<br>2. Layer in Advanced blocks for depth and complexity<br>3. Connect outputs to inputs \u2014 experiment freely, nothing breaks!<br><br>\u{1F4A1} Try a more specific prompt like <em>"build a flying synth with light show"</em> for full step-by-step patching guides!`;
  }

  return `\u{1F30D} <strong>Here's a solid starting point for "${prompt}":</strong><br><br>\u2022 <strong>Timer</strong> (Logic) \u2014 rhythmic trigger engine for everything<br>\u2022 <strong>Oscillator</strong> (Audio) \u2014 generates your audio signal<br>\u2022 <strong>Particles</strong> (Visual) \u2014 adds visual flair to any creation<br>\u2022 <strong>Trigger Zone</strong> (Gameplay) \u2014 detects player interaction<br><br><strong>Universal patch recipe:</strong><br>Timer \u2192 Trigger Zone \u2192 Oscillator + Particles<br><br>\u{1F4A1} Ask me about: <em>drum machine</em>, <em>light show</em>, <em>flying game</em>, <em>music instrument</em>, or <em>AR experience</em> for specialized blueprints!`;
}

function buildResponse(
  title: string,
  emoji: string,
  blocks: Block[],
  steps: string[],
  tip: string,
): string {
  const blockList = blocks
    .map((b) => `\u2022 ${blockRef(b)} \u2014 ${b.desc}`)
    .join("<br>");
  const stepList = steps.map((s, i) => `${i + 1}. ${s}`).join("<br>");
  return `${emoji} <strong>${title}</strong><br><br><strong>Key blocks:</strong><br>${blockList}<br><br><strong>Patching steps:</strong><br>${stepList}<br><br>\u{1F4A1} <em>Pro tip: ${tip}</em>`;
}
