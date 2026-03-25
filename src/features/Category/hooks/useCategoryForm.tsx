import {useState} from 'react';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import {useMutation} from "react-query";
import {showError, showSuccess} from "../../../../libs/libs-utils";
import {addNewCategory} from "../api/addNewCategory.ts";
import {useNavigate} from "react-router-dom";
import {Image} from "../routes/CategoryForm.tsx";

const categorySchema = Yup.object().shape({
    name: Yup.string().min(1).required('Category name is required'),
    description: Yup.string(),
    display: Yup.string(),
    image: Yup.object().shape({
        src: Yup.string()
    })
});

export default function useCategoryForm(image: Image | null) {
    const navigate = useNavigate();
    const [initialValues] = useState({
        name: '',
        description: '',
    });
    const {mutateAsync: addCategory} = useMutation(addNewCategory, {
        onError: showError,
    });
    const formik = useFormik({
        initialValues,
        validationSchema: categorySchema,
        enableReinitialize: true,
        onSubmit: async (values) => {
            const categoryJson = JSON.parse(JSON.stringify(values))
            categoryJson.slug = values.name.toLowerCase()
            categoryJson.image = image
            await addCategory(categoryJson)
            showSuccess('Category created successfully!', () => navigate('/'))
        },
    });

    return {formik};
}
