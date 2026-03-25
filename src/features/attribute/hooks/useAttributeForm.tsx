import {useState} from 'react';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import {useMutation} from "react-query";
import {showError, showSuccess} from "../../../../libs/libs-utils";
import {addNewAttribute} from "../api/addNewAttribute.ts";
import {useNavigate} from "react-router-dom";

const categorySchema = Yup.object().shape({
    name: Yup.string().required('Product name is required'),
    description: Yup.string(),
    order_by: Yup.string()
});

export default function useAttributeForm() {
    const navigate = useNavigate();
    const [initialValues] = useState({
        name: '',
        description:'',
        order_by: 'menu_order',
    });
    const {mutateAsync: addAttribute} = useMutation(addNewAttribute, {
        onError: showError,
    });
    const formik = useFormik({
        initialValues,
        validationSchema: categorySchema,
        enableReinitialize: true,
        onSubmit: async (values) => {
            await addAttribute(values)
            showSuccess('Attribute created successfully!', () => navigate('/'))
        },
    });

    return {formik};
}
