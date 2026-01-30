#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const DEFAULT_BASE_URL = "https://api.scrapecreators.com";

function loadVersion() {
  try {
    const pkgPath = path.join(__dirname, "..", "package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    return pkg.version || "0.0.0";
  } catch {
    return "0.0.0";
  }
}

const VERSION = loadVersion();

const HELP = `ScrapeCreators CLI\n\nUsage:\n  scrapecreators <command> [options]\n\nCommands:\n  request <path>           Make an API request\n  credit-balance           Fetch remaining credits\n  help                      Show this help\n\nGlobal options:\n  --help, -h                Show help\n  --version, -v             Show version\n\nRun "scrapecreators <command> --help" for command options.`;

const REQUEST_HELP = `Usage:\n  scrapecreators request <path> [options]\n\nOptions:\n  --api-key <key>           API key (or set SCRAPECREATORS_API_KEY)\n  --base-url <url>          Base URL (default: ${DEFAULT_BASE_URL})\n  --method <verb>           HTTP method (default: GET)\n  --query <k=v>             Query param (repeatable)\n  --header <k:v>            Extra header (repeatable)\n  --body <json>             Request body (for non-GET)\n  --pretty                  Pretty-print JSON responses\n  --timeout <ms>            Abort after timeout (ms)\n  --help, -h                Show help\n\nExamples:\n  scrapecreators request /v1/tiktok/profile --query handle=someuser\n  scrapecreators request /v1/instagram/profile --query username=someuser --pretty`;

const CREDIT_HELP = `Usage:\n  scrapecreators credit-balance [options]\n\nOptions:\n  --api-key <key>           API key (or set SCRAPECREATORS_API_KEY)\n  --base-url <url>          Base URL (default: ${DEFAULT_BASE_URL})\n  --pretty                  Pretty-print JSON responses\n  --timeout <ms>            Abort after timeout (ms)\n  --help, -h                Show help`;

function printHelp(text) {
  process.stdout.write(text + "\n");
}

function exitWithError(message, code = 1) {
  process.stderr.write(message + "\n");
  process.exit(code);
}

function parseArgs(argv) {
  const out = { _: [], query: [], header: [], pretty: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      out.help = true;
    } else if (arg === "--version" || arg === "-v") {
      out.version = true;
    } else if (arg === "--pretty") {
      out.pretty = true;
    } else if (arg === "--query" || arg === "-q") {
      const value = argv[i + 1];
      if (!value) exitWithError("--query requires a value");
      out.query.push(value);
      i += 1;
    } else if (arg === "--header" || arg === "-H") {
      const value = argv[i + 1];
      if (!value) exitWithError("--header requires a value");
      out.header.push(value);
      i += 1;
    } else if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const value = argv[i + 1];
      if (!value || value.startsWith("--")) {
        exitWithError(`${arg} requires a value`);
      }
      out[key] = value;
      i += 1;
    } else {
      out._.push(arg);
    }
  }
  return out;
}

function parseQueryPairs(pairs) {
  const params = new URLSearchParams();
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) {
      exitWithError(`Invalid query param: "${pair}" (expected key=value)`);
    }
    const key = pair.slice(0, idx).trim();
    const value = pair.slice(idx + 1).trim();
    params.append(key, value);
  }
  return params;
}

function parseHeaders(pairs) {
  const headers = {};
  for (const pair of pairs) {
    const idx = pair.indexOf(":");
    if (idx === -1) {
      exitWithError(`Invalid header: "${pair}" (expected Header: Value)`);
    }
    const key = pair.slice(0, idx).trim();
    const value = pair.slice(idx + 1).trim();
    if (key) headers[key] = value;
  }
  return headers;
}

function buildUrl(baseUrl, pathPart, queryPairs) {
  let base = baseUrl || DEFAULT_BASE_URL;
  if (base.endsWith("/")) base = base.slice(0, -1);
  let pathClean = pathPart || "";
  if (!pathClean.startsWith("/")) pathClean = `/${pathClean}`;
  const url = new URL(base + pathClean);
  const params = parseQueryPairs(queryPairs);
  for (const [key, value] of params.entries()) {
    url.searchParams.append(key, value);
  }
  return url;
}

