"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BarChart3, Users, MessageSquare, ScanLine, Rss } from "lucide-react";
import "./Navigation.css";

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Scanner", href: "/scanner", icon: ScanLine },
    { label: "Posts & Requests", href: "/posts", icon: Rss },
    { label: "Statistics", href: "/statistics", icon: BarChart3 },
    { label: "Friends", href: "/friends", icon: Users },
    { label: "Chat", href: "/chat", icon: MessageSquare },
  ];

  return (
    <nav className="bottom-nav glass-panel">

      <div className="nav-links">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname?.startsWith(item.href);

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <Icon size={20} className="nav-icon" />
              <span>{item.label}</span>
              {isActive && <div className="active-indicator layout-id-active" />}
            </Link>
          );
        })}
      </div>

    </nav>
  );
}
