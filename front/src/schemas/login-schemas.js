 import * as yup from 'yup';


 export let loginvalidationSchema=yup.object({
    email:yup.string().email().required(),
    password:yup.string().min(6).required()
 })