async function runRequest(opts) {
  if (opts.help) {
    printHelp(REQUEST_HELP);
    return;
  }
  const pathArg = opts.path || opts._[0];
  if (!pathArg) exitWithError("Missing <path>. Try: scrapecreators request --help");

  const url = buildUrl(opts["base-url"] || opts.baseUrl || DEFAULT_BASE_URL, pathArg, opts.query);
  const apiKey = opts["api-key"] || opts.apiKey || process.env.SCRAPECREATORS_API_KEY;
  if (!apiKey) {
    exitWithError("Missing API key. Use --api-key or set SCRAPECREATORS_API_KEY.");
  }

  const headers = {
    "x-api-key": apiKey,
    ...parseHeaders(opts.header)
  };

  const method = (opts.method || "GET").toUpperCase();
  let body;
  if (opts.body && method !== "GET") {
    body = opts.body;
    if (!headers["content-type"]) {
      headers["content-type"] = "application/json";
    }
  }

  const controller = opts.timeout ? new AbortController() : null;
  let timeoutId;
  if (controller) {
    timeoutId = setTimeout(() => controller.abort(), Number(opts.timeout));
  }

  const response = await fetch(url, {
    method,
    headers,
    body,
    signal: controller ? controller.signal : undefined
  }).finally(() => {
    if (timeoutId) clearTimeout(timeoutId);
  });

  const contentType = response.headers.get("content-type") || "";
  const text = await response.text();

  if (opts.pretty && contentType.includes("application/json")) {
    try {
      const json = JSON.parse(text);
      process.stdout.write(JSON.stringify(json, null, 2) + "\n");
    } catch {
      process.stdout.write(text + "\n");
    }
  } else {
    process.stdout.write(text + "\n");
  }

  if (!response.ok) {
    process.exitCode = 1;
  }
}

async function runCreditBalance(opts) {
  if (opts.help) {
    printHelp(CREDIT_HELP);
    return;
  }

  const url = buildUrl(opts["base-url"] || opts.baseUrl || DEFAULT_BASE_URL, "/v1/credit-balance", []);
  const apiKey = opts["api-key"] || opts.apiKey || process.env.SCRAPECREATORS_API_KEY;
  if (!apiKey) {
    exitWithError("Missing API key. Use --api-key or set SCRAPECREATORS_API_KEY.");
  }

  const headers = {
    "x-api-key": apiKey,
    ...parseHeaders(opts.header || [])
  };

  const controller = opts.timeout ? new AbortController() : null;
  let timeoutId;
  if (controller) {
    timeoutId = setTimeout(() => controller.abort(), Number(opts.timeout));
  }

  const response = await fetch(url, {
    method: "GET",
    headers,
    signal: controller ? controller.signal : undefined
  }).finally(() => {
    if (timeoutId) clearTimeout(timeoutId);
  });

  const contentType = response.headers.get("content-type") || "";
  const text = await response.text();

  if (opts.pretty && contentType.includes("application/json")) {
    try {
      const json = JSON.parse(text);
      process.stdout.write(JSON.stringify(json, null, 2) + "\n");
    } catch {
      process.stdout.write(text + "\n");
    }
  } else {
    process.stdout.write(text + "\n");
  }

  if (!response.ok) {
    process.exitCode = 1;
  }
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.length === 0) {
    printHelp(HELP);
    return;
  }

  const cmd = argv[0];

  if (cmd === "help") {
    printHelp(HELP);
    return;
  }

  const opts = parseArgs(argv.slice(1));

  if (opts.version) {
    process.stdout.write(VERSION + "\n");
    return;
  }

  if (cmd === "request") {
    await runRequest(opts);
    return;
  }

  if (cmd === "credit-balance") {
    await runCreditBalance(opts);
    return;
  }

  if (cmd === "--help" || cmd === "-h") {
    printHelp(HELP);
    return;
  }

  if (cmd === "--version" || cmd === "-v") {
    process.stdout.write(VERSION + "\n");
    return;
  }

  exitWithError(`Unknown command: ${cmd}`);
}

main().catch((err) => {
  exitWithError(err && err.message ? err.message : String(err));
});
