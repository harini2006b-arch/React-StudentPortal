// import logo from './logo.svg';
// import './App.css';
// import Header from './components/Header';
// import { useEffect, useState } from 'react';
// import axios from 'axios';
// function App() {
//   const [students, setStudents]=useState([])
 
//   useEffect(()=>{
//     getStudents()
//   }, [])

//   const getStudents=async ()=>{
//     // const res=await axios.get("http://localhost:5000/api/students1"); //http://127.0.0.1

//         const res=await axios.get("http://localhost:5075/api/student"); //http://127.0.0.1

//     //console.log(res.data);
//     setStudents(res.data);
//   }
 
//   const saveStudent=async (student)=>{
//         //const res=await axios.post("http://localhost:5000/api/students1", student);
        
//         const res=await axios.post("http://localhost:5075/api/student");


//         console.log(res);
//         getStudents();        
//   }
//  //console.log(students);
 
// async function deleteStud(id){
//         const res=await axios.delete(`http://localhost:5075/api/students/${id}`);  //string representation
//         console.log(res);
//         getStudents();
//    }

//    const updateStudent=async(s)=>{
//         const res=await axios.put(`http://localhost:5075/api/students/${s.id}`);  //string representation
//         console.log(res);
//         getStudents();
//    }

//   return (
//     <Header students={students} 
//          saveStudent={saveStudent}
//          deleteStud={deleteStud}
//          updateStudent={updateStudent}
// >
//     </Header>
//   );
// }


// export default App;




import './App.css';
import Header from './components/Header';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {

  const openPdf=()=>{
    window.open("http://localhost:5075/api/student/pdf","_blank");
  }

  const [students, setStudents] = useState([]);

  useEffect(() => {
    getStudents();
  }, []);

  // GET ALL
  const getStudents = async () => {
    const res = await axios.get(
      "http://localhost:5075/api/student"
    );

    setStudents(res.data);
  };

  // GET BY ID
  const getStudentById = async (id) => {
    const res = await axios.get(
      `http://localhost:5075/api/student/${id}`
    );

    console.log(res.data);
    return res.data;
  };

  // INSERT
  const saveStudent = async (student) => {

    const res = await axios.post(
      "http://localhost:5075/api/student",
      student
    );

    console.log(res);

    getStudents();
  };

  // DELETE
  const deleteStud = async (id) => {

    const res = await axios.delete(
      `http://localhost:5075/api/student/${id}`
    );

    console.log(res);

    getStudents();
  };

  // UPDATE
  const updateStudent = async (student) => {

    const res = await axios.put(
      "http://localhost:5075/api/student",
      student
    );

    console.log(res);

    getStudents();
  };


  

  return (
    <Header
      students={students}
      saveStudent={saveStudent}
      deleteStud={deleteStud}
      updateStudent={updateStudent}
      getStudentById={getStudentById}
      openPdf={openPdf}
    />
  );
}

export default App;
