import {useFormik} from 'formik';
import * as Yup from 'yup';
import {showError} from "../../../../libs/libs-utils";
import {useNavigate} from "react-router-dom";
import {useMutation} from "react-query";
import {login} from "../api/login.ts";

const loginSchema = Yup.object().shape({
    email: Yup.string()
        .email('Wrong email format')
        .min(3, 'Minimum 3 symbols')
        .max(50, 'Maximum 50 symbols')
        .required('Email is required'),
    password: Yup.string().required('Password is required'),
});

const initialValues = {
    email: '',
    password: '',
};
export default function useLoginForm() {
    const navigate = useNavigate();
    const {mutateAsync} = useMutation(login, {
        onError: showError,
    });

    const formik = useFormik({
        initialValues,
        validationSchema: loginSchema,
        onSubmit: async (values) => {
            await mutateAsync({
                email: values.email,
                password: values.password,
            });
            navigate('/');
        },
    });

    return {formik};
}
