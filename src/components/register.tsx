import { useEffect, useState } from "react";
import { AddStudentModal } from "./modals/AddStudentModal";
import { EditStudentModal } from "./modals/EditStudentModal";
import type { Student } from "../types/student";
import { NotesModal } from "./modals/NotesModal";

interface RegisterProps {
  studentList: Student[];
  setStudentList: React.Dispatch<React.SetStateAction<Student[]>>;
  newStudent: string;
  setNewStudent: React.Dispatch<React.SetStateAction<string>>;
  setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
}

export function Register({
  studentList,
  setStudentList,
  newStudent,
  setNewStudent,

  setOverlay,
}: RegisterProps) {
  function handleAddStudent(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(e);

    const profileColors = [
      "profilePink",
      "profilePurple",
      "profileTeal",
      "profileSky",
      "profileOrange",
      "profileGreen",
      "profileIndigo",
      "profileRed",
      "profileCyan",
      "profileAmber",
      "profileViolet",
      "profileRose",
    ];

    const randomIndex = Math.floor(Math.random() * profileColors.length);
    const randomColor = profileColors[randomIndex];
    const capitilzedName =
      newStudent.charAt(0).toUpperCase() + newStudent.slice(1);

    const newStudentData: Student = {
      id: crypto.randomUUID(),
      name: newStudent,
      nameInitials: capitilzedName.trim(),
      participation: 0,
      understanding: "developing",
      followUp: false,
      notes: [],
      profileColor: randomColor,
    };

    setStudentList((prevList) => [...prevList, newStudentData]);
    console.log(newStudentData);
    setNewStudent("");
    setIsNewStudentModalOpen(false);
  }

  const [selectedFilterVal, setSelectedFilterVal] = useState<string>("all");
  const [selectedQuickFilter, setSelectedQuickFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [isNoteModalOpen, setIsNoteModalOpen] = useState<boolean>(false);
  const [isNewStudentModalOpen, setIsNewStudentModalOpen] =
    useState<boolean>(false);
  const [isEditStudentModalOpen, setIsEditStudentModalOpen] =
    useState<boolean>(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>("");

  const filteredNames = studentList.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase().trim()),
  );

  // const needsSupportNum = studentList.map((studen))

  const understandingOrder = {
    needsSupport: 0,
    developing: 1,
    secure: 2,
  };

  // FILTERING ON QUICK ACCESS FILTER PILL BUTTONS

  const needHelpNum = studentList.filter(
    (student) => student.understanding === "needsSupport",
  ).length;

  const followUpNum = studentList.filter((student) => student.followUp).length;

  const lowPartNum = studentList.filter(
    (student) => student.participation < 2,
  ).length;

  let filteredList = filteredNames;

  if (selectedQuickFilter === "needsSupport") {
    filteredList = filteredNames.filter(
      (student) => student.understanding === selectedQuickFilter,
    );
  } else if (selectedQuickFilter === "followUp") {
    filteredList = filteredNames.filter((student) => student.followUp);
  } else if (selectedQuickFilter === "lowParticipation") {
    filteredList = filteredNames.filter((student) => student.participation < 2);
  }

  // INTITAL SORTING ON RENDER

  const sortedStudents = [
    ...(selectedFilterVal ? filteredList : filteredNames),
  ].sort((a, b) => {
    if (selectedFilterVal === "participation-high") {
      return b.participation - a.participation || a.name.localeCompare(b.name);
    } else if (selectedFilterVal === "participation-low") {
      return a.participation - b.participation || a.name.localeCompare(b.name);
    } else if (selectedFilterVal === "needsSupport") {
      return (
        understandingOrder[a.understanding] -
          understandingOrder[b.understanding] || a.name.localeCompare(b.name)
      );
    } else if (selectedFilterVal === "needsFollowUp") {
      return (
        Number(b.followUp) - Number(a.followUp) || a.name.localeCompare(b.name)
      );
    } else {
      return a.name.localeCompare(b.name);
    }
  });

  function handleChangeFilter(e: React.ChangeEvent<HTMLSelectElement>) {
    setSelectedFilterVal(e.target.value);
  }

  function runComparison(num: number) {
    const emptyCircles = Math.max(0, 5 - num);

    return emptyCircles;
  }

  function incrementParticipation(targetStudent: Student) {
    setStudentList((prev) =>
      prev.map((studentCurrent) =>
        studentCurrent.id === targetStudent.id
          ? {
              ...studentCurrent,
              participation: studentCurrent.participation + 1,
            }
          : studentCurrent,
      ),
    );
  }

  function handleChangeUnderstanding(
    id: string,
    newUnderstanding: Student["understanding"],
  ) {
    setStudentList((prev) =>
      prev.map((studentCurrent) =>
        studentCurrent.id === id
          ? {
              ...studentCurrent,
              understanding: newUnderstanding,
            }
          : studentCurrent,
      ),
    );
  }

  function handleFollowUp(id: string, followUp: boolean) {
    setStudentList((prev) =>
      prev.map((studentCurrent) =>
        studentCurrent.id === id
          ? {
              ...studentCurrent,
              followUp: !followUp,
            }
          : studentCurrent,
      ),
    );
  }

  function handleOpenModal(id: string) {
    console.log("opening modal...");
    setSelectedStudentId(id);
    setIsNoteModalOpen(true);
  }

  function handleOpenEditModal(id: string) {
    console.log("opening student modal");
    setSelectedStudentId(id);
    setIsEditStudentModalOpen(true);
  }

  function handleEditName(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStudentList((prev) =>
      prev.map((student) =>
        student.id === selectedStudentId
          ? { ...student, name: newName }
          : student,
      ),
    );
    setIsEditStudentModalOpen(false);
    setNewName("");
  }

  function handleDeleteStudent(id: string) {
    console.log("handling deleting student");
    const updatedList = studentList.filter((student) => student.id !== id);
    setStudentList(updatedList);
    setIsEditStudentModalOpen(false);
  }

  function getFirstTwoLetters(fullName: string) {
    // console.log(fullName);
    return fullName
      .split(" ")
      .map((word, idx) => (idx < 2 ? word.charAt(0) : ""))
      .join("")
      .toUpperCase();
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setToastMessage(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    setOverlay(
      isNewStudentModalOpen || isNoteModalOpen || isEditStudentModalOpen,
    );
  }, [
    isNewStudentModalOpen,
    isNoteModalOpen,
    isEditStudentModalOpen,
    setOverlay,
  ]);

  return (
    <div className="student-register">
      {isNewStudentModalOpen && (
        <AddStudentModal
          handleAddStudent={handleAddStudent}
          newStudent={newStudent}
          setNewStudent={setNewStudent}
          setIsNewStudentModalOpen={setIsNewStudentModalOpen}
        />
      )}
      {toastMessage ? (
        <div className="toast">
          <p>Note Saved</p>
          <p className="toast__message">The note has been added</p>
        </div>
      ) : null}
      <div className="student-register__toolbar">
        <div className="student-register__info">
          <h2>Live Student Observations</h2>
          <p>
            Track participation, understanding, and follow-up during the lesson.
          </p>
        </div>
        <div className="buttons-container">
          <button
            className={
              selectedQuickFilter === "all"
                ? "button btn-filter__all active"
                : "button btn-filter__all"
            }
            onClick={() => {
              setSelectedQuickFilter("all");
            }}
          >
            {`All students (${filteredNames.length})`}
          </button>

          <button
            className={
              selectedQuickFilter === "needsSupport"
                ? "button btn-filter__needs-support active"
                : "button btn-filter__needs-support"
            }
            onClick={() => {
              setSelectedQuickFilter("needsSupport");
            }}
          >
            <span
              className="circle"
              style={{ backgroundColor: "#e05263" }}
            ></span>
            {`Needs Support (${needHelpNum})`}
          </button>
          <button
            className={
              selectedQuickFilter === "followUp"
                ? "button btn-filter__follow-up active"
                : "button btn-filter__follow-up"
            }
            onClick={() => setSelectedQuickFilter("followUp")}
          >
            {" "}
            <span
              className="circle"
              style={{ backgroundColor: "#e6a817" }}
            ></span>
            {`Follow-up (${followUpNum})`}
          </button>
          <button
            className={
              selectedQuickFilter === "lowParticipation"
                ? "button btn-filter__low-participation active"
                : "button btn-filter__low-participation"
            }
            onClick={() => setSelectedQuickFilter("lowParticipation")}
          >
            {" "}
            <span
              className="circle"
              style={{ backgroundColor: "#7c5ce7" }}
            ></span>
            {`Low Participation (${lowPartNum})`}
          </button>
        </div>

        <select
          value={selectedFilterVal}
          onChange={handleChangeFilter}
          className="student-register__dropdown"
        >
          <option disabled>Sort by:</option>
          <option value="name">name</option>
          <option value="participation-high">participation high</option>
          <option value="participation-low">participation low</option>
          <option value="needsSupport">needs support</option>
          <option value="needsFollowUp">needs follow up</option>
        </select>
        <input
          type="search"
          className="student-register__searchbar"
          placeholder="Search students"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="student-register__names-list">
        <table>
          {sortedStudents.length === 0 && (
            <tr>
              <td colSpan={5}>No students found</td>
            </tr>
          )}
          <thead>
            <tr className="top-row">
              {/* <th scope="col">#</th> */}
              {/* <th scope="col">Initials</th> */}
              <th scope="col">#</th>
              <th scope="col">Student</th>
              <th scope="col">Participation</th>
              <th scope="col">Understanding</th>
              <th scope="col">Follow-up</th>
              <th scope="col">Notes</th>
              <th scope="col">Edit</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map((student, idx) => {
              const participationNum = student.participation;
              const emptyCircles = runComparison(participationNum);

              return (
                <tr key={student.id}>
                  <th scope="row">
                    <p className="index">{idx + 1}</p>
                  </th>
                  <th scope="row" className="student-register__row-name">
                    <div className="student-register__row-name-inner-wrapper">
                      <span
                        className={`student-register__profile-initials ${student.profileColor}`}
                      >
                        {getFirstTwoLetters(student.name)}
                      </span>
                      <p className="student-register__name"> {student.name}</p>
                      <img
                        className="edit-icon-mobile"
                        src="edit-icon.svg"
                        alt="edit icon"
                        onClick={() => handleOpenEditModal(student.id)}
                      />
                    </div>
                  </th>

                  <td className="student-register__participation-cell">
                    <div className="student-register__participation-cell-inner">
                      <p className="student-register__mobile-text">
                        Participation
                      </p>
                      <div className="participation-circles">
                        {Array.from({
                          length: participationNum > 5 ? 5 : participationNum,
                        }).map((_, idx) => (
                          <div key={idx} className="circle circle--fill" />
                        ))}
                      </div>
                      <div className="participation-circles">
                        {Array.from({
                          length: emptyCircles,
                        }).map((_, idx) => (
                          <div key={idx} className="circle circle--empty"></div>
                        ))}
                      </div>
                      <button
                        className="actions__plus-participation"
                        onClick={() => incrementParticipation(student)}
                      >
                        +
                      </button>
                    </div>
                  </td>

                  <td className="student-register__understanding-cell">
                    <p className="student-register__mobile-text">
                      Understanding:
                    </p>
                    <select
                      className={`understanding understanding--${student.understanding}`}
                      value={student.understanding}
                      onChange={(e) =>
                        handleChangeUnderstanding(
                          student.id,
                          e.target.value as Student["understanding"],
                        )
                      }
                    >
                      <option
                        className="understanding__option option-secure"
                        value="secure"
                      >
                        <span
                          className="understanding__dot"
                          style={{ backgroundColor: "#34c38f" }}
                          aria-hidden="true"
                        ></span>
                        Secure
                      </option>
                      <option
                        className="understanding__option option-developing"
                        value="developing"
                      >
                        Developing
                      </option>
                      <option
                        className="understanding__option option-needsSupport"
                        value="needsSupport"
                      >
                        Needs Support
                      </option>
                    </select>
                  </td>

                  <td className="td-follow-up">
                    <p className="student-register__mobile-text">Follow-up</p>
                    <input
                      type="checkbox"
                      checked={student.followUp && true}
                      onChange={() =>
                        handleFollowUp(student.id, student.followUp)
                      }
                    />
                  </td>
                  <td className="cell-notes">
                    {isEditStudentModalOpen &&
                    student.id === selectedStudentId ? (
                      <EditStudentModal
                        handleEditName={handleEditName}
                        handleDeleteStudent={handleDeleteStudent}
                        setNewName={setNewName}
                        setIsEditStudentModalOpen={setIsEditStudentModalOpen}
                        student={student}
                        newName={newName}
                      />
                    ) : null}
                    <div className="cell-notes-inner">
                      <p className="cell-notes__text">
                        Notes:({`${student.notes.length}`})
                      </p>
                      <img
                        className="icon-note"
                        src="note-icon.svg"
                        alt="note icon"
                        onClick={() => handleOpenModal(student.id)}
                      />
                      {student.notes.length ? (
                        <span className="cell-notes-span">{`${student.notes.length}`}</span>
                      ) : null}
                    </div>
                    {isNoteModalOpen && student.id === selectedStudentId ? (
                      <NotesModal
                        setStudentList={setStudentList}
                        student={student}
                        setIsNoteModalOpen={setIsNoteModalOpen}
                        notes={notes}
                        setNotes={setNotes}
                        getFirstTwoLetters={getFirstTwoLetters}
                        setToastMessage={setToastMessage}
                      />
                    ) : null}
                  </td>
                  <td className="edit-cell">
                    <img
                      className="edit-icon"
                      src="edit-icon.svg"
                      alt="edit icon"
                      onClick={() => handleOpenEditModal(student.id)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="bottom-buttons-container">
        <button
          className="button"
          onClick={() => setIsNewStudentModalOpen(true)}
        >
          Add student +
        </button>
      </div>
    </div>
  );
}
