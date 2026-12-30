export type TimelineProps = {
  title: string;
  companies?: {
    name: string;
    href: string;
  }[];
  time: {
    start: string;
    end: string;
  };
};