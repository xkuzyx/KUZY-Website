import { H } from "../vendor/vendor.js";
const H3 = (e) => {
  if (typeof window > "u") return `./api/site-state?site=${encodeURIComponent(e)}`;
  const { hostname: i, protocol: s } = window.location;
  return `./api/site-state?site=${encodeURIComponent(e)}`;
};
const k3 = (e, i = 15e3) => {
  const [s, o] = H.useState(null), [u, h] = H.useState(true), [f, m] = H.useState(null), y = H.useMemo(() => H3(e), [e]);
  return H.useEffect(() => {
    let p = false;
    const g = async () => {
      try {
        const S = await fetch(y, { method: "GET", cache: "no-store", headers: { Accept: "application/json" } });
        if (!S.ok) throw new Error(`Failed with status ${S.status}`);
        const E = await S.json();
        p || (o(E), m(null));
      } catch (S) {
        p || m(S instanceof Error ? S.message : "Unknown site state error");
      } finally {
        p || h(false);
      }
    };
    g();
    const x = window.setInterval(g, i);
    return () => {
      p = true, window.clearInterval(x);
    };
  }, [i, y]), { state: s, isLoading: u, error: f };
};
export { H3, k3 };
