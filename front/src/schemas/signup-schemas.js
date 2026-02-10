 import * as yup from 'yup';


 	export	let validationSchema =yup.object({
			username: yup.string().min(3).required("username is required"),
			email: yup.string().email().required("email is required"),
			password: yup.string().min(6).required("password is required"),
		})