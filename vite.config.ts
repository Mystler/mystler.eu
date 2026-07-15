import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import adapter from "@sveltejs/adapter-static";
import { mdsvex } from "mdsvex";
import gfm from "remark-gfm";
import { fileURLToPath } from "url";
import { join, dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const mdLayout = join(__dirname, "./src/lib/components/MarkdownContent.svelte");

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: [
        mdsvex({
          extensions: [".md"],
          remarkPlugins: [gfm],
          layout: mdLayout,
        }),
      ],
      extensions: [".svelte", ".md"],
      adapter: adapter(),
    }),
  ],
});
