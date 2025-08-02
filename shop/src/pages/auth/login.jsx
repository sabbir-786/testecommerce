import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { shopLogin } from '@/store/shopAuthSlice';
import CommonForm from '@/components/form';
import { loginFormControls } from '@/config';

const initialState = {
    email: "",
    password: "",
};

const ShopLogin = () => {
    const [formData, setFormData] = useState(initialState);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    async function onSubmit(event) {
        event.preventDefault();

        try {
            const result = await dispatch(shopLogin(formData));
            const data = result.payload;
            const error = result.error?.message || result.error;

            if (result.type === "shop/login/rejected") {
                toast.error(error || "Login failed.");
                return;
            }

            if (data?.success) {
                toast.success(data.message || "Login successful!");
                navigate("/");
            } else {
                toast.error(data?.message || "Login failed.");
            }
        } catch (error) {
            toast.error("Something went wrong!");
        }
    }

    return (
        <div className="mx-auto w-full max-w-md space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">
                    Sign in to your account
                </h1>
                <p className="mt-2">
                    Don't have an account?
                    <Link
                        className="font-medium ml-2 text-primary hover:underline"
                        to="/auth/register"
                    >
                        Register
                    </Link>
                </p>
            </div>

            <CommonForm
                formControls={loginFormControls}
                buttonText={"Sign In"}
                formData={formData}
                setFormData={setFormData}
                onSubmit={onSubmit}
            />

            <p className="text-sm text-muted-foreground text-right">
                <Link to="/auth/reset-password" className="hover:underline text-primary">
                    Forgot your password?
                </Link>
            </p>
        </div>
    );
};

export default ShopLogin;
