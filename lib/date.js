import { format, parseISO } from "date-fns";

export function formatProjectDate(dateString) {
  return format(parseISO(dateString), "LLLL yyyy");
}