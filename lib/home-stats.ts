import { trustedClientCount } from "@/lib/clients";

export type NumericHomeStat = {
  kind: "numeric";
  value: number;
  suffix?: string;
  label: string;
  note: string;
};

export type TextHomeStat = {
  kind: "text";
  text: string;
  label: string;
  note: string;
};

export type HomeStat = NumericHomeStat | TextHomeStat;

/** Verifiable homepage metrics — no placeholder figures */
export const homeStats: HomeStat[] = [
  {
    kind: "numeric",
    value: 11,
    label: "Service lines",
    note: "Marketing + engineering",
  },
  {
    kind: "numeric",
    value: 90,
    suffix: "+",
    label: "Lighthouse mobile target",
    note: "Performance-first builds",
  },
  {
    kind: "numeric",
    value: trustedClientCount,
    label: "Brands served",
    note: "From the TAAQ Solutions client network",
  },
  {
    kind: "text",
    text: "Lahore",
    label: "Lahore-based studio",
    note: "Serving Pakistan & abroad",
  },
];