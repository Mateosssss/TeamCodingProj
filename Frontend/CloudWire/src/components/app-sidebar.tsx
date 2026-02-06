// src/components/app-sidebar.tsx
import { Home, Inbox, Settings, User } from "lucide-react";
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
  { title: "Skrzynka", url: "/testpage", icon: Inbox },
  { title: "Ustawienia", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  return (
    <Sidebar className="bg-(--blueLight)/5 ">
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
          <SidebarGroupLabel>Moja Aplikacja</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
          <SidebarGroupContent>
            <span>Projekty</span>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter></SidebarFooter>
    </Sidebar>
  );
}
