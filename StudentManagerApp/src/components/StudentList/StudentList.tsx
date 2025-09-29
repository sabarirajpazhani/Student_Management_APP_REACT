import {Badge, Button, Form, Table } from 'react-bootstrap'
import './StudentList.css'
import type { FormData } from '../../schema/FormSchema'
import React, { useMemo, useState } from 'react'
import DateRangePicker from 'rsuite/DateRangePicker';
import 'rsuite/DateRangePicker/styles/index.css';
import { Stack } from 'rsuite';
// import { setDate } from 'date-fns';


type DateRange = [Date, Date];

type studentDataType = {
    studentData: FormData[],
    deletedStudent:(Student :FormData)=>void,
    editeHandler:(Student :FormData)=>void,
    scroll : ()=>void
}
const StudentList = React.memo(({studentData,deletedStudent,editeHandler, scroll}:studentDataType) => {
    const [search, setSearch] = useState<string>("");
    const [sorting, setSorting]  = useState<string>("");
    const [datePicker, setDatePicker] = useState<DateRange | null> (null);  


    console.log(datePicker);

    const showStudents = useMemo(() => {
        let data = [...studentData];

        // sorting
        if (sorting === "Age") {
            data.sort((a,b)=>(a.age < b.age ? -1 : 1))
        } else if (sorting === "Studentname") {
            data.sort((a,b)=>(a.studentname < b.studentname ? -1 : 1))
        } else if (sorting === "enrollmentdate") {
            data.sort(
            (a, b) =>
                new Date(a.enrollmentdate).getTime() -
                new Date(b.enrollmentdate).getTime()
            );
        }

        // searching
        if (search.trim() !== "") {
            data = data.filter(student =>
            student.studentname.toLowerCase().includes(search.toLowerCase())
            );
        }

        //Date Picker
        if(datePicker){
            data = data.filter(stud =>new Date(stud.dob) >= datePicker[0] && new Date(stud.dob) <= datePicker[1]);
        }

        return data;
    }, [studentData, sorting, search, datePicker]);


    // const sorted = [...sorting].sort((a,b)=>(a. < b? -1 : 1))

    
//     if(sorting === "Age"){
//             studentData = [...studentData].sort((a,b)=>(a.age < b.age ? -1 : 1))
//     }

//     if(sorting === "Studentname"){
//          studentData = [...studentData].sort((a,b)=>(a.studentname < b.studentname ? -1 : 1))
//     }

//     if(sorting === "enrollmentdate"){
//         studentData = [...studentData].sort((a,b)=>(a.enrollmentdate < b.enrollmentdate ? -1 : 1))
//     }

//     const searching = useMemo(() => {
//     return studentData.filter(student => {
//         const searchStudent = student.studentname.toLowerCase().includes(search.toLowerCase());
//         return  searchStudent;
//     });
//   }, [studentData, search]);

    const handleDelete =(student:FormData)=>{
        console.log(student.id +"-----")
        deletedStudent(student);
    }

    const handleEdit=(student:FormData)=>{
        editeHandler(student);
        scroll();
    }

    
    console.log("List")
  return (
    <div>
      <h1 className='listHeader'>Students Details</h1>
      <div className='filterSearch p-5'>
        <div >
            <h5 className='nameSearch'>Search by Name</h5>
            <Form.Control
            type="text"
            placeholder="Search by username"
            className=""
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
        </div>

        <div>
            <h5 className='dobFilter'>DOB Filter</h5>
            {/* <DateRangePicker format="MM/dd/yyyy" character=" – " /> */}
            <Stack className='date' spacing={10} direction="column" alignItems="flex-start">
                <DateRangePicker
                    value={datePicker}
                    onChange={(value: DateRange | null) => {
                        setDatePicker(value);
                        console.log(value);
                    }}
                    format="yyyy-MM-dd"
                    character=" – "
                />
            </Stack>
            
        </div>

        <div>
            <h5 className='sortFilter'>Sort</h5>
            <Form.Select value={sorting} onChange={(e) => setSorting(e.target.value)}>
                <option>-- Select --</option>
                {["Studentname", "Age", "enrollmentdate"].map((c,index)=>(
                <option key={index} value={c}>{c}</option>
                ))}
            </Form.Select>
        </div>

        
      </div>

      <div className='tableStyle'>
        <Table className="p-3 " striped bordered hover variant='dark'>
        <thead>
            <tr>
                <th>ID</th>
                <th>StudentName</th>
                <th>Email</th>
                <th>Date of Birth</th>
                <th>Age</th>
                <th>Enrollment Date</th>
                <th>Course</th>
                <th>Phone Number</th>
                <th>Student Photo</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
        </thead>
        
        <tbody>
            {showStudents.length==0? <tr>
                <td colSpan={10} ><h2 className='notFound'>No students found</h2></td>
            </tr> : ""}
           {showStudents.map((stud,index)=>(
                    <tr key={index}>
                        <td>{stud.id}</td>
                        <td>{stud.studentname}</td>
                        <td>{stud.email}</td>
                        <td>{stud.dob}</td>
                        <td>{stud.age}</td>
                        <td>{stud.enrollmentdate}</td>
                        <td>{stud.course}</td>
                        <td>{stud.phonenumber}</td>  
                        <td><img src={stud.photo} style={{width: '80px',height: '80px',objectFit: 'cover',borderRadius: '8px',display:'block', margin: '0 auto'}}/></td>  
                        <td className='status'>{stud.status === "Active" ? <Badge className='mx-1' bg="success" key={index}>{stud.status}</Badge> : <Badge className='mx-1' bg="danger" key={index}>{stud.status}</Badge> }</td>
                        <td className='btns'>
                            <Button  onClick={()=>handleEdit(stud)} className="btn-warning ">Edit</Button>
                            <Button onClick={()=>handleDelete(stud)} className='btn-danger'>Delete</Button>
                        </td>
                    </tr>
                ))}
        </tbody>
        </Table>
      </div>
    </div>
  )
}
)
export default StudentList
