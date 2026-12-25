"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, X } from "lucide-react";
import { routes } from "@/config/site";
import { loadAlerts } from "../actions/alerts.action";

type Alert = Awaited<ReturnType<typeof loadAlerts>>[number];

export function RequestAlerts({ donorId }: { donorId: string }) {
  const [items, setItems] = useState<Alert[]>([]);
  const path = usePathname();
  const prefix = "qb-read-" + donorId + "-";

  useEffect(() => {
    let active = true;
    let loading = false;
    async function refresh() {
      if (document.hidden || loading) return;
      loading = true;
      try {
        const next = await loadAlerts();
        if (!active) return;
        setItems(next.filter(item => {
          const key = prefix + item.code;
          if (path === routes.requestPage(item.code)) sessionStorage.setItem(key, String(item.timestamp));
          return sessionStorage.getItem(key) !== String(item.timestamp);
        }));
      } catch {
        // Retry on the next poll.
      } finally {
        loading = false;
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 20000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [path, prefix]);

  const item = items[0];
  if (!item) return null;
  const dismiss = () => {
    sessionStorage.setItem(prefix + item.code, String(item.timestamp));
    setItems(current => current.filter(alert => alert.code !== item.code));
  };
  return (
    <aside role="status" className="fixed inset-x-4 bottom-5 z-50 flex items-start gap-3 rounded-2xl border border-rose-200 bg-white p-4 text-slate-950 shadow-lg sm:left-auto sm:right-6 sm:w-96">
      <Bell className="mt-1 shrink-0 text-[#B91130]" size={20} />
      <Link className="min-w-0 flex-1 text-xs leading-relaxed sm:text-sm" href={routes.requestPage(item.code)} onClick={dismiss}>
        <strong>{item.bloodGroup} blood needed</strong>
        <span className="block wrap-anywhere text-slate-600">{item.hospital}</span>
        <span className="mt-2 block font-semibold text-[#A61B23]">View request →</span>
      </Link>
      <button className="-m-2 grid size-11 place-items-center rounded-lg hover:bg-slate-50" onClick={dismiss} aria-label="Dismiss request alert"><X size={18} /></button>
    </aside>
  );
}
