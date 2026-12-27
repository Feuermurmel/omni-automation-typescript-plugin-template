import * as esbuild from "esbuild";

// Plugin metadata.
// See: https://www.omni-automation.com/plugins/simple.html
const metadata = {
  type: "action",
  targets: ["omnigraffle"],
  author: "Otto Automator",
  identifier: "ch.feuermurmel.ts-sample-plug-in",
  version: "1.0",
  label: "Typescript Plug-In",
  shortLabel: "TypeScript Plug-In",
  paletteLabel: "TypeScript Plug-In",
  image: "sparkles",
};

// Output file name. The file name suffix defined which application a
// plugin is meant for.
// See: https://www.omni-automation.com/plugins/installation.html
let outfile = "dist/ts-sample-plug-in.omnigrafflejs";

const options = {
  entryPoints: ["src/main.ts"],
  outfile: outfile,
  bundle: true,
  format: "cjs",
  // Don't make any browser APIs available.
  platform: "neutral",
  target: "ES2020",
  // Place the plugin metadata at the top of the generated JavaScript file,
  // where it is expected by Omni applications.
  banner: { js: `/*${JSON.stringify(metadata, null, 2)}*/\nvar PLUGIN_ACTION;` },
  // Omni automation plugins are expected to provide their PlugIn.Action
  // instance as the result of the last statement in the plugin JavaScript
  // file. To make this work with a bundler, the implementation assigns
  // a global variable which is then read by this statement appended to
  // the generated JavaScript file.
  footer: { js: "PLUGIN_ACTION;" },
};

if (process.argv.includes("--watch")) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
