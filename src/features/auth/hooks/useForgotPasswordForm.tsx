import {useFormik} from 'formik';
import * as Yup from 'yup';
import {getAuth, sendPasswordResetEmail} from "@firebase/auth";
import {useNavigate} from "react-router-dom";

const loginSchema = Yup.object().shape({
    email: Yup.string()
        .email('Wrong email format')
        .min(3, 'Minimum 3 symbols')
        .max(50, 'Maximum 50 symbols')
        .required('Email is required'),
});

const initialValues = {
    email: '',
};
export default function useForgotPasswordForm() {
    const navigate = useNavigate();
    const formik = useFormik({
        initialValues,
        validationSchema: loginSchema,
        onSubmit: async (values) => {
            try {
                const auth = getAuth();
                await sendPasswordResetEmail(auth, values.email);
                alert('Password reset email sent, check your inbox');
                navigate('/login');
            } catch (error) {
                console.error(error);
            }
        },
    });

    return {formik};
}
