import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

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

import {
    Trash2,
    Image,
    Package,
    AlertCircle,
    CheckCircle,
    Edit3,
    DollarSign,
    Hash
} from "lucide-react";

import {
    getAllProducts,
    addNewProduct,
    editProduct,
    deleteProduct,
    setSelectedProduct,
    clearSelectedProduct
} from "../../store/productSlice.js";

import { fetchCategories, fetchBrands } from "../../store/categorySlice.js";

function AdminProduct() {
    // Redux hooks for dispatching actions and selecting state
    const dispatch = useDispatch();

    // Local component state
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        quantity: "",
        category: "",
        brand: "",
        gender: [],
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null); // State for image preview URL
    const [alert, setAlert] = useState({ show: false, message: "", type: "" }); // State for displaying alerts (success/error)
    const [isEditing, setIsEditing] = useState(false); // State to toggle between add/edit mode

    // Selectors to get data from Redux store
    const { products, loading, selectedProduct } = useSelector((state) => state.adminProducts);
    const { categories, brands } = useSelector((state) => state.category);
    const [deleteDialog, setDeleteDialog] = useState({ open: false, product: null }); // State for the delete confirmation dialog

    const genderOptions = ["male", "female", "unisex", "boys", "girls"];


    // Effect to fetch all products, categories, and brands on component mount
    useEffect(() => {
        dispatch(getAllProducts());
        dispatch(fetchCategories());
        dispatch(fetchBrands());
    }, [dispatch]); // Dependency array ensures this runs only once on mount

    // Effect to populate form when a product is selected for editing
    useEffect(() => {
        if (selectedProduct) {
            setFormData({
                name: selectedProduct.name,
                description: selectedProduct.description,
                price: selectedProduct.price.toString(), // Convert number to string for input value
                quantity: selectedProduct.quantity.toString(), // Convert number to string for input value
                category: selectedProduct.category?._id || selectedProduct.category || "",
                brand: selectedProduct.brand?._id || selectedProduct.brand || "",

                gender: selectedProduct.gender || [], // Ensure gender is an array
                image: null // Image is not pre-filled, user needs to re-upload if changing
            });
            setImagePreview(selectedProduct.image); // Set image preview from selected product
            setIsEditing(true); // Set edit mode to true
        }
    }, [selectedProduct]); // Reruns when selectedProduct changes

    // Helper function to show alerts
    const showAlert = (message, type = "error") => {
        setAlert({ show: true, message, type });
        setTimeout(() => setAlert({ show: false, message: "", type: "" }), 5000); // Hide alert after 5 seconds
    };

    // Handler for general input changes
    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    function handleGenderChange(selectedGender) {
        setFormData((prevData) => {
            const alreadySelected = prevData.gender.includes(selectedGender);
            return {
                ...prevData,
                gender: alreadySelected
                    ? prevData.gender.filter((g) => g !== selectedGender) // remove it
                    : [...prevData.gender, selectedGender] // add it
            };
        });
    }


    // Handler for image file input changes and preview
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setFormData(prev => ({ ...prev, image: file }));

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result); // Set image preview URL
            };
            reader.readAsDataURL(file); // Read file as data URL
        } else {
            setImagePreview(null); // Clear preview if no file selected
        }
    };

    // Form validation function
    const validateForm = () => {
        const { name, description, price, quantity, category, brand, image } = formData;

        if (!name || !description || !price || !quantity || !category || !brand) {
            showAlert("Please fill in all required fields.", "error");
            return false;
        }

        // Image is required only for new products, not for editing (unless changed)
        if (!isEditing && !image) {
            showAlert("Please select a product image.", "error");
            return false;
        }

        if (parseFloat(price) <= 0) { // Parse price to float for numerical comparison
            showAlert("Price must be greater than 0.", "error");
            return false;
        }

        if (parseInt(quantity) < 0) { // Parse quantity to integer for numerical comparison
            showAlert("Quantity cannot be negative.", "error");
            return false;
        }

        return true;
    };

    // Function to reset the form to its initial empty state
    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            price: "",
            quantity: "",
            category: "",
            brand: "",
            gender: [],
            image: null
        });
        setImagePreview(null);
        setIsEditing(false);
        dispatch(clearSelectedProduct()); // Clear selected product in Redux state
        // Manually reset file input to clear selected file visual
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = "";
    };

    // Handler for form submission (add or edit product)
    const handleSubmit = async () => {
        if (!validateForm()) return; // Validate form before submission

        const submitData = new FormData(); // Use FormData for file uploads
        submitData.append("name", formData.name);
        submitData.append("description", formData.description);
        submitData.append("price", formData.price);
        submitData.append("quantity", formData.quantity);
        submitData.append("category", formData.category);
        submitData.append("brand", formData.brand);
        submitData.append("gender", formData.gender[0]);


        if (formData.image) {
            submitData.append("my_file", formData.image); // Append image file
        }

        try {
            const action = isEditing
                ? dispatch(editProduct({ id: selectedProduct._id, formData: submitData }))
                : dispatch(addNewProduct(submitData));

            const result = await action; // Await the dispatched async thunk

            if (result.type.endsWith('/fulfilled')) {
                resetForm(); // Reset form on success
                showAlert(
                    isEditing ? "Product updated successfully!" : "Product created successfully!",
                    "success"
                );
            } else {
                console.error("Action rejected:", result.payload || result.error);
                showAlert(
                    result.payload || "Operation failed. Please try again.", // Display error message from payload or generic
                    "error"
                );
            }
        } catch (error) {
            console.error("Submit error:", error);
            showAlert(
                isEditing ? "Failed to update product." : "Failed to create product.",
                "error"
            );
        }
    };

    // Handler to set a product for editing
    const handleEdit = (product) => {
        dispatch(setSelectedProduct(product));
    };

    // Handler to cancel editing and reset form
    const handleCancelEdit = () => {
        resetForm();
    };

    // Handler for deleting a product
    const handleDelete = async (id) => {
        try {
            await dispatch(deleteProduct(id));
            showAlert("Product deleted successfully!", "success");
            setDeleteDialog({ open: false, product: null }); // Close dialog on success
        } catch (error) {
            showAlert("Failed to delete product. Please try again.", "error");
            setDeleteDialog({ open: false, product: null }); // Close dialog even on error
        }
    };

    // Functions to open and close the delete confirmation dialog
    const openDeleteDialog = (product) => {
        setDeleteDialog({ open: true, product });
    };

    const closeDeleteDialog = () => {
        setDeleteDialog({ open: false, product: null });
    };

    // Helper functions to get brand/category names from their IDs
    const getBrandName = (brandId) => {
        const brand = brands?.find(b => b._id === brandId);
        return brand ? brand.name : 'Unknown Brand';
    };

    const getCategoryName = (categoryId) => {
        const category = categories?.find(c => c._id === categoryId);
        return category ? category.name : 'Unknown Category';
    };

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Product Management</h2>
                <p className="text-gray-600">Create and manage your product catalog</p>
            </div>

            {/* Alert component for success/error messages */}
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

            {/* Product Add/Edit Form */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">
                        {isEditing ? "Edit Product" : "Add New Product"}
                    </h3>
                    {isEditing && (
                        <Button variant="outline" onClick={handleCancelEdit}>
                            Cancel Edit
                        </Button>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Product Name Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Product Name *
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Enter product name"
                                    value={formData.name}
                                    onChange={(e) => handleInputChange("name", e.target.value)}
                                    className="h-11"
                                    maxLength={100}
                                />
                            </div>
                            {/* Brand Select */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Brand *
                                </label>
                                <Select
                                    value={formData.brand}
                                    onValueChange={(value) => handleInputChange("brand", value)}
                                >
                                    <SelectTrigger className="h-11">
                                        <SelectValue placeholder="Select brand" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {brands?.map((brand) => (
                                            <SelectItem key={brand._id} value={brand._id}>
                                                {brand.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Description Textarea */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description *
                            </label>
                            <Textarea
                                placeholder="Enter product description"
                                value={formData.description}
                                onChange={(e) => handleInputChange("description", e.target.value)}
                                className="min-h-[100px]"
                                maxLength={2000}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Price Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Price * ($)
                                </label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={formData.price}
                                    onChange={(e) => handleInputChange("price", e.target.value)}
                                    className="h-11"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                            {/* Quantity Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Quantity *
                                </label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={formData.quantity}
                                    onChange={(e) => handleInputChange("quantity", e.target.value)}
                                    className="h-11"
                                    min="0"
                                />
                            </div>
                            {/* Category Select */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Category *
                                </label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(value) => handleInputChange("category", value)}
                                >
                                    <SelectTrigger className="h-11">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories?.map((category) => (
                                            <SelectItem key={category._id} value={category._id}>
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Gender
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {genderOptions.map((gender) => (
                                    <Button
                                        key={gender}
                                        type="button"
                                        variant={formData.gender.includes(gender) ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => handleGenderChange(gender)}
                                        className="capitalize"
                                    >
                                        {gender}
                                    </Button>
                                ))}
                            </div>
                        </div>


                        {/* Product Image Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product Image {!isEditing && "*"}
                            </label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="h-11"
                            />
                        </div>
                    </div>

                    {/* Image Preview Area */}
                    <div className="flex items-start justify-center">
                        <div className="w-full max-w-sm">
                            <div className="aspect-square bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                                {imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="w-full h-full object-cover rounded-lg"
                                        onError={(e) => {
                                            // Fallback for broken image links
                                            e.target.src =
                                                "https://via.placeholder.com/300x300.png?text=Image+Unavailable";
                                        }}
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

                {/* Submit Button */}
                <div className="flex justify-end mt-6">
                    <Button
                        onClick={handleSubmit}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700"
                        disabled={loading} // Disable button during API calls
                    >
                        {loading ? (isEditing ? "Updating..." : "Adding...") : (isEditing ? "Update Product" : "Add Product")}
                    </Button>
                </div>
            </div>

            {/* Product List Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Products ({products?.length || 0})</h3>
                    <div className="flex items-center text-sm text-gray-500">
                        <Package className="w-4 h-4 mr-1" />
                        Total Products
                    </div>
                </div>

                {/* Loading state for product list */}
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        <p className="ml-3 text-gray-600">Loading products...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {/* Render products or "No products found" message */}
                        {Array.isArray(products) && products.length > 0 ? (
                            products.map((product) => (
                                <div
                                    key={product._id}
                                    className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 hover:border-gray-300"
                                >
                                    <div className="aspect-square bg-gray-50 relative overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                            onError={(e) => {
                                                e.target.src =
                                                    "https://via.placeholder.com/300x300.png?text=Image+Unavailable";
                                            }}
                                        />
                                        <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                                            <Hash className="w-3 h-3 inline mr-1" />
                                            {product.quantity}
                                        </div>
                                    </div>

                                    <div className="p-4">
                                        <h4 className="font-semibold text-gray-900 text-sm mb-1 truncate" title={product.name}>
                                            {product.name}
                                        </h4>
                                        <p className="text-xs text-gray-500 mb-2">
                                            {/* Safely display brand name, checking if it's an object or just an ID */}
                                            {typeof product.brand === 'object' ? product.brand.name : getBrandName(product.brand)}
                                        </p>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-lg font-bold text-green-600">
                                                <DollarSign className="w-4 h-4 inline" />
                                                {product.price}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {
                                                    typeof product.category === 'object' && product.category !== null
                                                        ? product.category.name
                                                        : getCategoryName(product.category)
                                                }
                                            </span>

                                        </div>
                                        {product.gender && product.gender.length > 0 && (
                                            <div className="flex flex-wrap gap-1 mb-3">
                                                {product.gender.map((g, index) => (
                                                    <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded capitalize">
                                                        {g}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="flex-1 h-8 text-xs"
                                                onClick={() => handleEdit(product)}
                                            >
                                                <Edit3 className="w-3 h-3 mr-1" />
                                                Edit
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                className="flex-1 h-8 text-xs"
                                                onClick={() => openDeleteDialog(product)}
                                            >
                                                <Trash2 className="w-3 h-3 mr-1" />
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12">
                                <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                <p className="text-gray-500 text-lg mb-2">No products found</p>
                                <p className="text-gray-400 text-sm">Create your first product using the form above</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Delete Confirmation AlertDialog */}
            <AlertDialog open={deleteDialog.open} onOpenChange={closeDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Product</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete "{deleteDialog.product?.name}"?
                            This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={closeDeleteDialog}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => handleDelete(deleteDialog.product?._id)}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Delete Product
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

export default AdminProduct;