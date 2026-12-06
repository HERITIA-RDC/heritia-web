process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";
await import(new URL("bin/vite.js", import.meta.resolve("vite/package.json")));
