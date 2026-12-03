import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, sizes, spacing, fontWeights, cardShadow } from "../constants/theme";
import { texts } from "../constants/texts";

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
          <Text style={styles.statNumber}>{total}</Text>
          <Text style={styles.statLabel}>{texts.statsTotal}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <Text style={[styles.statNumber, styles.boughtNumber]}>{bought}</Text>
          <Text style={styles.statLabel}>{texts.statsBought}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <Text style={[styles.statNumber, styles.leftNumber]}>{left}</Text>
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
    backgroundColor: colors.card,
    borderRadius: sizes.radius,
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
  },
  boughtNumber: {
    color: colors.primary,
  },
  leftNumber: {
    color: colors.accentDark,
  },
  statLabel: {
    fontSize: sizes.fontSmall,
    color: colors.muted,
    marginTop: spacing.tiny,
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
    color: colors.muted,
    marginTop: spacing.small,
    textAlign: "right",
  },
});

export default StatsCard;