import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateShopUserProfile, fetchCurrentUser } from "@/store/shopUserSlice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
} from "@/components/ui/card";
import {
    User,
    ShoppingBag,
    RotateCcw,
    Star,
    Heart,
    CreditCard,
    Lock,
    Edit3,
    Calendar,
    Phone,
    Mail,
    CheckCircle
} from "lucide-react";

function ShopUserAccount() {
    const dispatch = useDispatch();
    const { user, isLoading } = useSelector((state) => state.shopAuth);
    const [activeTab, setActiveTab] = useState('accounts');

    const [editData, setEditData] = useState({
        name: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        gender: "male",
        profileImage: ""
    });

    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        dispatch(fetchCurrentUser());
    }, [dispatch]);

    useEffect(() => {
        if (user) {
            setEditData({
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || "",
                dateOfBirth: user.dateOfBirth || "",
                gender: user.gender || "male",
                profileImage: user.profileImage || ""
            });
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditData(prev => ({ ...prev, [name]: value }));
    };

    const handleGenderChange = (gender) => {
        setEditData(prev => ({ ...prev, gender }));
    };

    const handleUpdate = () => {
        dispatch(updateShopUserProfile(editData));
        setIsEditing(false);
    };

    const sidebarItems = [
        { id: 'accounts', icon: User, label: 'My Accounts', active: true },
        { id: 'orders', icon: ShoppingBag, label: 'My Orders' },
        { id: 'returns', icon: RotateCcw, label: 'Returns & Cancel' },
        { id: 'ratings', icon: Star, label: 'My Rating & Reviews' },
        { id: 'wishlist', icon: Heart, label: 'My Wishlist' },
        { id: 'payment', icon: CreditCard, label: 'Payment' },
        { id: 'password', icon: Lock, label: 'Change Password' },
    ];

    if (isLoading || !user) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading your profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold text-gray-800 mb-8">Profile</h1>

                <div className="flex gap-6">
                    {/* Sidebar */}
                    <div className="w-80">
                        <Card className="shadow-sm">
                            <CardContent className="p-0">
                                {/* Profile Header */}
                                <div className="p-6 border-b">
                                    <div className="flex items-center space-x-3">
                                        <div className="relative">
                                            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                                                {editData.name.charAt(0) || 'K'}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Hello</p>
                                            <p className="font-semibold text-gray-800">{editData.name || 'Kazi Mahbub'}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Navigation Items */}
                                <div className="py-2">
                                    {sidebarItems.map((item) => {
                                        const Icon = item.icon;
                                        const isActive = item.id === activeTab;
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => setActiveTab(item.id)}
                                                className={`w-full flex items-center space-x-3 px-6 py-3 text-left hover:bg-gray-50 transition-colors ${isActive ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-700'
                                                    }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                                <span className="font-medium">{item.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <Card className="shadow-sm">
                            <CardContent className="p-8">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-xl font-semibold text-gray-800">Personal Information</h2>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setIsEditing(!isEditing)}
                                        className="text-blue-600 border-blue-600 hover:bg-blue-50"
                                    >
                                        <Edit3 className="w-4 h-4 mr-2" />
                                        {isEditing ? 'Cancel' : 'Change Profile Information'}
                                    </Button>
                                </div>

                                <div className="space-y-8">
                                    {/* Profile Image */}
                                    <div className="flex items-center space-x-4">
                                        <div className="relative">
                                            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                                                {editData.name.charAt(0) || 'K'}
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                                <CheckCircle className="w-4 h-4 text-white" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Form Fields */}
                                    <div className="grid gap-6">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                                Name
                                            </label>
                                            <Input
                                                name="name"
                                                value={editData.name}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className={`h-12 ${!isEditing ? "bg-gray-50 border-gray-200" : "border-gray-300"}`}
                                                placeholder="Enter your full name"
                                            />
                                        </div>

                                        {/* Date of Birth */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                                Date Of Birth
                                            </label>
                                            <div className="relative">
                                                <Input
                                                    name="dateOfBirth"
                                                    type="date"
                                                    value={editData.dateOfBirth}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                    className={`h-12 ${!isEditing ? "bg-gray-50 border-gray-200" : "border-gray-300"}`}
                                                />
                                                <Calendar className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                                            </div>
                                        </div>

                                        {/* Gender */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                                Gender
                                            </label>
                                            <div className="flex space-x-4">
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="gender"
                                                        value="male"
                                                        checked={editData.gender === 'male'}
                                                        onChange={() => handleGenderChange('male')}
                                                        disabled={!isEditing}
                                                        className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">Male</span>
                                                </label>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="gender"
                                                        value="female"
                                                        checked={editData.gender === 'female'}
                                                        onChange={() => handleGenderChange('female')}
                                                        disabled={!isEditing}
                                                        className="w-4 h-4 text-gray-600 border-gray-300 focus:ring-gray-500"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">Female</span>
                                                </label>
                                            </div>
                                        </div>

                                        {/* Phone Number */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                                Phone Number
                                            </label>
                                            <div className="flex">
                                                <div className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-md">
                                                    <div className="w-6 h-4 bg-red-600 rounded-sm mr-2"></div>
                                                    <span className="text-sm text-gray-600">+90</span>
                                                </div>
                                                <Input
                                                    name="phone"
                                                    value={editData.phone}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                    className={`h-12 rounded-l-none ${!isEditing ? "bg-gray-50 border-gray-200" : "border-gray-300"}`}
                                                    placeholder="123456789"
                                                />
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                                Email
                                            </label>
                                            <Input
                                                name="email"
                                                type="email"
                                                value={editData.email}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className={`h-12 ${!isEditing ? "bg-gray-50 border-gray-200" : "border-gray-300"}`}
                                                placeholder="your.email@example.com"
                                            />
                                        </div>
                                    </div>

                                    {/* Save Button */}
                                    {isEditing && (
                                        <div className="pt-6">
                                            <Button
                                                onClick={handleUpdate}
                                                className="bg-blue-600 hover:bg-blue-700 h-12 px-8"
                                            >
                                                Save Changes
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ShopUserAccount;