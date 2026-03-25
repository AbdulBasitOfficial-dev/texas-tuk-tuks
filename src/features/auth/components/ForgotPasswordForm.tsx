import {Button, TextField} from '../../../../libs/libs-web';
import useForgotPasswordForm from "../hooks/useForgotPasswordForm.tsx";

export default function ForgotPasswordForm() {
    const {formik} = useForgotPasswordForm();
    return (
        <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="flex flex-col w-full gap-2 2xl:gap-5"
            action="#"
            method="POST"
        >
            <TextField
                id="email"
                type="email"
                variant="auth"
                label="Email"
                autoComplete="email"
                placeholder="Enter your email"
                error={formik.errors.email}
                showError={formik.touched.email}
                {...formik.getFieldProps('email')}
            />
            <Button
                disabled={formik.isSubmitting || !formik.isValid}
                extraClasses="w-full justify-center mt-4"
                variant="primary"
                type="submit"
            >
                {formik.isSubmitting ? 'Proceeding...' : 'Proceed'}
            </Button>
        </form>
    );
}
