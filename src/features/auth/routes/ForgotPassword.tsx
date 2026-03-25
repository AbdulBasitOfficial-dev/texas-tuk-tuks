import ForgotPasswordForm from "../components/ForgotPasswordForm.tsx";

export default function ForgotPassword() {
    return (
        <>
            <div className="flex justify-center items-center min-h-screen mx-4">
                <div className="p-6 max-w-md w-full shadow-xl rounded-xl border border-gray-100">
                    <div className="w-full">
                        <h1 className="font-montserrat font-semibold text-3xl text-black-900 mb-10 text-center">
                            Forgot Password
                        </h1>
                        <ForgotPasswordForm/>
                    </div>
                </div>
            </div>
        </>
    );
}
