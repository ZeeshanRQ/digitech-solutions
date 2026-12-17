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
    value: 10,
    suffix: "+",
    label: "Years of experience",
    note: "Combined founding team",
  },
  {
    kind: "text",
    text: "Fast replies",
    label: "Support",
    note: "in your time zone",
  },
  {
    kind: "numeric",
    value: 15,
    label: "Services offered",
    note: "Marketing + engineering",
  },
  {
    kind: "numeric",
    value: 100,
    suffix: "+",
    label: "Projects delivered",
    note: "Web, software & marketing",
  },
];