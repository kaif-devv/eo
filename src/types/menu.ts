export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuSection = {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  items: MenuItem[];
};

export type MenuPreviewCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export type Menu = {
  currency: string;
  season: string;
  page: {
    title: string;
    description: string;
    hint: string;
  };
  preview: {
    label: string;
    title: string;
    description: string;
    ctaLabel: string;
    categories: MenuPreviewCategory[];
  };
  sections: MenuSection[];
};
