import {useNavigate} from "react-router-dom";

import {Button, PasswordField, TextField} from '../../../../libs/libs-web';
import useLoginForm from '../hooks/useLoginForm';

export default function LoginForm() {
    const {formik} = useLoginForm();
    const navigate = useNavigate();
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
            <PasswordField
                id="password"
                variant="auth"
                type="password"
                label="Password"
                autoComplete="current-password"
                placeholder="Set your password"
                error={formik.errors.password}
                showError={formik.touched.password}
                {...formik.getFieldProps('password')}
            />
            <div className={'text-right'}>
                <span className={'cursor-pointer text-primary-normal text-sm'}
                      onClick={() => {
                          navigate('/forgot-password')
                      }}>Forgot Password?</span>
            </div>
            <Button
                disabled={formik.isSubmitting || !formik.isValid}
                extraClasses="w-full justify-center mt-4"
                variant="primary"
                type="submit"
            >
                {formik.isSubmitting ? 'Proceeding...' : 'Login'}
            </Button>
        </form>
    );
}
