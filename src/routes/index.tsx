import {Suspense} from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';
import Login from "../features/auth/routes/Login.tsx";
import ProtectedLayout from "../components/Layouts/ProtectedLayout.tsx";
import Dashboard from "../features/dashboard/routes/Dashboard.tsx";
import ProductForm from "../features/products/routes/ProductForm.tsx";
import CategoryForm from "../features/Category/routes/CategoryForm.tsx";
import ForgotPassword from "../features/auth/routes/ForgotPassword.tsx";
import SubAdmins from "../features/subAdmins/routes/SubAdmins.tsx";
import SubAdminForm from "../features/subAdmins/routes/SubAdminForm.tsx";


export const AppRoutes = () => {
    return (
        <Suspense fallback={<div/>}>
            <Routes>
                <Route path="/login" element={<Login/>}/>
                <Route path="/forgot-password" element={<ForgotPassword/>}/>
                <Route element={<ProtectedLayout/>}>
                    <Route path="dashboard" element={<Dashboard/>}/>
                    <Route path="add-new" element={<ProductForm/>}/>
                    <Route path="edit/:productId" element={<ProductForm/>}/>
                    <Route path="add-new-category" element={<CategoryForm/>}/>
                    <Route path="sub-admins" element={<SubAdmins/>}/>
                    <Route path="sub-admins/add-new-sub-admin" element={<SubAdminForm/>}/>
                    <Route path="sub-admins/edit/:userId" element={<SubAdminForm/>}/>

                    {/*<Route path="add-new-attribute" element={<AttributeForm/>}/>*/}
                </Route>
                <Route path="/" element={<Navigate to={'dashboard'}/>}/>
            </Routes>
        </Suspense>
    );
};
