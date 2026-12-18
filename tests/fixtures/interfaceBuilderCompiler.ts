import { spawnSync } from "node:child_process";

/**
 * Whether Interface Builder's compiler runs on this machine: macOS with a full Xcode selected. The Command Line Tools
 * install a `/usr/bin/ibtool` stub that only reports that Xcode is required, so the file's presence proves nothing; a Mac
 * without Xcode failed every compiled-NIB test (the Mac mini's nightly run, 18 Dec 2026).
 */
export const interfaceBuilderCompilerAvailable =
  process.platform === "darwin" &&
  spawnSync("/usr/bin/xcrun", ["--find", "ibtool"], { stdio: "ignore" })
    .status === 0;
