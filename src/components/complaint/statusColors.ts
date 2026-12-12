import type { StatusColorSet } from "@/domain/statusConfig";
import { colors } from "@/theme";

export type StatusColors = {
  bg: string;
  fg: string;
  border: string;
  card: string;
};

// Some sets have no border or card color. They get the neutral surface ones.
export function getStatusColors(colorSet: StatusColorSet): StatusColors {
  const set = colors.status[colorSet];

  return {
    bg: set.bg,
    fg: set.fg,
    border: "border" in set ? set.border : colors.border,
    card: "card" in set ? set.card : colors.surface,
  };
}
