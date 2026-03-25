import {Button, SelectMenu, TextArea, TextField} from "../../../../libs/libs-web";
import useAttributeForm from "../hooks/useAttributeForm.tsx";


const orderByOptions = [{value: 'menu_order', label: 'Menu Order'}, {value: 'name', label: 'Name'}, {
    value: 'name_num',
    label: 'Name Number'
}, {value: 'id', label: 'Id'}]

const AttributeForm = () => {
    const {formik} = useAttributeForm();
    return (
        <form
            onSubmit={formik.handleSubmit}
            noValidate
            className=""
            action="#"
            method="POST"
        >
            <TextField
                id="name"
                type="text"
                label="Name"
                error={formik.errors.name}
                showError={formik.touched.name}
                {...formik.getFieldProps('name')}
            />
            <TextArea
                rows={4}
                id="description"
                label="Values"
                error={formik.errors.description}
                showError={formik.touched.description}
                {...formik.getFieldProps('description')}
            />
            <SelectMenu
                id="display"
                options={orderByOptions}
                placeholder="Select"
                label="Display"
                error={formik.errors.order_by}
                showError={formik.touched.order_by}
                {...formik.getFieldProps('order_by')}
            />
            <Button variant={"primary"} type={"submit"} extraClasses="px-12"
                    disabled={!formik.isValid || formik.isSubmitting}>
                Save</Button>
        </form>
    )
};

export default AttributeForm;