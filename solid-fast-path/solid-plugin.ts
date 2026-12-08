import { readFileSync } from "node:fs";
import { transform } from "@solidjs/compiler";
import type { BunPlugin } from "bun";

/** Compiles Solid's JSX to DOM code for Bun's HTML dev server (bunfig.toml). */
const solid: BunPlugin = {
  name: "solid",
  setup(build) {
    build.onLoad({ filter: /\.tsx$/ }, ({ path }) => {
      const { code } = transform(readFileSync(path, "utf8"), {
        filename: path,
        generate: "dom",
      });
      // Only the JSX is compiled; Bun strips the types that are left.
      return { contents: code, loader: "ts" };
    });
  },
};

export default solid;
