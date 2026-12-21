import type { Student } from "../types/student";

interface OverviewProps {
  studentList: Student[];
}

export function Overview({ studentList }: OverviewProps) {
  const lowPartNum = studentList.filter(
    (student) => student.participation < 2,
  ).length;

  const followUpNum = studentList.filter((student) => student.followUp).length;

  const needHelpNum = studentList.filter(
    (student) => student.understanding === "needsSupport",
  ).length;

  return (
    <div className="overview">
      <div className="overview-snapshot">
        <h2 className="overview__heading">Lesson snapshot</h2>
        <div className="number-data">
          <div className="number-data__container">
            <img
              src="students-icon.svg"
              alt="student icon"
              className="number-data__icon"
            />
            <div className="number-data__container-right">
              <p className="number-data__total-number">{studentList.length}</p>
              <p className="number-data__total__description">Total Students</p>
            </div>
          </div>
          <div className="number-data__container">
            <img
              src="low-participaton-icon.svg"
              alt="low participation icon"
              className="number-data__icon"
            />
            <div className="number-data__container-right">
              <p className="number-data__total-number">{lowPartNum}</p>
              <p className="number-data__total__description">
                Low Participation
              </p>
            </div>
          </div>
          <div className="number-data__container">
            <img src="flag.svg" alt="flag icon" className="number-data__icon" />
            <div className="number-data__container-right">
              <p className="number-data__total-number">{followUpNum}</p>
              <p className="number-data__total__description">
                Follow-up flagged
              </p>
            </div>
          </div>
          <div className="number-data__container">
            <img
              src="need-support-icon.svg"
              alt="needs support icon"
              className="number-data__icon"
            />
            <div className="number-data__container-right">
              <p className="number-data__total-number">{needHelpNum}</p>
              <p className="number-data__total__description">Need support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
