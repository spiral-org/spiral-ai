import {
  LayoutDashboardIcon,
  Settings2Icon,
} from "lucide-react";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useAppId } from "@/lib/hooks/params";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCallback, useMemo } from "react";

export default function AppSidebarMainNav() {
  const appId = useAppId();
  const router = useRouter();

  const isActive = useCallback(
    (path: string, exact = false) => {
      if (exact) {
        return router.pathname === path;
      }

      return router.pathname.startsWith(path);
    },
    [router.pathname]
  );

  const items = useMemo(() => {
    return [
      {
        title: "Dashboard",
        url: "/apps/[appId]",
        icon: LayoutDashboardIcon,
        active: isActive("/apps/[appId]", true),
      },
      {
        title: "Settings",
        url: "/apps/[appId]/settings",
        icon: Settings2Icon,
        active: isActive("/apps/[appId]/settings"),
      },
    ];
  }, [isActive]);

  return (
    <SidebarGroup>
      <SidebarGroupLabel>My Plugin</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              tooltip={item.title}
              asChild
              isActive={item.active}
            >
              <Link
                href={{
                  pathname: item.url,
                  query: {
                    appId,
                  },
                }}
              >
                {item.icon && <item.icon />}
                <span>{item.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
