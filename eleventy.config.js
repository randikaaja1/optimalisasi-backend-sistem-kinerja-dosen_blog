import { HtmlBasePlugin } from "@11ty/eleventy";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
});

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPassthroughCopy("src/assets");
  config.setNunjucksEnvironmentOptions({ autoescape: true });
  config.addFilter("tanggal", value => dateFormat.format(new Date(value)));
  config.addFilter("isoDate", value => new Date(value).toISOString().slice(0, 10));
  config.addFilter("choices", (posts, key) => [...new Set(posts.map(post => post.data[key]))]
    .sort((a, b) => String(a).localeCompare(String(b), "id", { numeric: true })));
  config.addCollection("journal", api => api.getFilteredByGlob("src/catatan/*.md")
    .sort((a, b) => b.date - a.date || a.url.localeCompare(b.url)));
  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
    pathPrefix: process.env.PATH_PREFIX || "/"
  };
}
