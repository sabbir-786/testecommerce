import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "@/components/ui/alert-dialog";

import { Trash2, Image, Package, AlertCircle, CheckCircle } from "lucide-react";
import { createBrand, deleteBrand, fetchBrands } from "@/store/categorySlice";

function AdminBrand() {
    const dispatch = useDispatch();
    const [name, setName] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [alert, setAlert] = useState({ show: false, message: "", type: "" });

    const { brands, loading } = useSelector((state) => state.category);
    const [deleteDialog, setDeleteDialog] = useState({ open: false, brand: null });

    useEffect(() => {
        dispatch(fetchBrands());
    }, [dispatch]);

    const showAlert = (message, type = "error") => {
        setAlert({ show: true, message, type });
        setTimeout(() => setAlert({ show: false, message: "", type: "" }), 5000);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setImagePreview(null);
        }
    };

    const handleSubmit = () => {
        if (!name || !image) {
            showAlert("Please enter both brand name and image.", "error");
            return;
        }

        const formData = new FormData();
        formData.append("name", name);
        formData.append("my_file", image);


        dispatch(createBrand(formData))
            .then(() => {
                setName("");
                setImage(null);
                setImagePreview(null);
                document.querySelector('input[type="file"]').value = "";
                showAlert("Brand created successfully!", "success");
            })
            .catch(() => {
                showAlert("Failed to create brand. Please try again.", "error");
            });
    };

    const handleDelete = async (id, brandName) => {
        try {
            await dispatch(deleteBrand(id));
            showAlert("Brand deleted successfully!", "success");
            setDeleteDialog({ open: false, brand: null });
        } catch (error) {
            showAlert("Failed to delete brand. Please try again.", "error");
            setDeleteDialog({ open: false, brand: null });
        }
    };

    const openDeleteDialog = (brand) => {
        setDeleteDialog({ open: true, brand });
    };

    const closeDeleteDialog = () => {
        setDeleteDialog({ open: false, brand: null });
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Brand Management</h2>
                <p className="text-gray-600">Create and manage your product brands</p>
            </div>

            {alert.show && (
                <Alert className={`mb-6 ${alert.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                    {alert.type === 'success' ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                        <AlertCircle className="h-4 w-4 text-red-600" />
                    )}
                    <AlertDescription className={alert.type === 'success' ? 'text-green-800' : 'text-red-800'}>
                        {alert.message}
                    </AlertDescription>
                </Alert>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4">Add New Brand</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Brand Name</label>
                            <Input
                                type="text"
                                placeholder="Enter brand name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="h-11"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Brand Image</label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="h-11"
                            />
                        </div>
                    </div>
                    <div className="flex items-center justify-center">
                        <div className="w-full max-w-xs">
                            <div className="aspect-square bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                                {imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                ) : (
                                    <div className="text-center">
                                        <Image className="mx-auto h-12 w-12 text-gray-400" />
                                        <p className="mt-2 text-sm text-gray-500">Image Preview</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end mt-6">
                    <Button
                        onClick={handleSubmit}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 cursor-pointer"
                        disabled={loading}
                    >
                        {loading ? "Adding..." : "Add Brand"}
                    </Button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Brands ({brands?.length || 0})</h3>
                    <div className="flex items-center text-sm text-gray-500">
                        <Package className="w-4 h-4 mr-1" />
                        Total Brands
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        <p className="ml-3 text-gray-600">Loading brands...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {Array.isArray(brands) && brands.length > 0 ? (
                            brands.map((brand) => (
                                <div
                                    key={brand._id}
                                    className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 hover:border-gray-300"
                                >
                                    <div className="aspect-square bg-gray-50 relative overflow-hidden">
                                        <img
                                            src={brand.image}
                                            alt={brand.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                            onError={(e) => {
                                                e.target.src =
                                                    "https://via.placeholder.com/200x200.png?text=Image+Unavailable";
                                            }}
                                        />
                                        <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                                            1:1
                                        </div>
                                    </div>

                                    <div className="p-4">
                                        <h4 className="font-semibold text-gray-900 text-sm mb-2 truncate" title={brand.name}>
                                            {brand.name}
                                        </h4>
                                        <div className="text-xs text-gray-500 mb-3">ID: {brand._id.slice(-6)}</div>
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            className="w-full h-8 text-xs cursor-pointer"
                                            onClick={() => openDeleteDialog(brand)}
                                        >
                                            <Trash2 className="w-3 h-3 mr-1" />
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12">
                                <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                <p className="text-gray-500 text-lg mb-2">No brands found</p>
                                <p className="text-gray-400 text-sm">Create your first brand using the form above</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <AlertDialog open={deleteDialog.open} onOpenChange={closeDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Brand</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete the brand "{deleteDialog.brand?.name}"?
                            This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={closeDeleteDialog}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() =>
                                handleDelete(deleteDialog.brand?._id, deleteDialog.brand?.name)
                            }
                            className="bg-red-600 hover:bg-red-700 cursor-pointer"
                        >
                            Delete Brand
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

export default AdminBrand;
