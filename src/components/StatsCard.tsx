import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, sizes, spacing, fontWeights, cardShadow } from "../constants/theme";
import { texts } from "../constants/texts";
import { icons } from "../constants/icons";

type Props = {
  total: number;
  bought: number;
};

function StatsCard({ total, bought }: Props) {
  const left = total - bought;

  let percent = 0;
  if (total > 0) {
    percent = (bought / total) * 100;
  }

  return (
    <View style={styles.card}>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Ionicons name={icons.total} size={sizes.statIcon} color={colors.primaryDark} />
          <Text style={styles.statNumber}>{total}</Text>
          <Text style={styles.statLabel}>{texts.statsTotal}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <Ionicons name={icons.bought} size={sizes.statIcon} color={colors.primary} />
          <Text style={styles.statNumber}>{bought}</Text>
          <Text style={styles.statLabel}>{texts.statsBought}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <Ionicons name={icons.left} size={sizes.statIcon} color={colors.accentDark} />
          <Text style={styles.statNumber}>{left}</Text>
          <Text style={styles.statLabel}>{texts.statsLeft}</Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percent}%` }]} />
      </View>
      <Text style={styles.progressText}>
        {Math.round(percent)}
        {texts.percentDone}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardGlass,
    borderRadius: sizes.radius,
    borderWidth: sizes.borderWidth,
    borderColor: colors.white,
    padding: spacing.large,
    ...cardShadow,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.large,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: sizes.fontStat,
    fontWeight: fontWeights.bold,
    color: colors.text,
    marginTop: spacing.tiny,
  },
  statLabel: {
    fontSize: sizes.fontSmall,
    color: colors.muted,
  },
  divider: {
    width: sizes.dividerWidth,
    height: sizes.dividerHeight,
    backgroundColor: colors.border,
  },
  progressTrack: {
    height: sizes.progressHeight,
    backgroundColor: colors.progressTrack,
    borderRadius: sizes.progressHeight,
    overflow: "hidden",
  },
  progressFill: {
    height: sizes.progressHeight,
    backgroundColor: colors.primary,
    borderRadius: sizes.progressHeight,
  },
  progressText: {
    fontSize: sizes.fontSmall,
    fontWeight: fontWeights.medium,
    color: colors.text,
    marginTop: spacing.small,
    textAlign: "right",
  },
});

export default StatsCard;
