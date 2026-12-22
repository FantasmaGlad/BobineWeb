import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { detectPlatform } from "../../src/features/home/download/detectPlatform.ts";

const CHROME = "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0";
const chrome = (system, suffix = "Safari/537.36") => `Mozilla/5.0 (${system}) ${CHROME} ${suffix}`;
const firefox = (system) => `Mozilla/5.0 (${system}; rv:152.0) Gecko/20100101 Firefox/152.0`;
const safari = (system) =>
  `Mozilla/5.0 (${system}) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15`;
const hints = (platform, extra = {}) => ({ platform, mobile: false, ...extra });

const WINDOWS = "Windows NT 10.0; Win64; x64";
const MAC = "Macintosh; Intel Mac OS X 10_15_7";
const LINUX = "X11; Linux x86_64";
const TOUCH = { maxTouchPoints: 5, coarsePointer: true };

const CASES = [
  [
    "Android phone announcing Linux",
    { userAgent: chrome("Linux; Android 10; K", "Mobile Safari/537.36"), ...TOUCH },
    ["android", null],
  ],
  [
    "Android phone with client hints",
    {
      userAgent: chrome("Linux; Android 10; K", "Mobile Safari/537.36"),
      platform: "Linux armv8l",
      hints: hints("Android", { mobile: true, architecture: "" }),
      ...TOUCH,
    },
    ["android", "arm"],
  ],
  [
    "Firefox on Android",
    { userAgent: "Mozilla/5.0 (Android 15; Mobile; rv:152.0) Gecko/152.0 Firefox/152.0", ...TOUCH },
    ["android", null],
  ],
  [
    "Chrome for Android asking for the desktop site",
    { userAgent: chrome(LINUX), ...TOUCH },
    ["android", null],
  ],
  [
    "Android TV named in the user agent",
    { userAgent: chrome("Linux; Android 14; BRAVIA 4K VH22 Build/UKQ1") },
    ["androidtv", null],
  ],
  [
    "Google TV named in the user agent",
    { userAgent: chrome("Linux; Android 14; Google TV Streamer Build/UTT3") },
    ["androidtv", null],
  ],
  [
    "Android TV named only in the model hint",
    {
      userAgent: chrome("Linux; Android 10; K"),
      hints: hints("Android", { architecture: "arm", model: "Chromecast HD" }),
    },
    ["androidtv", "arm"],
  ],
  [
    "ChromeOS",
    {
      userAgent: chrome("X11; CrOS x86_64 14541.0.0"),
      hints: hints("Chrome OS", { architecture: "x86" }),
    },
    [null, null],
  ],
  [
    "iPhone",
    { userAgent: safari("iPhone; CPU iPhone OS 18_6 like Mac OS X"), platform: "iPhone", ...TOUCH },
    ["ios", null],
  ],
  [
    "iPad presented as a Macintosh",
    { userAgent: safari(MAC), platform: "MacIntel", ...TOUCH },
    ["ios", null],
  ],
  [
    "Safari on a Mac, processor unknown",
    { userAgent: safari(MAC), platform: "MacIntel" },
    ["macos", null],
  ],
  [
    "Chrome on Apple Silicon",
    { userAgent: chrome(MAC), hints: hints("macOS", { architecture: "arm" }) },
    ["macos", "arm"],
  ],
  [
    "Chrome on an Intel Mac",
    { userAgent: chrome(MAC), hints: hints("macOS", { architecture: "x86" }) },
    ["macos", "x64"],
  ],
  [
    "Windows on Intel or AMD",
    { userAgent: chrome(WINDOWS), hints: hints("Windows", { architecture: "x86" }) },
    ["windows", "x64"],
  ],
  [
    "Windows on ARM announcing x64",
    { userAgent: chrome(WINDOWS), hints: hints("Windows", { architecture: "arm" }) },
    ["windows", "arm"],
  ],
  [
    "Windows with a touch screen",
    {
      userAgent: chrome(WINDOWS),
      maxTouchPoints: 10,
      coarsePointer: true,
      hints: hints("Windows"),
    },
    ["windows", null],
  ],
  [
    "Firefox on Windows, without client hints",
    { userAgent: firefox(WINDOWS), platform: "Win32" },
    ["windows", null],
  ],
  [
    "Linux without a named distribution",
    { userAgent: chrome(LINUX), hints: hints("Linux", { architecture: "x86" }) },
    ["linux", "x64"],
  ],
  [
    "Linux laptop with a touch screen and a mouse",
    {
      userAgent: chrome(LINUX),
      maxTouchPoints: 10,
      hints: hints("Linux", { architecture: "x86" }),
    },
    ["linux", "x64"],
  ],
  [
    "Linux on ARM without client hints",
    { userAgent: firefox("X11; Linux aarch64"), platform: "Linux aarch64" },
    ["linux", "arm"],
  ],
  [
    "Linux on 32-bit ARM, without a package",
    { userAgent: firefox("X11; Linux armv7l"), platform: "Linux armv7l" },
    ["linux", null],
  ],
  [
    "Ubuntu named by the browser",
    { userAgent: firefox("X11; Ubuntu; Linux x86_64") },
    ["debian", null],
  ],
  [
    "Fedora named by the browser",
    { userAgent: firefox("X11; Fedora; Linux x86_64") },
    ["fedora", null],
  ],
  [
    "Arch Linux named by the browser",
    { userAgent: firefox("X11; Arch Linux; Linux x86_64") },
    ["arch", null],
  ],
  [
    "desktop robot",
    { userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" },
    [null, null],
  ],
  [
    "robot imitating an Android phone",
    {
      userAgent: `${chrome("Linux; Android 6.0.1; Nexus 5X", "Mobile Safari/537.36")} (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`,
    },
    [null, null],
  ],
  [
    "Cubot phone, not a robot",
    { userAgent: chrome("Linux; Android 14; CUBOT KINGKONG", "Mobile Safari/537.36"), ...TOUCH },
    ["android", null],
  ],
  [
    "Tizen television announcing Linux",
    { userAgent: "Mozilla/5.0 (SMART-TV; Linux; Tizen 8.0) AppleWebKit/537.36" },
    [null, null],
  ],
  [
    "webOS television announcing Linux",
    { userAgent: chrome("Web0S; Linux/SmartTV") },
    [null, null],
  ],
  ["Xbox announcing Windows", { userAgent: chrome(`${WINDOWS}; Xbox; Xbox One`) }, [null, null]],
  ["FreeBSD", { userAgent: firefox("X11; FreeBSD amd64") }, [null, null]],
  ["empty user agent", { userAgent: "" }, [null, null]],
];

describe("detectPlatform", () => {
  for (const [label, signals, [system, arch]] of CASES) {
    it(label, () => {
      const read = detectPlatform({
        platform: "",
        maxTouchPoints: 0,
        coarsePointer: false,
        ...signals,
      });
      assert.deepEqual(read, { system, arch });
    });
  }
});
