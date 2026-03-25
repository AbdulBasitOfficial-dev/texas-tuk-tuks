import LoginForm from '../components/LoginForm';

export default function Login() {
    return (
        <div className="flex justify-center items-center min-h-screen mx-4">
            <div className="p-6 max-w-md w-full shadow-xl rounded-xl border border-gray-100">
                <div className="w-full">
                    <h1 className="font-montserrat font-semibold text-3xl text-black-900 mb-10 text-center">
                        Login
                    </h1>
                    <LoginForm/>
                </div>
            </div>
        </div>
    );
}
