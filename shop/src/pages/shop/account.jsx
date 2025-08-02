import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import Address from "@/components/shop/address";
import ShoppingOrders from "@/components/shop/order";
import { useSelector } from "react-redux";
import { useState } from "react";
import {
  User,
  Phone,

  MapPin,
  Package,
  Settings,
  Save,
  X,
  Camera,
  Shield,
  CreditCard,
  Bell,
  Heart,
  Star,
  Award,
  Gift,
  Pencil
} from "lucide-react";

function ShoppingAccount() {
  const { user } = useSelector((state) => state.shopUser);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    userName: user?.userName || "",
    email: user?.email || "",
    phone: "",
    dateOfBirth: "",
    gender: ""
  });

  const handleSaveProfile = () => {
    // Handle profile save logic here
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setProfileData({
      userName: user?.userName || "",
      email: user?.email || "",
      phone: "",
      dateOfBirth: "",
      gender: ""
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container px-4 py-8 mx-auto">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">


          {/* Sidebar - Profile Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardContent className="p-6">
                {/* Profile Avatar */}
                <div className="mb-6 text-center">
                  <div className="relative inline-block">
                    <div className="flex items-center justify-center w-24 h-24 mb-4 text-2xl font-bold text-white rounded-full bg-gradient-to-br from-orange-400 to-orange-600">
                      {user?.userName?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <button className="absolute bottom-0 right-0 flex items-center justify-center w-8 h-8 transition-colors bg-white border-2 border-orange-500 rounded-full hover:bg-orange-50">
                      <Camera className="w-4 h-4 text-orange-600" />
                    </button>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{user?.userName}</h3>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                </div>

                {/* Quick Stats */}
                <div className="space-y-4">
                  <div className="p-3 border border-orange-200 rounded-lg bg-orange-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Package className="w-4 h-4 mr-2 text-orange-600" />
                        <span className="text-sm font-medium text-orange-900">Total Orders</span>
                      </div>
                      <span className="text-lg font-bold text-orange-600">12</span>
                    </div>
                  </div>

                  <div className="p-3 border border-green-200 rounded-lg bg-green-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-2 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Reviews</span>
                      </div>
                      <span className="text-lg font-bold text-green-600">8</span>
                    </div>
                  </div>

                  <div className="p-3 border border-blue-200 rounded-lg bg-blue-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Heart className="w-4 h-4 mr-2 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">Wishlist</span>
                      </div>
                      <span className="text-lg font-bold text-blue-600">25</span>
                    </div>
                  </div>
                </div>

                {/* Member Badge */}
                <div className="p-4 mt-6 border border-purple-200 rounded-lg bg-gradient-to-r from-purple-100 to-pink-100">
                  <div className="flex items-center">
                    <Award className="w-5 h-5 mr-2 text-purple-600" />
                    <div>
                      <div className="text-sm font-semibold text-purple-900">Prime Member</div>
                      <div className="text-xs text-purple-700">Since 2023</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="border border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <Tabs defaultValue="profile" className="w-full">
                  <TabsList className="grid w-full grid-cols-5 mb-6">
                    <TabsTrigger value="profile" className="flex items-center">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </TabsTrigger>
                    <TabsTrigger value="orders" className="flex items-center">
                      <Package className="w-4 h-4 mr-2" />
                      Orders
                    </TabsTrigger>
                    <TabsTrigger value="address" className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      Addresses
                    </TabsTrigger>
                    <TabsTrigger value="payment" className="flex items-center">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Payment
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="flex items-center">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </TabsTrigger>
                  </TabsList>

                  {/* Profile Tab */}
                  <TabsContent value="profile" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                      {!isEditingProfile ? (
                        <Button
                          onClick={() => setIsEditingProfile(true)}
                          className="text-white bg-orange-600 hover:bg-orange-700"
                        >
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit Profile
                        </Button>
                      ) : (
                        <div className="flex space-x-2">
                          <Button
                            onClick={handleSaveProfile}
                            className="text-white bg-green-600 hover:bg-green-700"
                          >
                            <Save className="w-4 h-4 mr-2" />
                            Save
                          </Button>
                          <Button
                            onClick={handleCancelEdit}
                            variant="outline"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Cancel
                          </Button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <Label htmlFor="userName" className="text-sm font-medium text-gray-700">
                          Full Name
                        </Label>
                        <Input
                          id="userName"
                          value={profileData.userName}
                          onChange={(e) => setProfileData({ ...profileData, userName: e.target.value })}
                          disabled={!isEditingProfile}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          disabled={!isEditingProfile}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                          disabled={!isEditingProfile}
                          className="mt-1"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>

                      <div>
                        <Label htmlFor="dateOfBirth" className="text-sm font-medium text-gray-700">
                          Date of Birth
                        </Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={profileData.dateOfBirth}
                          onChange={(e) => setProfileData({ ...profileData, dateOfBirth: e.target.value })}
                          disabled={!isEditingProfile}
                          className="mt-1"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="gender" className="text-sm font-medium text-gray-700">
                          Gender
                        </Label>
                        <select
                          id="gender"
                          value={profileData.gender}
                          onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })}
                          disabled={!isEditingProfile}
                          className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-50"
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                      </div>
                    </div>

                    {/* Account Security */}
                    <div className="pt-6 border-t border-gray-200">
                      <h3 className="flex items-center mb-4 text-lg font-semibold text-gray-900">
                        <Shield className="w-5 h-5 mr-2 text-green-600" />
                        Account Security
                      </h3>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Button variant="outline" className="justify-start">
                          <Shield className="w-4 h-4 mr-2" />
                          Change Password
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <Phone className="w-4 h-4 mr-2" />
                          Two-Factor Authentication
                        </Button>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Orders Tab */}
                  <TabsContent value="orders">
                    <ShoppingOrders />
                  </TabsContent>

                  {/* Address Tab */}
                  <TabsContent value="address">
                    <Address />
                  </TabsContent>

                  {/* Payment Tab */}
                  <TabsContent value="payment" className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Payment Methods</h2>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <Card className="border border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center">
                              <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
                              <span className="font-medium">•••• •••• •••• 1234</span>
                            </div>
                            <span className="px-2 py-1 text-xs text-green-800 bg-green-100 rounded">Default</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            <div>Visa ending in 1234</div>
                            <div>Expires 12/25</div>
                          </div>
                          <div className="flex mt-3 space-x-2">
                            <Button size="sm" variant="outline">Edit</Button>
                            <Button size="sm" variant="outline" className="text-red-600">Remove</Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="transition-colors border-2 border-gray-300 border-dashed cursor-pointer hover:border-orange-300">
                        <CardContent className="p-4 text-center">
                          <div className="mb-2 text-gray-400">
                            <CreditCard className="w-8 h-8 mx-auto" />
                          </div>
                          <div className="text-sm text-gray-600">Add New Payment Method</div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Settings Tab */}
                  <TabsContent value="settings" className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>

                    <div className="space-y-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Bell className="w-5 h-5 mr-3 text-blue-600" />
                              <div>
                                <div className="font-medium">Email Notifications</div>
                                <div className="text-sm text-gray-600">Receive order updates and promotions</div>
                              </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                            </label>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Gift className="w-5 h-5 mr-3 text-purple-600" />
                              <div>
                                <div className="font-medium">Promotional Offers</div>
                                <div className="text-sm text-gray-600">Get notified about deals and discounts</div>
                              </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                            </label>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-red-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-red-900">Delete Account</div>
                              <div className="text-sm text-red-700">Permanently delete your account and all data</div>
                            </div>
                            <Button variant="destructive" size="sm">
                              Delete Account
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingAccount;