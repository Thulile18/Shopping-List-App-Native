export const colors = {
  background: "#F3F6F4",
  headerStart: "#0B3D1E",
  headerEnd: "#2E7D32",
  headerSubtitle: "#C8E6C9",
  headerBadge: "rgba(255, 255, 255, 0.2)",
  primary: "#2E7D32",
  primaryLight: "#E6F4EA",
  accent: "#FFB300",
  accentDark: "#E65100",
  accentLight: "#FFF4D6",
  danger: "#D32F2F",
  dangerLight: "#FDECEA",
  text: "#1B2A22",
  muted: "#7A8A80",
  border: "#DCE5DF",
  card: "#FFFFFF",
  inputBackground: "#F3F6F4",
  progressTrack: "#C8E6C9",
  white: "#FFFFFF",
  black: "#000000",
};

export const spacing = {
  tiny: 2,
  small: 8,
  medium: 12,
  large: 16,
  xLarge: 24,
  huge: 40,
};

export const sizes = {
  radius: 18,
  buttonRadius: 12,
  pillRadius: 20,
  headerRadius: 32,
  headerTop: 64,
  headerBottom: 60,
  statsOverlap: 36,
  fontSmall: 13,
  fontText: 16,
  fontName: 18,
  fontHeading: 20,
  fontStat: 28,
  fontTitle: 32,
  checkbox: 32,
  checkboxBorder: 2,
  iconButton: 40,
  icon: 22,
  headerIcon: 26,
  headerBadge: 52,
  countBadge: 28,
  progressHeight: 10,
  dividerHeight: 40,
  dividerWidth: 1,
  borderWidth: 1,
  accentStripe: 6,
  emptyCircle: 110,
  emptyIcon: 52,
};

export const fontWeights = {
  medium: "600",
  bold: "700",
} as const;

// One shadow shared by every card (Repetition)
export const cardShadow = {
  shadowColor: colors.black,
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.1,
  shadowRadius: 6,
  elevation: 4,
};

export const headerGradient = {
  colors: [colors.headerStart, colors.headerEnd] as const,
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
};