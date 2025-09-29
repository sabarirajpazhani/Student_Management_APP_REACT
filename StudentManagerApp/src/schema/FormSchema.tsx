import {z} from 'zod';


export const formSchema = z.object({
    id: z.number(),

    studentname: z.string()
                .nonempty("StudentName is Required!")
                .min(3, "StudentName must be at least 3 Character!")
                .regex(/^[A-Za-z]{3,}( [A-Za-z]{3,})?$/, "Invalid StudentName Formate! Name must be Letter only"),

   email: z.string()
            .nonempty("Email is Required!")
            .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid Email Formate!"),

    dob: z.string().nonempty("Date of Birth is Required!")
        .refine((val)=>new Date().getFullYear()-new Date(val).getFullYear() > 5 , {
            message: "Age must be above 5! Please select the DOB Correctly",
        }),

    // age:  z.string()
    //       .min(1, "Please Select Age in the above Calender")
    //       .refine((val) => Number(val) > 5, {
    //         message: "Age must be above 5",
    //       }),
    age:  z.string(),
    
    enrollmentdate: z.string(),

    course: z.enum([".NET full Stack", "Cyber Security", "Artifical Intelligence", "Cloud Computing", "Manual Testing"],{error:"Please select the Course Name!"}),

    phonenumber: z.string().nonempty("Phone number is Required!").regex(/^\d{10}$/, "Invalid Phone Number!"),

     photo: z
    .any()
    .refine((files) => files?.length === 1, "Photo is required")
    .refine(
      (files) =>
        files?.[0]?.type === "image/jpeg" || files?.[0]?.type === "image/png",
      "Only JPEG/PNG images are allowed"
    ),

    // photo: z.any().refine((file)=>file instanceof FileList && file.length > 0,{
    //     message:"Please upload the Student Photo!"
    // }),

    // photo: z.instanceof(File, "Please upload a photo").nullable(),

    status: z.enum(["Active", "InActive"],{error:"Please select the Status!"}),
})

export type FormData = z.infer<typeof formSchema>;