export type Restaurant = {
  name: string;
  tagline: string;
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
    image: string;
    imageAlt: string;
  };
  philosophy: {
    label: string;
    statement: string[];
    description: string;
  };
  featuredDishes: {
    label: string;
    title: string;
    description: string;
  };
  visualInterlude: {
    statement: string[];
    image: string;
    imageAlt: string;
  };
  story: {
    label: string;
    title: string;
    summary: string;
    description: string;
    ctaLabel: string;
    image: string;
    imageAlt: string;
  };
  marquee: {
    items: string[];
  };
  gallerySection: {
    label: string;
    title: string;
    description: string;
  };
  reviewsSection: {
    label: string;
    title: string;
  };
  reservation: {
    label: string;
    title: string;
    description: string;
    buttonLabel: string;
    dialogTitle: string;
    guestLabel: string;
    dateLabel: string;
    timeLabel: string;
    nameLabel: string;
    phoneLabel: string;
    otpLabel: string;
    sendOtpLabel: string;
    otpSentLabel: string;
    submitOtpLabel: string;
    detailsTitle: string;
    confirmationTitle: string;
    confirmationMessage: string;
    times: string[];
  };
  visitSection: {
    label: string;
    title: string;
    mapLabel: string;
    mapLinkLabel: string;
    mapUrl: string;
    mapEmbedUrl: string;
  };
  location: {
    area: string;
    city: string;
    address: string;
  };
  contact: {
    phone: string;
    email: string;
  };
  navigation: Array<{
    label: string;
    to: string;
  }>;
  openingHours: Array<{
    days: string;
    hours: string;
  }>;
  socialLinks: Array<{
    label: string;
    href: string;
  }>;
};
