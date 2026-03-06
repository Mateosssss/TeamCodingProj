// src/components/app-sidebar.tsx
import { Home, Inbox, Settings, User, FileText, LogOut } from "lucide-react";
import { Link } from "react-router";
import LogoImg from "../assets/Logo.png";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useProjects } from "@/hooks/useProjects";
import useAuthStore from "@/store/useAuthStore";

const items = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Pomiary", url: "/measurement", icon: Inbox },
  { title: "Dokumentacja", url: "/documentation", icon: FileText },
  { title: "Wykonwaca", url: "/contractors", icon: User },
];

export function AppSidebar() {
  const { projects } = useProjects();
  const logout = useAuthStore((state) => state.clearAuth);

  return (
    <Sidebar className="text-(--fontColor) shadow-[6px_0_20px_rgba(0,0,0,0.3)] border-r-0!">
      <SidebarContent>
        <SidebarHeader className="flex flex-col p-0 ">
          <div className="flex items-center border-b p-4 justify-center items-center">
            <img src={LogoImg} alt="CloudWire Logo" className="h-12" />
            <div className="flex flex-col pl-3">
              <span className="font-semibold text-lg leading-tight">
                CloudWire
              </span>
              <span className="text-sm text-[var(--blueLight)]">
                System Dokumentacji
              </span>
            </div>
          </div>

          {/* AVATAR */}
          <div className="flex items-center gap-3 border-b p-4 justify-center items-center">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback className="bg-[var(--acent)] text-white">
                CN
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-sm leading-tight">
                Jan Kowalski
              </span>
              <span className="text-xs text-[var(--blueLight)]">inwestor</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarGroup className="pl-4">
          {/* PAGE SWAP */}
          <SidebarGroupContent className="pt-4 ">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="gap-4 text-[20px] my-2
                    hover:bg-(--acent) hover:text-(--fontColor) active:bg-(--acent) active:text-(--fontColor)"
                  >
                    <Link to={item.url}>
                      <item.icon className="w-6! h-6!" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
          <SidebarGroupContent className="pt-4">
            <span>Projekty</span>
            <SidebarMenu>
              {projects.map((item) => (
                <SidebarMenuItem key={item.title} className="first:mt-2">
                  <SidebarMenuButton
                    asChild
                    className="gap-4 text-[16px] my-2
                    hover:bg-(--acent) hover:text-(--fontColor) active:bg-(--acent) active:text-(--fontColor)"
                  >
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="pl-4">
        <SidebarMenu>
          <SidebarMenuItem className="gap-4">
            <SidebarMenuButton
              className="gap-4 text-[20px] my-2
              hover:bg-(--acent) hover:text-(--fontColor) active:bg-(--acent) active:text-(--fontColor)"
              onClick={logout}
            >
              <LogOut className="w-6! h-6!" /> <span>Wyloguj się</span>
            </SidebarMenuButton>
            <SidebarMenuButton
              asChild
              className="gap-4 text-[20px] my-2
              hover:bg-(--acent) hover:text-(--fontColor) active:bg-(--acent) active:text-(--fontColor)"
            >
              <Link to={"/settings"}>
                <Settings className="w-6! h-6!" /> <span>Ustawienia</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
