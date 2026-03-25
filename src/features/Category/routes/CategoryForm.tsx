import {Button, Dialog, TextArea, TextField} from "../../../../libs/libs-web";
import useCategoryForm from "../hooks/useCategoryForm.tsx";
import {FileUploader} from "react-drag-drop-files";
import {useState} from "react";
import {XCircleIcon} from "@heroicons/react/24/solid";
import {useMutation} from "react-query";
import {uploadImages} from "../../products/api/uploadImages.ts";
import {showError} from "../../../../libs/libs-utils";
import {deleteImage} from "../../products/api/deleteImage.ts";
import {useProfile} from "../../../hooks/useProfile.ts";
import FullscreenLoader from "../../../components/Loaders/FullScreenLoader.tsx";

export type Image = {
    src: string;
    id: number;
}
const fileTypes = ["JPG", "PNG", "GIF"];
const CategoryForm = () => {
    const [file, setFile] = useState<FileList | null>(null);
    const [image, setImage] = useState<Image | null>(null);
    const [showDialog, setShowDialog] = useState(false);
    const [uploadImage, setUploadImage] = useState(false);
    const {mutateAsync, isLoading} = useMutation(uploadImages, {
        onError: showError,
    });
    const {mutateAsync: removeRemoteImage, isLoading: deleteLoading} = useMutation(deleteImage, {
        onError: showError,
    });
    const {userProfile, loading: profileLoading} = useProfile();
    const canAdd = userProfile?.customClaims?.scopes.includes('add-category')
    const {formik} = useCategoryForm(image);
    const handleChange = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        const selectedFiles: File[] = Array.from(files);
        const isValidFiles = selectedFiles.every(file => {
            if (file.size > 100 * 1024) {
                showError({message:`File ${file.name} exceeds the maximum size limit (100KB)`
                })
                setUploadImage(false)
                return false;
            }
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const img = new Image();
                img.src = reader.result as string;
                img.onload = () => {
                    if (img.width !== 600 || img.height !== 600) {
                        showError({message:`Image ${file.name} should be 600x600 pixels`
                        })
                        setUploadImage(false)
                        return false;
                    }
                };
            };

            return true;
        });

        if (isValidFiles) {
            setFile(files)
            setUploadImage(true)
        } else {
            // Clear the file input or show error message to the user
        }
    };
    const handleImageUpload = async () => {
        if (file && Object.keys(file).length > 0) {
            setShowDialog(false)
            try {
                const formData = new FormData();
                formData.append('file', file[0]);
                const uploadedImage = await mutateAsync(formData);
                setImage({id:uploadedImage.id, src:uploadedImage.source_url})
                setFile(null)
            } catch (error) {
                console.error('Error uploading files:', error);
                return;
            }
        }
    }
    const handleDeleteImage = async () => {
        if(image) {
            const status = await removeRemoteImage(image?.id)
            if (status === 200) {
                setImage(null)
            }
        }
    }
    if(profileLoading) return <FullscreenLoader />
    return (
        <div
            className="max-w-5xl mx-auto rounded-xl border border-gray-100 my-10 p-5 flex flex-col gap-5 justify-center">
            <h1 className="text-center font-montserrat font-bold text-xl md:text-2xl lg:text-3xl 2xl:text-4xl">Add
                Category</h1>
            <form
                onSubmit={formik.handleSubmit}
                noValidate
                className="flex flex-col gap-4"
                action="#"
                method="POST"
            >
                <div>
                    <h2 className="font-montserrat text-sm font-medium lg:text-base lg:font-semibold block text-black-900 mb-1 lg:mb-1.5 2xl:mb-2.5">Images</h2>
                    {
                        image ? (
                            <div className="relative w-fit">
                                <XCircleIcon
                                    className={`absolute top-[-7px] right-[-7px] w-5 h-5 fill-gray-400 cursor-pointer ${(isLoading || deleteLoading) && 'pointer-events-none opacity-5'}`}
                                    onClick={handleDeleteImage}/>
                                <img src={image.src} className="w-16 h-16 rounded-xl" alt=""/>
                            </div>
                        ) : (
                            <Button extraClasses="px-12 pl-10" variant={"primary"} type={"button"}
                                    disabled={isLoading} onClick={() => setShowDialog(true)}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                     strokeWidth={1.5}
                                     stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                          d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"/>
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                          d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"/>
                                </svg>
                                {isLoading ? 'Uploading...' : 'Add Image'}
                            </Button>
                        )
                    }
                </div>
                <Dialog show={showDialog} onClose={() => {
                    setShowDialog(false)
                    setFile(null)
                }}>
                    <div className="w-full justify-center items-center p-16 flex flex-col gap-4">
                        <div className="flex flex-col items-center">
                        <h2 className="font-montserrat text-sm font-medium lg:text-base lg:font-semibold block text-black-900 mb-1 lg:mb-1.5 2xl:mb-2.5">Upload
                            Images</h2>
                            <p className="text-xs text-red-600">The recommended image size is 600*600 pixels and less then 100KB</p>
                        </div>
                        <FileUploader handleChange={handleChange} name="file" types={fileTypes} multiple={true}
                                      classes="w-full !h-48 mx-auto"/>
                        {
                            file && (
                                <div className="flex gap-4">
                                    {
                                        Object.values(file).map((s) => {
                                            return <img key={`${Date.now()}${Math.random()}`} src={URL.createObjectURL(s)}
                                                        className="w-16 h-16 rounded-xl" alt=""/>
                                        })
                                    }
                                </div>
                            )
                        }
                        <div className="flex gap-5">
                            <Button variant={"outlined"} type={"button"} extraClasses="px-12"
                                    onClick={() => {
                                        setShowDialog(false)
                                        setFile(null)
                                    }}>
                                Cancel
                            </Button>
                            <Button variant={"primary"} type={"button"} extraClasses="px-12" disabled={!uploadImage}
                                    onClick={handleImageUpload}>
                                Upload
                            </Button>
                        </div>
                    </div>
                </Dialog>
                {/*<div className="w-full justify-center items-center">*/}
                {/*    <FileUploader handleChange={handleChange} name="file" types={fileTypes}*/}
                {/*                  classes="w-full !h-24 mx-auto"/>*/}
                {/*</div>*/}
                <TextField
                    id="name"
                    type="text"
                    label="Name"
                    placeholder="Enter name"
                    error={formik.errors.name}
                    showError={formik.touched.name}
                    {...formik.getFieldProps('name')}
                />
                <TextArea
                    rows={4}
                    id="categoryDescription"
                    placeholder="Write description for category......."
                    label="Description"
                    error={formik.errors.description}
                    showError={formik.touched.description}
                    {...formik.getFieldProps('description')}
                />
                <div className="flex justify-end w-full">

                    <Button
                        variant={"primary"}
                        type={"submit"}
                        extraClasses="w-full sm:w-32 justify-center"
                        disabled={formik.isSubmitting ||
                            !formik.isValid ||
                            !canAdd}
                    >
                        {canAdd && (formik.isSubmitting ? 'Adding...' : 'Add Product')}
                        {(!canAdd) && 'NOT ALLOWED'}
                    </Button>
                </div>
            </form>
        </div>
    )
};

export default CategoryForm;