export type PageId =
  | "features"
  | "rooms"
  | "file-sharing"
  | "faqs"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "articles";

export type PublicPageRoute = {
  id: PageId;
  path: string;
  articleSectionIndex?: number;
};

export const publicPages: PublicPageRoute[] = [
  { id: "features", path: "/features" },
  { id: "rooms", path: "/rooms" },
  { id: "file-sharing", path: "/file-sharing" },
  { id: "faqs", path: "/faqs" },
  { id: "about", path: "/about" },
  { id: "contact", path: "/contact" },
  { id: "privacy", path: "/privacy" },
  { id: "terms", path: "/terms" },
  { id: "articles", path: "/articles" },
  {
    id: "articles",
    path: "/articles/private-chat-room-for-your-team",
    articleSectionIndex: 0,
  },
  {
    id: "articles",
    path: "/articles/moderating-a-community-chat",
    articleSectionIndex: 1,
  },
  {
    id: "articles",
    path: "/articles/file-sharing-in-chat",
    articleSectionIndex: 2,
  },
];
