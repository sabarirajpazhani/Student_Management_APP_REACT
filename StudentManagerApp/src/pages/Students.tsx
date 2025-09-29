import { useCallback, useEffect, useRef, useState } from 'react'
import StudentForm from '../components/StudentForm/StudentForm'
import useLocalStorage from '../hooks/useLocalStorage'
// import StudentList from '../components/StudentList/StudentList'
import type {FormData} from '../schema/FormSchema'
import { toast } from 'react-toastify'
import StudentList from '../components/StudentList/StudentList'
import { Button, Modal } from 'react-bootstrap'

const Students = () => {
    const [studentData, setStudentData] = useLocalStorage<FormData[]>("Students",[]);
    const [editData, setEditDate] = useState<FormData |null>(null);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [deleteStudent, SetDeleteUser] = useState<FormData>({
            id:0,
            studentname:"",
            email:"",
            dob:"",
            age:"",
            enrollmentdate:"",
            course:".NET full Stack",
            phonenumber:"",
            photo:"",
            status:"Active"
        });

    const formRef = useRef<HTMLDivElement>(null);

    const scrollForm=()=>{
        formRef.current?.scrollIntoView({behavior:'smooth'});
    }

    const addStudent =useCallback((Student:FormData)=>{
        if(editData){
          
            setStudentData(prev=>prev.map(s => s.id === Student.id ? Student : s));
            setEditDate(null);
            toast.success("Student has been Successfully Updated!", {
                position: "top-right",
                theme: "dark",
            }); 

        }
        else{
                if(studentData.some((stud)=>stud.email === Student.email)){
                  console.log(editData);
                  toast.warning("Student already Registered!", {
                            position: "top-right",
                            theme: "dark",
                  }) ;
                }
                else{
                  const studID = studentData.length==0 ? 1 : (studentData[studentData.length-1].id)+1;
                  setStudentData(prev=>[...prev,{...Student,id:studID}]);
                  toast.success("Student has been Successfully Registered!", {
                              position: "top-right",
                              theme: "dark",
                  }) ;

                }
        }
    },[editData,studentData,setStudentData, setEditDate]);

    console.log("Parent")

    const onClickDelete =useCallback((deleteUserID:number)=>{
        
        setStudentData(prev=>prev.filter((d)=>d.id!=deleteUserID));
        setShow(prev=>!prev);
        toast.success(`Student has been Deleted Successfully !`, {
            position: "top-right",
            theme: "dark",
        });
    },[])

    useEffect(()=>{
        setShow(prev=>!prev);
    },[deleteStudent,SetDeleteUser])

    return (
        <div>
        <StudentForm 
            handleStudentSubmit={addStudent}
            editHandling={editData}
            refForm={formRef}
            clearEdit = {()=>setEditDate(null)}
        />
        <StudentList 
            studentData = {studentData}
            deletedStudent={SetDeleteUser}
            editeHandler ={setEditDate}
            scroll = {scrollForm}
        />

        <Modal
          show={show}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header className='bg-white text-black' closeButton>
            <Modal.Title className='bg-white'>
              Confirmation
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className='bg-white text-black'>
            <h4  className='bg-white text-danger'>{`If you want to delete the ${deleteStudent.studentname}`}?</h4>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button onClick={()=>onClickDelete(deleteStudent.id)} variant="danger">Delete</Button>
          </Modal.Footer>
        </Modal>
      </div>
    )
}



export default Students
