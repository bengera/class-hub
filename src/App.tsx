import { useEffect, useState } from "react";
import data from "../data.json";
// STYLES
import "./scss/main.scss";
// TYPES
import type { Student } from "./types/student";
// COMPONENTS
import { Register } from "./components/Register";
import { Header } from "./components/Header";
import { Overview } from "./components/Overview";

function App() {
  const [studentList, setStudentList] = useState<Student[]>(() => {
    try {
      const storedList = localStorage.getItem("students");
      if (!storedList) {
        return data.studentlist as Student[];
      }
      return JSON.parse(storedList);
    } catch (err) {
      console.log(err);
      return data.studentlist as Student[];
    }
  });

  useEffect(
    function () {
      localStorage.setItem("students", JSON.stringify(studentList));
    },
    [studentList],
  );

  const [newStudent, setNewStudent] = useState<string>("");
  const [overlay, setOverlay] = useState<boolean>(false);

  return (
    <div className="app">
      <div className={overlay === true ? "overlay show" : "overlay"}></div>
      <main className="dashboard">
        <Header />
        <div className="sections">
          <Register
            studentList={studentList}
            setStudentList={setStudentList}
            newStudent={newStudent}
            setNewStudent={setNewStudent}
            setOverlay={setOverlay}
          />
          <Overview studentList={studentList} />
        </div>
      </main>
    </div>
  );
}

export default App;
