import Imageauth from "../../../components/image-auth/Imageauth";
import { Link } from "react-router";
import { ErrorMessage , Field, Form, Formik,    } from "formik";
import axios from "axios";
import { validationSchema } from "../../../schemas/signup-schemas";
import toast from "react-hot-toast";
export default function Signup() {


		async function handelregester(values){
			await axios.post("http://localhost:1337/api/auth/local/register",{ email: values.email, username: values.username, password: values.password})
			.then((res)=>console.log(res),toast.success("ok"))
			.catch((err)=>console.log(err),toast.error("ddd"))
		}

	return (
		<div className="p-15 justify-around flex gap-20.5">
			{/* left side */}
			<div className="w-100 flex flex-col justify-center  ">
				<div className="flex items-center flex-col ">
					<h2 className="font-semibold  text-[36px]">Creat Account</h2>
					<p className="text[18px] font-normal">Creat a new account for free</p>
				</div>
				{/* form */}
				<Formik  validationSchema = {validationSchema} initialValues={{ username:"", email:"", password:"",}}  onSubmit={(values) => {handelregester(values)}}>
					<Form className="mt-10 flex flex-col gap-8  ">
					
					{/* inputs-form */}
					<div className="flex flex-col gap-6">
						{/* input-name */}
						<div className="flex flex-col">
							<label htmlFor="name" className="mb-3 font-semibold">
								Name
							</label>
							<Field
								name="username"
								
								type="text"
								id="name"
								placeholder="Ahmed Mohamed"
								className="py-5 ps-4 border text-black border-[#00000033] rounded-4xl"
							/>
							<ErrorMessage component="div" name="username" className="text-red-600 ps-3 pb-0"/>
						</div>
						{/* input-emil */}
						<div className="flex flex-col">
							<label htmlFor="name" className="mb-3 font-semibold">
								Email
							</label>
							<Field
								name="email"

								type="text"
								id="name"
								placeholder="Ahmed Mohamed"
								className="py-5 ps-4 border border-[#00000033] rounded-4xl"
							/>
							<ErrorMessage component="div" name="email" className="text-red-600 ps-3 pb-0"/>
						</div>
						{/* input-password */}
						<div className="flex flex-col">
							<label htmlFor="name" className="mb-3 font-semibold">
								Password
							</label>
							<Field
								name="password"
		
								type="text"
								id="name"
								placeholder="Ahmed Mohamed"
								className="py-5 ps-4 border border-[#00000033] rounded-4xl"
							/>
							<ErrorMessage component="div" name="password" className="text-red-600 ps-3 pb-0"/>

						</div>
					</div>
					{/* button-register */}
					<div>
						<button type="submit" className="bggreen text-white rounded-xl py-[14.5px] w-full">
							register
						</button>
					</div>
					{/* input if email available */}
					<div className="flex justify-center">
						<p>Already have an account?</p>
						<Link to={"/login"} className="clgreen">
							Login
						</Link>
					</div>
					</Form>
				</Formik>
			</div>
			{/* right side */}
			<div className="sm:hidden md:hidden lg:block xl:block">
				<Imageauth />
			</div>
		</div>
	);
}
