'use client';

import { OrganizationSwitcher, UserButton } from '@repo/auth/client';
import { ModeToggle } from '@repo/design-system/components/mode-toggle';
import { Button } from '@repo/design-system/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@repo/design-system/components/ui/collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/design-system/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@repo/design-system/components/ui/sidebar';
import { cn } from '@repo/design-system/lib/utils';
import { NotificationsTrigger } from '@repo/notifications/components/trigger';
import {
  AnchorIcon,
  BookOpenIcon,
  BotIcon,
  ChevronRightIcon,
  FolderIcon,
  FrameIcon,
  LifeBuoyIcon,
  MapIcon,
  MoreHorizontalIcon,
  PieChartIcon,
  SendIcon,
  Settings2Icon,
  ShareIcon,
  SquareTerminalIcon,
  Trash2Icon,
  ShoppingBagIcon,
  UserIcon,
  TagIcon,
  UsersIcon,
  StarIcon,
  ClockIcon,
  MessageCircleIcon,
  HeartIcon,
  ShirtIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Search } from './search';

type GlobalSidebarProperties = {
  readonly children: ReactNode;
};

const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  metrics: [
    { label: 'Revenue', value: '$8,250.45', change: '+12.5%', positive: true },
    { label: 'Active Listings', value: '149', change: '+8.3%', positive: true },
    { label: 'New Orders', value: '23', change: '-4.2%', positive: false },
  ],
  navMain: [
    {
      title: 'Dashboard',
      url: '/dashboard',
      icon: PieChartIcon,
      isActive: true,
      items: [
        {
          title: 'Overview',
          url: '/dashboard',
        },
        {
          title: 'Analytics',
          url: '/dashboard/analytics',
        },
        {
          title: 'Reports',
          url: '/dashboard/reports',
        },
      ],
    },
    {
      title: 'Marketplace',
      url: '/',
      icon: ShoppingBagIcon,
      items: [
        {
          title: 'Browse',
          url: '/',
        },
        {
          title: 'Featured',
          url: '/featured',
        },
        {
          title: 'Categories',
          url: '/categories',
        },
        {
          title: 'Search',
          url: '/search',
        },
      ],
    },
    {
      title: 'My Account',
      url: '/account',
      icon: UserIcon,
      items: [
        {
          title: 'Profile',
          url: '/account/profile',
        },
        {
          title: 'My Listings',
          url: '/account/listings',
        },
        {
          title: 'Saved Items',
          url: '/account/saved',
        },
        {
          title: 'Purchase History',
          url: '/account/purchases',
        },
      ],
    },
    {
      title: 'Sell',
      url: '/sell',
      icon: TagIcon,
      items: [
        {
          title: 'Create Listing',
          url: '/sell/new',
        },
        {
          title: 'My Sales',
          url: '/sell/history',
        },
        {
          title: 'Drafts',
          url: '/sell/drafts',
        },
        {
          title: 'Bulk Upload',
          url: '/sell/bulk',
        },
      ],
    },
    {
      title: 'Admin',
      url: '/admin',
      icon: Settings2Icon,
      items: [
        {
          title: 'Products',
          url: '/admin',
        },
        {
          title: 'Categories',
          url: '/admin/categories',
        },
        {
          title: 'Users',
          url: '/admin/users',
        },
        {
          title: 'Orders',
          url: '/admin/orders',
        },
        {
          title: 'Settings',
          url: '/admin/settings',
        },
      ],
    },
    {
      title: 'Communications',
      url: '/communications',
      icon: MessageCircleIcon,
      items: [
        {
          title: 'Messages',
          url: '/communications/messages',
          badge: '5',
        },
        {
          title: 'Comments',
          url: '/communications/comments',
        },
        {
          title: 'Reviews',
          url: '/communications/reviews',
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: 'Community',
      url: '/community',
      icon: UsersIcon,
    },
    {
      title: 'Support',
      url: '/support',
      icon: LifeBuoyIcon,
    },
    {
      title: 'Feedback',
      url: '/feedback',
      icon: SendIcon,
    },
    {
      title: 'Help Center',
      url: '/help',
      icon: LifeBuoyIcon,
    },
  ],
  projects: [
    {
      name: 'Trending Items',
      url: '/trending',
      icon: StarIcon,
    },
    {
      name: 'Favorite Sellers',
      url: '/favorites/sellers',
      icon: HeartIcon,
    },
    {
      name: 'Recent Items',
      url: '/recent',
      icon: ClockIcon,
    },
    {
      name: 'Popular Brands',
      url: '/brands',
      icon: ShirtIcon,
    },
  ],
};

export const GlobalSidebar = ({ children }: GlobalSidebarProperties) => {
  const sidebar = useSidebar();

  return (
    <>
      <Sidebar variant="inset">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <div
                className={cn(
                  'h-[36px] flex items-center transition-all',
                  sidebar.open ? 'px-3' : '-mx-1'
                )}
              >
                <ShirtIcon className="mr-2 text-primary" />
                <span className={sidebar.open ? 'block font-bold' : 'hidden'}>Threadly</span>
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <Search />
        
        {/* Add metrics dashboard if sidebar is open */}
        {sidebar.open && (
          <div className="mx-3 mb-4 mt-2">
            <div className="rounded-lg bg-muted/50 p-3">
              <h3 className="mb-2 text-sm font-medium">Quick Stats</h3>
              <div className="space-y-2">
                {data.metrics.map((metric) => (
                  <div key={metric.label} className="flex justify-between">
                    <span className="text-xs text-muted-foreground">{metric.label}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-medium">{metric.value}</span>
                      <span className={`text-xs ${metric.positive ? 'text-green-500' : 'text-red-500'}`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <Collapsible
                  key={item.title}
                  asChild
                  defaultOpen={item.isActive}
                >
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip={item.title}>
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                    {item.items?.length ? (
                      <>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuAction className="data-[state=open]:rotate-90">
                            <ChevronRightIcon />
                            <span className="sr-only">Toggle</span>
                          </SidebarMenuAction>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.items?.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton asChild>
                                  <Link href={subItem.url}>
                                    <span>{subItem.title}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </>
                    ) : null}
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              {data.projects.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <SidebarMenuAction showOnHover>
                        <MoreHorizontalIcon />
                        <span className="sr-only">More</span>
                      </SidebarMenuAction>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-48"
                      side="bottom"
                      align="end"
                    >
                      <DropdownMenuItem>
                        <FolderIcon className="text-muted-foreground" />
                        <span>View Project</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ShareIcon className="text-muted-foreground" />
                        <span>Share Project</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Trash2Icon className="text-muted-foreground" />
                        <span>Delete Project</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </SidebarMenuItem>
              ))}
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <MoreHorizontalIcon />
                  <span>More</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup className="mt-auto">
            <SidebarGroupContent>
              <SidebarMenu>
                {data.navSecondary.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem className="flex items-center gap-2">
              <UserButton
                showName
                appearance={{
                  elements: {
                    rootBox: 'flex overflow-hidden w-full',
                    userButtonBox: 'flex-row-reverse',
                    userButtonOuterIdentifier: 'truncate pl-0',
                  },
                }}
              />
              <div className="flex shrink-0 items-center gap-px">
                <ModeToggle />
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0"
                  asChild
                >
                  <div className="h-4 w-4">
                    <NotificationsTrigger />
                  </div>
                </Button>
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </>
  );
};
