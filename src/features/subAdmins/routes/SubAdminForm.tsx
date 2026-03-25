import {Button, CheckboxList, PasswordField, TextField} from "../../../../libs/libs-web";
import useSubAdminForm from "../hooks/useSubAdminForm.tsx";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useProfile} from "../../../hooks/useProfile.ts";
import FullscreenLoader from "../../../components/Loaders/FullScreenLoader.tsx";
import {showDeleteConfirmation, showError} from "../../../../libs/libs-utils";
import {useMutation} from "react-query";
import {deleteSubAdmin} from "../api/deleteSubAdmin.ts";

const options = [
    {
        title: 'User',
        optionsList: [
            {label: 'View Users', value: 'view-user'},
            {label: 'Add User', value: 'add-user'},
            {label: 'Edit User', value: 'edit-user'},
            {label: 'Delete User', value: 'delete-user'},
        ],
    },
    {
        title: 'Product',
        optionsList: [
            {label: 'Add Product', value: 'add-product'},
            {label: 'Edit Product', value: 'edit-product'},
            {label: 'Delete Product', value: 'delete-product'},
            {label: 'Add Category', value: 'add-category'},
        ],
    },
]

export default function SubAdminForm() {
    const navigate = useNavigate();
    const location = useLocation();
    const {userId} = useParams();
    const {formik} = useSubAdminForm({
        userData: location.state,
        userId: userId,
    });
    const {userProfile, loading: profileLoading} = useProfile();
    const canAdd = userProfile?.customClaims?.scopes.includes('add-user')
    const canEdit = userProfile?.customClaims?.scopes.includes('edit-user')
    const headingClass = "text-center font-montserrat font-bold text-xl md:text-2xl lg:text-3xl 2xl:text-4xl"

    const {mutateAsync: removeSubAdmin} = useMutation(deleteSubAdmin, {
        onError: showError,
    });
    const handleDelete = async () => {
        if (userId) {
            await removeSubAdmin(userId);
            navigate(-1)
        }
    };
    if (profileLoading) return <FullscreenLoader/>
    return (
        <div
            className="max-w-5xl mx-auto rounded-xl border border-gray-100 my-10 p-5 flex flex-col gap-5 justify-center">
            <div className="flex justify-center">
                {userId ? (
                    <div className="w-full flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                        <h1 className={headingClass}>Edit Sub Admin</h1>
                        <Button variant={"danger"} type={"button"} extraClasses="w-48 justify-center"
                                onClick={() => showDeleteConfirmation(
                                    handleDelete,
                                    'Sub admin has been deleted.',
                                )}>
                            Delete
                        </Button>
                    </div>
                ) : (
                    <span className={headingClass}>Create Sub Admin</span>
                )}
            </div>
            <form
                onSubmit={formik.handleSubmit}
                noValidate
                className="flex flex-col gap-4"
                action="#"
                method="POST"
            >
                <TextField
                    id="name"
                    type="text"
                    label="Name"
                    placeholder="Enter name"
                    error={formik.errors.displayName}
                    showError={formik.touched.displayName}
                    {...formik.getFieldProps('displayName')}
                />
                <TextField
                    id="email"
                    type="text"
                    label="Email"
                    placeholder="Enter email"
                    readOnly={!!userId}
                    error={formik.errors.email}
                    showError={formik.touched.email}
                    {...formik.getFieldProps('email')}
                />
                {
                    !userId && (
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
                    )
                }
                <h3 className="font-semibold my-1">Permissions</h3>
                <div className="grid grid-cols-2">
                    {options.map((permission) => {
                        return (
                            <div key={permission.title}>
                                <label
                                    className="font-montserrat my-3 text-sm font-medium lg:text-base lg:font-semibold block text-black-900 mb-1 lg:mb-1.5 2xl:mb-2.5">
                                    {permission.title}
                                </label>
                                <div className="flex flex-col">
                                    {permission.optionsList.map((item, index) => (
                                        <CheckboxList
                                            key={index}
                                            id={item.value}
                                            label={item.label}
                                            {...formik.getFieldProps('scopes')}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="flex justify-end gap-5">
                    <Button variant={"danger"} type={"button"} extraClasses="w-full sm:w-48 justify-center"
                            onClick={() => navigate(-1)}>Cancel</Button>
                    <Button
                        variant={"primary"}
                        type={"submit"}
                        extraClasses="w-full sm:w-48 justify-center"
                        disabled={formik.isSubmitting ||
                            !formik.isValid ||
                            (userId && !canEdit) ||
                            (!userId && !canAdd)}
                    >
                        {userId &&
                            canEdit &&
                            (formik.isSubmitting ? 'Updating...' : 'Update User')}
                        {!userId && canAdd && (formik.isSubmitting ? 'Adding...' : 'Add User')}
                        {((userId && !canEdit) || (!userId && !canAdd)) && 'NOT ALLOWED'}
                    </Button>
                </div>
            </form>
        </div>
    )
}