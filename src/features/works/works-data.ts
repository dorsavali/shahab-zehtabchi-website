import type { ReactNode } from "react";

export type ProjectImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  title: string;
  detailTitle?: string | null;
  content: { image?: ProjectImage; text?: ReactNode }[];
};

export type WorkGroup = { id: string; label: string; projects: Project[] };
