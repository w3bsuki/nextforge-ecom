import {
  ShoppingBag as ShoppingBagIcon,
  User as UserIcon,
  Tag as TagIcon,
  Settings2 as Settings2Icon,
  Users as UsersIcon,
  LifeBuoy as LifeBuoyIcon,
  Send as SendIcon,
  Star as StarIcon,
  Clock as ClockIcon,
  MessageCircle as MessageCircleIcon
} from 'lucide-react';

const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navMain: [
    {
      title: 'Marketplace',
      url: '/',
      icon: ShoppingBagIcon,
      isActive: true,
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
      ],
    },
    {
      title: 'Settings',
      url: '/settings',
      icon: Settings2Icon,
      items: [
        {
          title: 'Account',
          url: '/settings/account',
        },
        {
          title: 'Shipping',
          url: '/settings/shipping',
        },
        {
          title: 'Payments',
          url: '/settings/payments',
        },
        {
          title: 'Notifications',
          url: '/settings/notifications',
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
  ],
  projects: [
    {
      name: 'Favorite Sellers',
      url: '/favorites/sellers',
      icon: StarIcon,
    },
    {
      name: 'Recent Items',
      url: '/recent',
      icon: ClockIcon,
    },
    {
      name: 'Messages',
      url: '/messages',
      icon: MessageCircleIcon,
    },
  ],
}; 