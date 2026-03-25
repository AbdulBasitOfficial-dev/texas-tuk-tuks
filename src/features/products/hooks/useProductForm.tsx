import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useMutation } from "react-query";
import { showError, showSuccess } from "../../../../libs/libs-utils";
import { addNewProduct } from "../api/addNewProduct.ts";
import { useNavigate, useParams } from "react-router-dom";
import { TableItemType } from "../types";
import { updateProduct } from "../api/updateProduct.ts";

const productSchema = Yup.object().shape({
  name: Yup.string(),
  type: Yup.string(),
  status: Yup.string(),
  featured: Yup.boolean(),
  sku: Yup.string(),
  regular_price: Yup.string(),
  sale_price: Yup.string(),
  manage_stock: Yup.boolean(),
  sold_individually: Yup.boolean(),
  stock_quantity: Yup.number(),
  stock_status: Yup.string(),
  backorders: Yup.string(),
  weight: Yup.string(),
  length: Yup.string(),
  width: Yup.string(),
  height: Yup.string(),
  reviews_allowed: Yup.boolean(),
  categories: Yup.array().of(
    Yup.object().shape({
      value: Yup.string(),
      label: Yup.string(),
    })
  ),
  tags: Yup.array().of(
    Yup.object().shape({
      value: Yup.string(),
      label: Yup.string(),
    })
  ),
  attributes: Yup.array().of(
    Yup.object().shape({
      value: Yup.string(),
      label: Yup.string(),
    })
  ),
  images: Yup.array(
    Yup.object({
      src: Yup.string(),
    })
  ),
  attributeName: Yup.string(),
  attributeOptions: Yup.string(),
});

export default function useProductForm(
  description: string,
  shortDescription: string,
  images: { src: string }[],
  product?: TableItemType
) {
  const navigate = useNavigate();
  const { productId } = useParams();
  const tags = product?.tags.map((tag) => {
    return { value: tag.id, label: tag.name };
  });
  const categories = product?.categories.map((category) => {
    return { value: category.id, label: category.name };
  });
  // const options = product?.attributes.map(attribute => {
  //     return attribute.options.map((option,idx) => {
  //         if(idx === attribute.options.length-1) return option
  //         return `${option} |`
  //     })
  // })
  // console.log(options)
  const [initialValues] = useState({
    name: product?.name || "",
    type: product?.type || "simple",
    status: product?.status || "publish",
    featured: product?.featured || false,
    sku: product?.sku || "",
    regular_price: product?.regular_price || "",
    sale_price: product?.sale_price || "",
    manage_stock: product?.manage_stock || false,
    stock_quantity: product?.stock_quantity || 1,
    stock_status: product?.stock_status || "instock",
    backorders: product?.backorders || "no",
    sold_individually: product?.sold_individually || false,
    weight: product?.weight || "",
    length: product?.dimensions.length || "",
    width: product?.dimensions.width || "",
    height: product?.dimensions.height || "",
    dimensions: product?.dimensions || null,
    reviews_allowed: product?.reviews_allowed || true,
    categories: categories || [],
    tags: tags || [],
    description: product?.description || "",
    short_description: product?.short_description || "",
  });

  const { mutateAsync: addProduct } = useMutation(addNewProduct, {
    onError: showError,
  });
  const { mutateAsync: productUpdate } = useMutation(updateProduct, {
    onError: showError,
  });
  const formik = useFormik({
    initialValues,
    validationSchema: productSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      const productJson = JSON.parse(JSON.stringify(values));
      productJson.images = images.map((img) => {
        return { src: img.src };
      });
      productJson.dimensions = {
        length: values.length,
        width: values.width,
        height: values.height,
      };
      productJson.description = description;
      productJson.short_description = shortDescription;
      productJson.tags = values.tags.map((tag) => ({ id: tag.value }));
      productJson.categories = values.categories.map((category) => ({
        id: category.value,
      }));
      // productJson.attributes = values.attributes.map((attribute) => ({id: attribute.value}));
      productJson.id = productId && parseInt(productId);
      try {
        if (product) {
          await productUpdate(productJson);
          showSuccess("Product updated successfully!", () => navigate(-1));
        } else {
          await addProduct(productJson);
          resetForm();
          showSuccess("Product created successfully!", () => navigate("/"));
        }
      } catch (error) {
        console.error("Error creating product:", error);
      }

      setSubmitting(false);
    },
  });

  return { formik };
}
