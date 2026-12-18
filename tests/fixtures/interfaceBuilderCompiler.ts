import { spawnSync } from "node:child_process";

/**
 * Whether Interface Builder's compiler runs on this machine: macOS with a full Xcode selected and set up. The Command
 * Line Tools install a `/usr/bin/ibtool` stub that only reports that Xcode is required, so the file's presence proves
 * nothing, and an Xcode whose license is not accepted is found but does not run; so the probe runs it. A Mac without
 * Xcode failed every compiled-NIB test (the Mac mini's nightly run, 18 Dec 2026).
 */
export const interfaceBuilderCompilerAvailable =
  process.platform === "darwin" &&
  spawnSync("/usr/bin/xcrun", ["ibtool", "--version"], { stdio: "ignore" })
    .status === 0;
