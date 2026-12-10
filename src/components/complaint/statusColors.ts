import type { StatusColorSet } from "@/domain/statusConfig";
import { colors } from "@/theme";

export type StatusColors = {
  bg: string;
  fg: string;
  border?: string;
  card?: string;
};

export function getStatusColors(colorSet: StatusColorSet): StatusColors {
  const set = colors.status[colorSet];

  const result: StatusColors = {
    bg: set.bg,
    fg: set.fg,
  };

  if ("border" in set) {
    result.border = set.border;
  }

  if ("card" in set) {
    result.card = set.card;
  }

  return result;
}