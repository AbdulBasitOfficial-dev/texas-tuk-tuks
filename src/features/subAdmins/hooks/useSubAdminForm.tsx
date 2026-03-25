import {useFormik} from 'formik';
import * as Yup from 'yup';
import {showError} from "../../../../libs/libs-utils";
import {useNavigate} from "react-router-dom";
import {useMutation, useQueryClient} from "react-query";
import {signUp} from "../api/signUp.ts";
import {useEffect, useState} from "react";
import {User} from "../../../types";
import {updateSubAdmin} from "../api/updateSubAdmin.ts";

const userSchema = Yup.object().shape({
    name: Yup.string(),
    email: Yup.string()
        .email('Wrong email format')
        .min(3, 'Minimum 3 symbols')
        .max(50, 'Maximum 50 symbols')
        .required('Email is required'),
    password: Yup.string().when('_route', {
        is: 'add-new',
        then: () => Yup.string().trim().required('Password is required'),
    }),
    scopes: Yup.array().nonNullable(),
});

type UserPropTypes = {
    userData: User;
    userId: string | undefined;
};

type InitialState = {
    displayName: string,
    email: string,
    password: string,
    scopes: string[]
}

export default function useSubAdminForm({userData, userId}: UserPropTypes) {
    const queryClient = useQueryClient()
    const navigate = useNavigate();
    const [initialValues, setInitialValues] = useState<InitialState>({
        displayName: '',
        email: '',
        password: '',
        scopes: []
    })

    useEffect(() => {
        if (userData) {
            setInitialValues({
                displayName: userData.displayName || 'User',
                email: userData.email,
                scopes: userData?.customClaims?.scopes || [],
                password: '',
            });
        }
    }, [userData]);
    const {mutateAsync} = useMutation(signUp, {
        onError: showError,
    });

    const {mutateAsync: update} = useMutation(updateSubAdmin, {
        onError: showError,
    });

    const formik = useFormik({
        initialValues,
        validationSchema: userSchema,
        enableReinitialize: true,
        onSubmit: async (values) => {
            if (userId) {
                await update({
                    displayName: values.displayName,
                    email: values.email,
                    scopes: values.scopes,
                    uid: userId
                });
                queryClient.invalidateQueries('profile')
                navigate('/sub-admins');
            } else {
                await mutateAsync({
                    displayName: values.displayName,
                    email: values.email,
                    password: values.password,
                    scopes: values.scopes
                });

                navigate('/sub-admins');

            }
        },
    });

    return {formik};
}
