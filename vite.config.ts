import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import adapter from "@sveltejs/adapter-static";
import { mdsvex } from "mdsvex";
import { external_links } from "@mdsvex/plugin-external-links";

export default defineConfig({
  plugins: [
    tailwindcss(),
    mdsvex({
      extensions: [".md"],
      templates: {
        default: "#lib/components/MarkdownContent.svelte",
      },
      plugins: [external_links({ target: "_blank", new_tab_label: "opens in a new tab" })],
    }),
    sveltekit({
      adapter: adapter(),
    }),
  ],
});
