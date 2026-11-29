import { useCallback, useEffect, useState } from "react";

export function usePathname(initialPath?: string) {
  const [pathname, setPathname] = useState(
    () => initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/fr"),
  );

  const navigate = useCallback((href: string) => {
    window.history.pushState(null, "", href);
    setPathname(window.location.pathname);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return { pathname, navigate };
}
