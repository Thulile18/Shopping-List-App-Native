export const colors = {
  background: "#F6F4EC",
  headerStart: "#06301F",
  headerEnd: "#1E7B4F",
  headerSubtitle: "#CDEBD8",
  headerCircle: "rgba(255, 255, 255, 0.08)",
  logoBackground: "#0B4A2F",
  logoBorder: "#2E9E6B",
  primary: "#1B7F3B",
  primaryDark: "#0B4A2F",
  primaryLight: "#E3F3E8",
  accent: "#F5A524",
  accentDark: "#E07B00",
  accentLight: "#FFE9BF",
  danger: "#D32F2F",
  dangerLight: "#FBE1E1",
  text: "#10261C",
  muted: "#6F8076",
  border: "#E1E7E1",
  card: "#FFFFFF",
  cardGlass: "rgba(255, 255, 255, 0.94)",
  inputBackground: "#F1F3EF",
  progressTrack: "#D5E6DA",
  footerDark: "#0B4A2F",
  footerLight: "#2E9E6B",
  white: "#FFFFFF",
  black: "#000000",
};

export const spacing = {
  tiny: 2,
  small: 8,
  medium: 12,
  large: 16,
  xLarge: 24,
  huge: 60,
};

export const sizes = {
  radius: 22,
  buttonRadius: 14,
  pillRadius: 20,
  headerRadius: 36,
  headerTop: 60,
  headerBottom: 70,
  statsOverlap: 40,
  fontSmall: 13,
  fontText: 16,
  fontName: 18,
  fontHeading: 20,
  fontStat: 30,
  fontTitle: 32,
  iconButton: 40,
  icon: 22,
  smallIcon: 20,
  statIcon: 30,
  headingIcon: 20,
  headingCircle: 36,
  logoBox: 64,
  logoRadius: 20,
  logoBorder: 2,
  logoIcon: 34,
  accentLineWidth: 120,
  accentLineHeight: 4,
  bigCartIcon: 150,
  decorLarge: 240,
  decorSmall: 150,
  photoWidth: 190,
  photoHeight: 170,
  avatar: 56,
  avatarIcon: 28,
  progressHeight: 12,
  dividerHeight: 60,
  dividerWidth: 1,
  borderWidth: 1,
  accentStripe: 6,
  countBadge: 28,
  emptyCircle: 110,
  emptyIcon: 52,
  footerHeight: 110,
  footerWidth: 520,
  footerOffset: 90,
};

export const fontWeights = {
  medium: "600",
  bold: "700",
} as const;

// One shadow shared by every card
export const cardShadow = {
  shadowColor: colors.black,
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 8,
  elevation: 5,
};

export const headerGradient = {
  colors: [colors.headerStart, colors.headerEnd] as const,
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
};

export const buttonGradients = {
  primary: [colors.primaryDark, colors.primary] as const,
  danger: [colors.danger, colors.danger] as const,
  grey: [colors.muted, colors.muted] as const,
};

export const buttonDirection = {
  start: { x: 0, y: 0 },
  end: { x: 1, y: 0 },
};