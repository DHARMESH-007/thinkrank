import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date: string | Date) => {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

export const getRandomInterviewCover = () => {
  const covers = ["/cover1.jpg", "/cover2.jpg", "/cover3.jpg"];
  return covers[Math.floor(Math.random() * covers.length)];
};