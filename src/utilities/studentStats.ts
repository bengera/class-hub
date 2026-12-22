import type { Student } from "../types/student";

export function getLowParticipationCount(students: Student[]) {
  return students.filter((student) => student.participation < 2).length;
}

export function getFollowUpCount(students: Student[]) {
  return students.filter((student) => student.followUp).length;
}

export function getNeedHelpCount(students: Student[]) {
  return students.filter((student) => student.understanding === "needsSupport")
    .length;
}
