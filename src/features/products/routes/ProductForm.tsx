import {Button, Checkbox, Dialog, SelectMenu, TextField} from "../../../../libs/libs-web";
import useProductForm from "../hooks/useProductForm.tsx";
import {useCategoriesData} from "../hooks/useCategoriesData.tsx";
import FullscreenLoader from "../../../components/Loaders/FullScreenLoader.tsx";
import {useTagsData} from "../hooks/useTagsData.tsx";
import {FileUploader} from "react-drag-drop-files";
import {useState} from "react";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {XCircleIcon} from "@heroicons/react/24/solid";
import {useMutation} from "react-query";
import {uploadImages} from "../api/uploadImages.ts";
import {showDeleteConfirmation, showError} from "../../../../libs/libs-utils";
import {deleteImage} from "../api/deleteImage.ts";
import {updateProduct} from "../api/updateProduct.ts";
import spinner from '../../../assets/images/spinner.gif';
import {deleteProduct} from "../../dashboard/api/deleteProduct.ts";
import {useProfile} from "../../../hooks/useProfile.ts";

const fileTypes = ["JPG", "PNG", "GIF"];
type Image = {
    src: string;
    id: number;
}

const typeOptions = [{value: 'simple', label: 'Simple'}, {value: 'grouped', label: 'Grouped'}, {
    value: 'external',
    label: 'External'
}, {value: 'variable', label: 'Variable'}]
const statusOptions = [{value: 'draft', label: 'Draft'}, {value: 'pending', label: 'Pending'}, {
    value: 'private',
    label: 'Private'
}, {value: 'publish', label: 'Publish'}]
const backordersOptions = [{value: 'yes', label: 'Yes'}, {value: 'no', label: 'No'}, {value: 'notify', label: 'Notify'}]
const stockStatusOptions = [{value: 'instock', label: 'In stock'}, {
    value: 'outofstock',
    label: 'Out Of Stock'
}, {value: 'onbackorder', label: 'On Back Order'}]

