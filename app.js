/* Cardistry videos: lists every video in the repo's videos/ folder.
   No build step and no manifest to edit: add a file to videos/ and it shows up. */

var CONFIG = {
  // Leave owner and repo empty on GitHub Pages: they are read from the site address.
  // Fill them in only if you use a custom domain or want to test the page locally.
  owner: "",
  repo: "",
  branch: "main",
  folder: "videos"
};

var VIDEO_EXT = /\.(mp4|webm|m4v|mov|ogv)$/i;

function sentence(text) {
  var t = text.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function formatSize(bytes) {
  if (!bytes) return "";
  var mb = bytes / (1024 * 1024);
  return mb >= 1 ? mb.toFixed(1) + " MB" : Math.max(1, Math.round(bytes / 1024)) + " KB";
}

/* tree: the "tree" array from GitHub's git/trees API (recursive). */
function parseTree(tree, folder) {
  var prefix = folder + "/";
  var out = [];
  tree.forEach(function (entry) {
    if (entry.type !== "blob") return;
    if (entry.path.indexOf(prefix) !== 0) return;
    if (!VIDEO_EXT.test(entry.path)) return;

    var rel = entry.path.slice(prefix.length);
    var parts = rel.split("/");
    var file = parts.pop();
    var category = parts.length ? sentence(parts[0]) : "Uncategorized";

    var base = file.replace(VIDEO_EXT, "");
    var date = null;
    var m = base.match(/^(\d{4})-(\d{2})-(\d{2})[_\s-]+(.+)$/);
    if (m) {
      date = m[1] + "-" + m[2] + "-" + m[3];
      base = m[4];
    }

    out.push({
      path: entry.path,
      title: sentence(base),
      category: category,
      date: date,
      size: entry.size || 0
    });
  });

  out.sort(function (a, b) {
    if (a.date && b.date && a.date !== b.date) return a.date < b.date ? 1 : -1;
    if (a.date && !b.date) return -1;
    if (!a.date && b.date) return 1;
    return a.title.localeCompare(b.title);
  });
  return out;
}

function detectRepo() {
  if (CONFIG.owner && CONFIG.repo) return { owner: CONFIG.owner, repo: CONFIG.repo };
  var host = location.hostname;
  if (/\.github\.io$/.test(host)) {
    var owner = host.split(".")[0];
    var first = location.pathname.split("/").filter(Boolean)[0];
    return { owner: owner, repo: first || host };
  }
  return null;
}

function fetchTree(info, branch) {
  var url = "https://api.github.com/repos/" + info.owner + "/" + info.repo +
    "/git/trees/" + encodeURIComponent(branch) + "?recursive=1";
  return fetch(url, { headers: { Accept: "application/vnd.github+json" } });
}

async function loadVideos() {
  var info = detectRepo();
  if (!info) {
    throw new Error("setup");
  }
  var res = await fetchTree(info, CONFIG.branch);
  if (res.status === 404 && CONFIG.branch === "main") {
    res = await fetchTree(info, "master");
  }
  if (res.status === 403) throw new Error("limit");
  if (!res.ok) throw new Error("repo");
  var data = await res.json();
  return parseTree(data.tree || [], CONFIG.folder);
}

if (typeof module !== "undefined") {
  module.exports = { parseTree: parseTree, sentence: sentence, formatSize: formatSize };
}
