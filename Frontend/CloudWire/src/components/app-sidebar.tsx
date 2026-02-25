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
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const items = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Pomiary", url: "/measurement", icon: Inbox },
  { title: "Dokumentacja", url: "/documentation", icon: FileText },
];

const projects = [];

export function AppSidebar() {
  return (
    <Sidebar className="text-(--fontColor)">
      <SidebarContent>
        <SidebarHeader>
          <div className="flex border-b-2">
            <img src={LogoImg} alt={LogoImg} className="h-12" />
            <div className="flex flex-col ">
              <span>CloudWire</span>
              <span>System Dokumentacji</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarGroup>
          {/* AVATAR */}
          <SidebarGroupContent className="flex justify-center items-center border-b-2">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="flex flex-col pl-4 pb-4">
              <span>Jan Kowalski</span>
              <p>inwestor</p>
            </div>
          </SidebarGroupContent>
          {/* PAGE SWAP */}
          <SidebarGroupContent className="pt-4 ">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="gap-4 text-[16px]
                    hover:bg-(--acent) hover:text-(--fontColor) "
                  >
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
          <SidebarGroupContent className="pt-4">
            <span>Projekty</span>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem className="gap-4 text-[16px]">
            <SidebarMenuButton className="">
              <Settings /> Ustawienia
            </SidebarMenuButton>
            <SidebarMenuButton>
              <LogOut size={24} /> Wyloguj się
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