const ProductForm = () => {
    const {userProfile, loading: profileLoading} = useProfile();
    const location = useLocation();
    const navigate = useNavigate()
    const product = location.state
    const {productId} = useParams();
    const [file, setFile] = useState<FileList | null>(null);
    const [images, setImages] = useState<Image[]>(product?.images || []);
    const [description, setDescription] = useState(product?.description || '');
    const [shortDescription, setShortDescription] = useState(product?.short_description || '');
    const [uploadImage, setUploadImage] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const {formik} = useProductForm(description, shortDescription, images, product);
    const {categories, loading} = useCategoriesData();
    const {tags, loading: tagsLoading} = useTagsData();
    const {mutateAsync, isLoading} = useMutation(uploadImages, {
        onError: showError,
    });
    const {mutateAsync: removeRemoteImage, isLoading: deleteLoading} = useMutation(deleteImage, {
        onError: showError,
    });
    const {mutateAsync: productUpdate} = useMutation(updateProduct, {
        onError: showError,
    });
    const {mutateAsync: removeProduct} = useMutation(deleteProduct, {
        onError: showError,
    });

    const canAdd = userProfile?.customClaims?.scopes.includes('add-product')
    const canEdit = userProfile?.customClaims?.scopes.includes('edit-product')

    if (profileLoading || loading || tagsLoading) return <FullscreenLoader/>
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
            console.log('Uploading');
            setShowDialog(false)
            try {
                const uploadedImages = await Promise.all(Object.values(file).map((s) => {
                    const formData = new FormData();
                    formData.append('file', s);
                    return mutateAsync(formData);
                }));

                const temp_images = uploadedImages.map(img => {
                    return {src: img.source_url, id: img.id}
                });
                setImages([...images, ...temp_images])
                setFile(null)
            } catch (error) {
                console.error('Error uploading files:', error);
                return;
            }
        }
    }
    const handleDeleteImage = async (img: Image) => {
        const status = await removeRemoteImage(img.id)
        if (status === 200) {
            setImages((prevState) => {
                const updatedImages = prevState.filter(image => img.id !== image.id);
                if (productId) {
                    const updateProductJson = {id: parseInt(productId), images: updatedImages}
                    productUpdate(updateProductJson)
                }
                return updatedImages;
            });

        }
    }
    const handleDelete = async (id?: number) => {
        if (id) {
            await removeProduct(id)
            navigate(-1)
        }
    }
    const headingClass = "text-center font-montserrat font-bold text-xl md:text-2xl lg:text-3xl 2xl:text-4xl"
    const toolbarOptions = [["bold", "italic", "underline", "link"], [{list: "ordered"}, {list: "bullet"}]]
    return (
        <div
            className="max-w-5xl mx-auto rounded-xl border border-gray-100 my-10 p-5 flex flex-col gap-5 justify-center">
            <div className="flex justify-center">
                {product ? (
                    <div className="w-full flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                        <h1 className={headingClass}>Edit Product</h1>
                        <Button variant={"danger"} type={"button"} extraClasses="w-48 justify-center"
                                onClick={() => showDeleteConfirmation(
                                    handleDelete,
                                    'Product has been deleted.',
                                    product.id
                                )}>
                            Delete
                        </Button>
                    </div>
                ) : (
                    <span className={headingClass}>Add Product</span>
                )}
            </div>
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
                        images.length > 0 ? (
                            <div className="flex gap-4 flex-wrap">
                                {images.map(img => {
                                    return <div className="relative">
                                        <XCircleIcon
                                            className={`absolute top-[-7px] right-[-7px] w-5 h-5 fill-gray-400 cursor-pointer ${(isLoading || deleteLoading) && 'pointer-events-none opacity-5'}`}
                                            onClick={() => {
                                                handleDeleteImage(img)
                                            }}/>
                                        <img src={img.src} className="w-16 h-16 rounded-xl" alt=""/>
                                    </div>
                                })}
                                {(isLoading || deleteLoading) ? (
                                    <img src={spinner} alt="spinner" className="w-16 h-16"/>
                                ) : (
                                    <Button extraClasses="w-16 h-16 justify-center" variant={"outlined"} type={"button"}
                                            onClick={() => setShowDialog(true)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                             className="w-6 h-6">
                                            <path fillRule="evenodd"
                                                  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
                                                  clipRule="evenodd"/>
                                        </svg>
                                    </Button>
                                )}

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
                                {isLoading ? 'Uploading...' : 'Add Images'}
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
                                        Object.values(file)?.map((s) => {
                                            return <img src={URL?.createObjectURL(s)} className="w-16 h-16 rounded-xl" alt=""/>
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
                <div className="flex flex-col sm:flex-row w-full gap-5 items-stretch">
                    <div className="flex-1">
                        <TextField
                            id="name"
                            type="text"
                            label="Name"
                            placeholder="Express S4 Gas, Ocean Grey"
                            error={formik.errors.name}
                            showError={formik.touched.name}
                            {...formik.getFieldProps('name')}
                        />
                    </div>
                    <div className="flex-1">
                        <TextField
                            id="sku"
                            type="text"
                            label="SKU"
                            placeholder="NW2474"
                            error={formik.errors.sku}
                            showError={formik.touched.sku}
                            {...formik.getFieldProps('sku')}
                        />
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row w-full gap-5 items-stretch">
                    <div className="flex-1">
                        <SelectMenu
                            id="categories"
                            options={categories}
                            placeholder="Select"
                            label="Categories"
                            isMulti={true}
                            {...formik.getFieldProps('categories')}
                        />
                    </div>
                    <div className="flex-1">
                        <SelectMenu
                            id="tags"
                            options={tags}
                            placeholder="Select"
                            label="Tags"
                            isMulti={true}
                            {...formik.getFieldProps('tags')}
                        />
                    </div>
                </div>
                <div>
                    <h3 className="font-montserrat text-sm font-medium lg:text-base lg:font-semibold block text-black-900 mb-1 lg:mb-1.5 2xl:mb-2.5">Description</h3>
                    <ReactQuill theme="snow" modules={{
                        toolbar: toolbarOptions
                    }} value={description} placeholder="Explain about the product." onChange={setDescription}/>
                </div>
                <div>
                    <h3 className="font-montserrat text-sm font-medium lg:text-base lg:font-semibold block text-black-900 mb-1 lg:mb-1.5 2xl:mb-2.5">Short
                        Description</h3>
                    <ReactQuill theme="snow" modules={{
                        toolbar: toolbarOptions
                    }} value={shortDescription} placeholder="Minimal explanation about the product." onChange={setShortDescription}/>
                </div>

                <div className="flex flex-col sm:flex-row gap-5">
                    <div className="flex-1">
                        <SelectMenu
                            id="type"
                            options={typeOptions}
                            placeholder="Select Type"
                            label="Type"
                            error={formik.errors.type}
                            showError={formik.touched.type}
                            {...formik.getFieldProps('type')}
                        />
                    </div>
                    <div className="flex-1">
                        <SelectMenu
                            id="status"
                            options={statusOptions}
                            placeholder="Select Status"
                            label="Status"
                            error={formik.errors.status}
                            showError={formik.touched.status}
                            {...formik.getFieldProps('status')}
                        />
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row">
                    <div className="flex-1">
                        <Checkbox id="featured" checked={formik.getFieldProps('featured').value}
                                  label="Featured" {...formik.getFieldProps('featured')}/>
                    </div>
                    <div className="flex-1">
                        <Checkbox id="manageStock" checked={formik.getFieldProps('manage_stock').value}
                                  label="Manage Stock" {...formik.getFieldProps('manage_stock')}/>
                    </div>
                    <div className="flex-1">
                        <Checkbox id="soldIndividually" checked={formik.getFieldProps('sold_individually').value}
                                  label="Sold Individually" {...formik.getFieldProps('sold_individually')}/>
                    </div>
                    <div className="flex-1">
                        <Checkbox id="reviewsAllowed" checked={formik.getFieldProps('reviews_allowed').value}
                                  label="Reviews Allowed" {...formik.getFieldProps('reviews_allowed')}/>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-5">
                    {
                        formik.getFieldProps('manage_stock').value && (
                            <div className="flex-1">
                                <TextField
                                    id="stockQuantity"
                                    type="number"
                                    label="Stock Quantity"
                                    error={formik.errors.stock_quantity}
                                    showError={formik.touched.stock_quantity}
                                    {...formik.getFieldProps('stock_quantity')}
                                />
                            </div>
                        )
                    }
                    <div className="flex-1">
                        <SelectMenu
                            id="stockStatus"
                            options={stockStatusOptions}
                            placeholder="Select"
                            label="Stock Status"
                            error={formik.errors.stock_status}
                            showError={formik.touched.stock_status}
                            {...formik.getFieldProps('stock_status')}
                        />
                    </div>
                    <div className="flex-1">
                        <SelectMenu
                            id="backorders"
                            options={backordersOptions}
                            placeholder="Select"
                            label="Backorders"
                            error={formik.errors.backorders}
                            showError={formik.touched.backorders}
                            {...formik.getFieldProps('backorders')}
                        />
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-5">
                    <div className="flex-1">
                        <TextField
                            id="regularPrice"
                            type="text"
                            label="Regular Price"
                            placeholder="12000"
                            error={formik.errors.regular_price}
                            showError={formik.touched.regular_price}
                            {...formik.getFieldProps('regular_price')}
                        />
                    </div>
                    <div className="flex-1">
                        <TextField
                            id="salePrice"
                            type="text"
                            label="Sale Price"
                            placeholder="9000"
                            error={formik.errors.sale_price}
                            showError={formik.touched.sale_price}
                            {...formik.getFieldProps('sale_price')}
                        />
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-5">
                    <div className="flex-1">
                        <TextField
                            id="weight"
                            type="text"
                            label="Weight"
                            placeholder="400"
                            error={formik.errors.weight}
                            showError={formik.touched.weight}
                            {...formik.getFieldProps('weight')}
                        />
                    </div>
                    <div className="flex-1">
                        <TextField
                            id="length"
                            type="text"
                            label="Length"
                            placeholder="72"
                            error={formik.errors.length}
                            showError={formik.touched.length}
                            {...formik.getFieldProps('length')}
                        />
                    </div>
                    <div className="flex-1">
                        <TextField
                            id="width"
                            type="text"
                            label="Width"
                            placeholder="60"
                            error={formik.errors.width}
                            showError={formik.touched.width}
                            {...formik.getFieldProps('width')}
                        />
                    </div>
                    <div className="flex-1">
                        <TextField
                            id="height"
                            type="text"
                            label="Height"
                            placeholder="48"
                            error={formik.errors.height}
                            showError={formik.touched.height}
                            {...formik.getFieldProps('height')}
                        />
                    </div>
                </div>
                {/*<div className="flex flex-col sm:flex-row gap-5">*/}
                {/*    <div className="flex-1">*/}
                {/*        <TextField*/}
                {/*            id="attributeName"*/}
                {/*            type="text"*/}
                {/*            label="Attribute Name"*/}
                {/*            error={formik.errors.attributeName}*/}
                {/*            showError={formik.touched.attributeName}*/}
                {/*            {...formik.getFieldProps('attributeName')}*/}
                {/*        />*/}
                {/*    </div>*/}
                {/*    <div className="flex-1">*/}
                {/*        <TextArea*/}
                {/*            id="attributeOptions"*/}
                {/*            label="Options"*/}
                {/*            placeholder='Write options separate by "|" like M | S | L'*/}
                {/*            error={formik.errors.attributeOptions}*/}
                {/*            showError={formik.touched.attributeOptions}*/}
                {/*            {...formik.getFieldProps('attributeOptions')}*/}
                {/*        />*/}
                {/*    </div>*/}
                {/*</div>*/}
                <div className="flex justify-end gap-5">
                    <Button variant={"danger"} type={"button"} extraClasses="w-full sm:w-48 justify-center"
                            onClick={() => navigate(-1)}>Cancel</Button>
                    <Button
                        variant={"primary"}
                        type={"submit"}
                        extraClasses="w-full sm:w-48 justify-center"
                        disabled={formik.isSubmitting ||
                            !formik.isValid ||
                            (productId && !canEdit) ||
                            (!productId && !canAdd) || isLoading || deleteLoading}
                    >
                        {productId &&
                            canEdit &&
                            (formik.isSubmitting ? 'Updating...' : 'Update Product')}
                        {!productId && canAdd && (formik.isSubmitting ? 'Adding...' : 'Add Product')}
                        {((productId && !canEdit) || (!productId && !canAdd)) && 'NOT ALLOWED'}
                    </Button>
                </div>
            </form>
        </div>
    )
};

export default ProductForm;