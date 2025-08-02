import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    deleteBanner,
    fetchBanners,
    uploadBanner,
} from "@/store/bannerSlice";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Trash2,
    Upload,
    ImageIcon,
    Plus,
    Eye,
    AlertCircle,
} from "lucide-react";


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


function AdminBanner() {
    const dispatch = useDispatch();
    const { banners, loading } = useSelector((state) => state.banner);

    const [image, setImage] = useState(null);
    const [type, setType] = useState("promo");
    const [preview, setPreview] = useState(null);
    const [dragActive, setDragActive] = useState(false);


    const [alert, setAlert] = useState({ show: false, message: "", type: "" });
    const [deleteDialog, setDeleteDialog] = useState({ open: false, brand: null });

    useEffect(() => {
        dispatch(fetchBanners());
    }, [dispatch]);


    const showAlert = (message, type = "error") => {
        setAlert({ show: true, message, type });
        setTimeout(() => setAlert({ show: false, message: "", type: "" }), 5000);
    };

    const handleFileChange = (file) => {
        if (file && file.type.startsWith("image/")) {
            setImage(file);
            const reader = new FileReader();
            reader.onload = (e) => setPreview(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(e.type === "dragenter" || e.type === "dragover");
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!image || !type) return;
        const formData = new FormData();

        formData.append("my_file", image);  // 👈 must match the multer field name
        formData.append("type", type);

        await dispatch(uploadBanner(formData));
        resetForm();
    };




    const handleDelete = async (id, bannerName) => {
        try {
            await dispatch(deleteBanner(id));

            showAlert("Banner deleted successfully!", "success");
            setDeleteDialog({ open: false, banner: null });
        } catch (error) {
            showAlert("Failed to delete Banner. Please try again.", "error");
            setDeleteDialog({ open: false, Banner: null });
        }
    };

    const openDeleteDialog = (banner) => {
        setDeleteDialog({ open: true, banner });
    };

    const closeDeleteDialog = () => {
        setDeleteDialog({ open: false, banner: null });
    };

    const resetForm = () => {
        setImage(null);
        setPreview(null);
        setType("promo");
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Banner Management
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Upload and manage promotional banners
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Eye className="w-4 h-4" />
                        {Array.isArray(banners) ? banners.length : 0} banners
                    </div>
                </div>

                {/* Upload Section */}
                <Card className="shadow-lg border-0 bg-white">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Plus className="w-5 h-5 text-blue-600" />
                            Add New Banner
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* File Upload */}
                            <div className="space-y-4">
                                <label className="block text-sm font-medium text-gray-700">
                                    Upload Image
                                </label>
                                <div
                                    className={`relative border-2 border-dashed rounded-xl p-8 text-center ${dragActive
                                        ? "border-blue-500 bg-blue-50"
                                        : "border-gray-300 hover:border-gray-400"
                                        }`}
                                    onDragEnter={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDragOver={handleDrag}
                                    onDrop={handleDrop}
                                >
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleFileChange(e.target.files[0])}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    {preview ? (
                                        <div className="space-y-3">
                                            <img
                                                src={preview}
                                                alt="Preview"
                                                className="mx-auto h-32 w-auto rounded-lg shadow-md"
                                            />
                                            <p className="text-sm text-gray-600">
                                                Click to change image
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                            <div>
                                                <p className="text-lg font-medium text-gray-700">
                                                    Drop your image here or{" "}
                                                    <span className="text-blue-600">browse</span>
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    PNG, JPG, GIF up to 10MB
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Type & Actions */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Banner Type
                                    </label>
                                    <select
                                        value={type}
                                        onChange={(e) => setType(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="promo">Promotional Banner</option>
                                        <option value="discount">Discount Banner</option>
                                    </select>
                                </div>

                                {/* Banner Specs */}
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                    <h4 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4" />
                                        Banner Specifications
                                    </h4>
                                    <ul className="text-sm text-blue-800 space-y-1">
                                        <li>
                                            <strong>Size:</strong> 1200x400px
                                        </li>
                                        <li>
                                            <strong>Aspect:</strong> 3:1
                                        </li>
                                        <li>
                                            <strong>Max File:</strong> 2MB
                                        </li>
                                        <li>
                                            <strong>Formats:</strong> JPG, PNG, WebP
                                        </li>
                                    </ul>
                                </div>

                                <div className="flex flex-col gap-3 pt-4">
                                    <Button
                                        onClick={handleUpload}
                                        disabled={!image || !type || loading}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                                    >
                                        <Upload className="w-4 h-4 mr-2 cursor-pointer" />
                                        {loading ? "Uploading..." : "Upload Banner"}
                                    </Button>
                                    {preview && (
                                        <Button onClick={resetForm} variant="outline" className="w-full cursor-pointer ">
                                            Reset Form
                                        </Button>
                                    )}
                                    {!image && (
                                        <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                            <AlertCircle className="w-4 h-4 text-amber-600" />
                                            <p className="text-sm text-amber-700">
                                                Please select an image to upload
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Banners List */}
                <Card className="shadow-lg border-0 bg-white">
                    <CardHeader>
                        <CardTitle className="text-xl">Current Banners</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                <span className="ml-3 text-gray-600">Loading banners...</span>
                            </div>
                        ) : banners?.length > 0 ? (
                            <div className="space-y-4">
                                {banners.map((banner) => (
                                    <Card
                                        key={banner._id}
                                        className="group border border-gray-200 hover:shadow-lg transition duration-200"
                                    >
                                        <CardContent className="p-0">
                                            <div className="flex flex-col lg:flex-row">
                                                <div className="lg:w-2/3 relative">
                                                    <img
                                                        src={banner.image}
                                                        alt={banner.type}
                                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                                                    />
                                                </div>
                                                <div className="lg:w-1/3 p-4 bg-gray-50 flex flex-col justify-between">
                                                    <div className="space-y-2">
                                                        <span
                                                            className={`inline-block px-3 py-1 rounded-full text-sm font-medium capitalize ${banner.type === "promo"
                                                                ? "bg-blue-100 text-blue-800"
                                                                : "bg-green-100 text-green-800"
                                                                }`}
                                                        >
                                                            {banner.type} Banner
                                                        </span>
                                                        <div className="text-sm text-gray-600 space-y-1">
                                                            <div className="flex justify-between">
                                                                <span>Size:</span> <span>1200x400px</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                <span>Format:</span> <span>JPG/PNG</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                <span>Status:</span>{" "}
                                                                <span className="text-green-600 font-medium">Active</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => openDeleteDialog(banner)}
                                                        className="w-full mt-4 flex items-center justify-center gap-2 cursor-pointer"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                        Delete Banner
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <ImageIcon className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No banners yet</h3>
                                <p className="text-gray-600">Upload your first banner to get started</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <AlertDialog open={deleteDialog.open} onOpenChange={closeDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Banner</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete the Banner "{deleteDialog.banner?.name}"?
                            This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={closeDeleteDialog}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() =>
                                handleDelete(deleteDialog.banner?._id, deleteDialog.banner?.name)
                            }
                            className="bg-red-600 hover:bg-red-700 cursor-pointer"
                        >
                            Delete Banner
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div >
    );
}

export default AdminBanner;
