
import { Button, Form } from 'react-bootstrap'
import './StudentForm.css'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';
import { formSchema } from '../../schema/FormSchema';
// import { useForm } from 'react-hook-form'
import {z} from 'zod'
import { useEffect} from 'react';
import React from 'react';


type FormData = z.infer<typeof formSchema>

type StudentFormType = {
    handleStudentSubmit:(Student:FormData)=>void,
    editHandling:FormData|null;
    refForm: React.RefObject<HTMLDivElement | null>;
    clearEdit : ()=>void; 
}

const StudentForm = React.memo(({handleStudentSubmit,editHandling,refForm,clearEdit}:StudentFormType) => {

    const {register, handleSubmit,reset ,formState:{errors,touchedFields},watch} = useForm<FormData>({
        defaultValues:{
            id:0,
            studentname:"",
            email:"",
            dob:"",
            age:"",
            enrollmentdate:"",
            course: undefined,
            phonenumber:"",
            photo:"",
            status:undefined
        },
    resolver:zodResolver(formSchema), mode:"onChange"});

    const dobD = new Date(watch("dob")).getFullYear();
    const currnetDate = new Date().getFullYear();
    const age = (currnetDate-  dobD).toString();

    const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (error) => reject(error);
    });
    };



    const onSubmitHandler =async (data:FormData)=>{
        const file = data.photo[0];
        const base64 = await fileToBase64(file);

        console.log({...data, age:age});

        handleStudentSubmit({...data, age:age, photo:base64});
        
        reset({
            id:0,
            studentname:"",
            email:"",
            dob:"",
            age:"",
            enrollmentdate:"",
            course: undefined,
            phonenumber:"",
            photo:"",
            status:undefined
        });
    }

    useEffect(() => {
        if (editHandling) {
            reset(editHandling);
        }
    }, [editHandling, reset]);

    const handleClose = ()=>{
        reset({
            id:0,
            studentname:"",
            email:"",
            dob:"",
            age:"",
            enrollmentdate:"",
            course: undefined,
            phonenumber:"",
            photo:"",
            status:undefined
        });

        clearEdit();
    }

    console.log("Form");


    return (
        <div ref={refForm}>
            <h1 className='formHeader'>Student Register Form</h1>

            <Form onSubmit={handleSubmit(onSubmitHandler)} className='studentForm' >
                {/* StudentName  */}
                <Form.Group >
                    <Form.Label>StudentName</Form.Label>
                    <Form.Control 
                        type="text" 
                        placeholder="Enter the StudentName" 
                        {...register("studentname")} 
                        isInvalid={!!errors.studentname}
                        isValid={!errors.studentname && touchedFields.studentname && !!watch("studentname")}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.studentname?.message}
                    </Form.Control.Feedback>
                </Form.Group> <br />

                 {/* Email  */}
                <Form.Group >
                    <Form.Label>Email</Form.Label>
                    <Form.Control 
                        type="email" 
                        placeholder="Enter the Email"  
                        {...register("email")}
                        isInvalid={!!errors.email}
                        isValid={touchedFields.email && !errors.email && !!watch("email")}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.email?.message}
                    </Form.Control.Feedback>
                </Form.Group> <br />

                {/* Date of Birth  */}
                <Form.Group >
                    <Form.Label>Date Of Birth</Form.Label>
                    <Form.Control 
                        style={{width:'200px'}}  
                        type="date" max={new Date().toISOString().split('T')[0]} 
                        {...register("dob")}
                        isInvalid={!!errors.dob}
                        isValid={touchedFields.dob && !errors.dob && !!watch("dob")}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.dob?.message}
                    </Form.Control.Feedback>
                </Form.Group> <br />

                {/* Age  */}
                <Form.Group >
                    <Form.Label>Age</Form.Label>
                    <Form.Control 
                        type="number" 
                        placeholder="Enter the Age" 
                        readOnly
                        value={watch("dob") ?  (new Date().getFullYear() -  new Date(watch("dob")).getFullYear()).toString() : "0"}
                        {...register("age")}
                        // isInvalid={!!errors.age}
                        // isValid={!errors.age && !!watch("age")}
                    />
                    <Form.Text className='text-warning'>This field is Auto Age Calculator. So Please Select the valid DOB in above Calender (Date of Birth)</Form.Text>
                    {/* <Form.Control.Feedback type="invalid">
                        {errors.age?.message}
                    </Form.Control.Feedback> */}
                </Form.Group> <br />


                {/* Enrollment Date */}
                <Form.Group >
                    <Form.Label>Enrollment Date</Form.Label>
                    <Form.Control 
                        style={{width:'200px'}}  
                        type="date" max={new Date().toISOString().split('T')[0]} 
                        {...register("enrollmentdate")}
                        isInvalid={!!errors.enrollmentdate}
                        isValid={touchedFields.enrollmentdate && !errors.enrollmentdate && !!watch("enrollmentdate")}
                    />
                    {/* <Form.Control.Feedback type="invalid">
                        error message
                    </Form.Control.Feedback> */}
                </Form.Group> <br />

                 {/* Course  */}
                <Form.Group >
                    <Form.Label>Course</Form.Label>
                    <Form.Select {...register("course")}
                        isInvalid={!!errors.course}
                        // isValid={touchedFields.course && !errors.course && !watch("course")}
                        >
                            
                        <option value="">-- Select --</option>
                        {[".NET full Stack", "Cyber Security", "Artifical Intelligence", "Cloud Computing", "Manual Testing"].map((c,index)=>(
                            <option key={index} value={c}>{c}</option>
                        ))}
                    </Form.Select>
                    
                    <Form.Control.Feedback type="invalid">
                        {errors.course?.message}
                    </Form.Control.Feedback>
                </Form.Group> <br />

                {/* Phone Number  */}
                <Form.Group >
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control 
                        type="text" 
                        placeholder="Enter the Phone Number" 
                         {...register("phonenumber")} 
                        isInvalid={!!errors.phonenumber}
                        isValid={!errors.phonenumber && touchedFields.phonenumber && !!watch("phonenumber")}
                    />
                    <Form.Text className='text-warning'>Phone Number formate: 9987654321</Form.Text>
                    <Form.Control.Feedback type="invalid">
                        {errors.phonenumber?.message}
                    </Form.Control.Feedback>
                </Form.Group> <br />


                {/* Student Photo  */}
                 <Form.Group >
                    <Form.Label>Student Photo</Form.Label>
                    <Form.Control 
                        type="file" 
                        placeholder="Upload student Photo" 
                         {...register("photo")} 
                        isInvalid={!!errors.photo}
                        // isValid={!errors.photo && touchedFields.photo && !!watch("photo")}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.photo?.message as string}
                    </Form.Control.Feedback>

                </Form.Group> <br />

               <Form.Group >
                    <Form.Label>Status</Form.Label>
                    <div>
                        {["Active", "InActive"].map((Status, index)=>(
                            <Form.Check
                                key={index}
                                type="radio"
                                // name="Status"
                                label={Status}
                                value={Status}
                                {...register("status")}
                                // isInvalid={!!errors.status}
                                isValid={touchedFields.status && !errors.status && !!watch("status")}
                            />
                        ))}
                    </div>
                    {errors.status && (
                        <p style={{color:"red"}}>{errors.status?.message}</p>
                    )}
                </Form.Group> <br />

                <div className="button">
                    <Button className='border-0 p-2'  type="submit">{editHandling ? "Update" : "Submit"}</Button>
                    {editHandling ? <Button variant='secondary' onClick={handleClose}>Close</Button> : ""}
                </div>
            </Form>

        </div>
    )
});

export default StudentForm



