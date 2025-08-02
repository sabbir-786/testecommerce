import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    Card, CardHeader, CardTitle, CardContent
} from "@/components/ui/card";
import {
    Table, TableHeader, TableBody, TableRow, TableHead, TableCell
} from "@/components/ui/table";
import {
    Button
} from "@/components/ui/button";
import {
    AlertDialog, AlertDialogTrigger, AlertDialogContent,
    AlertDialogHeader, AlertDialogFooter, AlertDialogTitle,
    AlertDialogDescription, AlertDialogCancel, AlertDialogAction
} from "@/components/ui/alert-dialog";
import {
    DropdownMenu, DropdownMenuTrigger,
    DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import {
    Input
} from "@/components/ui/input";
import {
    Badge
} from "@/components/ui/badge";
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from "@/components/ui/dialog";
import {
    Label
} from "@/components/ui/label";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";

import {
    fetchAdminUsers,
    updateAdminUser,
    deleteAdminUser,
    resetAdminUserPassword,
    blockUnblockUser,
} from "./../../store/userSlice.js"; // or correct path


import {
    Download, Plus, Filter, Search, Users, Shield, ShieldCheck,
    Mail, Phone, Calendar, Pencil, Trash, Lock, Unlock, KeyRound,
    MoreHorizontal, Eye, UserCheck, UserX, Ban, CheckCircle,
    XCircle, AlertTriangle
} from "lucide-react";

// Mock data for demonstration
const mockUsers = [
    {
        _id: "1",
        userName: "John Doe",
        email: "john.doe@example.com",
        phone: "+1-555-0123",
        role: "admin",
        status: "active",
        isBlocked: false,
        createdAt: "2024-01-15T10:30:00Z",
        avatarUrl: null
    },
    {
        _id: "2",
        userName: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+1-555-0124",
        role: "user",
        status: "inactive",
        isBlocked: false,
        createdAt: "2024-02-20T14:45:00Z",
        avatarUrl: null
    },
    {
        _id: "3",
        userName: "Mike Johnson",
        email: "mike.johnson@example.com",
        phone: "+1-555-0125",
        role: "moderator",
        status: "banned",
        isBlocked: true,
        createdAt: "2024-03-10T09:15:00Z",
        avatarUrl: null
    },
    {
        _id: "4",
        userName: "Sarah Wilson",
        email: "sarah.wilson@example.com",
        phone: "+1-555-0126",
        role: "user",
        status: "active",
        isBlocked: false,
        createdAt: "2024-01-25T16:20:00Z",
        avatarUrl: null
    },
    {
        _id: "5",
        userName: "David Brown",
        email: "david.brown@example.com",
        phone: "+1-555-0127",
        role: "moderator",
        status: "active",
        isBlocked: false,
        createdAt: "2024-02-05T11:30:00Z",
        avatarUrl: null
    }
];

function AdminUsers() {
    const dispatch = useDispatch();
    const { users } = useSelector((state) => state.adminUsers || {});

    // State management
    const [searchTerm, setSearchTerm] = useState("");
    const [deleteUserId, setDeleteUserId] = useState(null);
    const [resetUserId, setResetUserId] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterRole, setFilterRole] = useState("all");
    const [viewUserId, setViewUserId] = useState(null);
    const [editUserId, setEditUserId] = useState(null);
    const [editUserData, setEditUserData] = useState({});
    const [deleteType, setDeleteType] = useState("soft"); // soft or hard

    useEffect(() => {
        dispatch(fetchAdminUsers()); // Commented out for demo
    }, [dispatch]);

    // Event handlers
    const handleDeleteUser = () => {
        if (deleteUserId) {
            dispatch(deleteAdminUser({ userId: deleteUserId, type: deleteType }));
            setDeleteUserId(null);
            setDeleteType("soft");
        }
    };

    const handleResetPassword = () => {
        if (resetUserId) {
            dispatch(resetAdminUserPassword(resetUserId));
            setResetUserId(null);
        }
    };

    const handleStatusChange = (userId, newStatus) => {
        dispatch(changeUserStatus({ userId, status: newStatus }));
    };

    const handleEditUser = () => {
        if (editUserId && editUserData) {
            dispatch(updateUserProfile({ userId: editUserId, userData: editUserData }));
            setEditUserId(null);
            setEditUserData({});
        }
    };

    const openEditDialog = (user) => {
        setEditUserId(user._id);
        setEditUserData({
            userName: user.userName,
            email: user.email,
            phone: user.phone,
            role: user.role
        });
    };

    // Filter and search logic
    const filteredUsers = users?.filter((user) => {
        const matchesSearch =
            user.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (user.phone && user.phone.includes(searchTerm));

        const matchesStatusFilter =
            filterStatus === "all" ||
            (filterStatus === "active" && user.status === "active") ||
            (filterStatus === "inactive" && user.status === "inactive") ||
            (filterStatus === "banned" && user.status === "banned");

        const matchesRoleFilter =
            filterRole === "all" || user.role === filterRole;

        return matchesSearch && matchesStatusFilter && matchesRoleFilter;
    });

    // Utility functions
    const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase();
    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

    // Statistics
    const totalUsers = users?.length || 0;
    const activeUsers = users?.filter(user => user.status === "active").length || 0;
    const bannedUsers = users?.filter(user => user.status === "banned").length || 0;
    const inactiveUsers = users?.filter(user => user.status === "inactive").length || 0;

    const getStatusColor = (status) => {
        switch (status) {
            case "active": return "bg-green-100 text-green-700 border-green-200";
            case "inactive": return "bg-yellow-100 text-yellow-700 border-yellow-200";
            case "banned": return "bg-red-100 text-red-700 border-red-200";
            default: return "bg-gray-100 text-gray-700 border-gray-200";
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case "active": return <CheckCircle className="w-3 h-3" />;
            case "inactive": return <XCircle className="w-3 h-3" />;
            case "banned": return <Ban className="w-3 h-3" />;
            default: return <AlertTriangle className="w-3 h-3" />;
        }
    };

    const viewingUser = users?.find(user => user._id === viewUserId);

    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
                        <p className="text-gray-600 mt-1">Manage and monitor user accounts with comprehensive permissions</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline">
                            <Download className="w-4 h-4 mr-2" /> Export
                        </Button>
                        <Button>
                            <Plus className="w-4 h-4 mr-2" /> Add User
                        </Button>
                    </div>
                </div>

                {/* Enhanced Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <StatCard title="Total Users" value={totalUsers} icon={<Users />} color="blue" />
                    <StatCard title="Active Users" value={activeUsers} icon={<UserCheck />} color="green" />
                    <StatCard title="Inactive Users" value={inactiveUsers} icon={<UserX />} color="yellow" />
                    <StatCard title="Banned Users" value={bannedUsers} icon={<Ban />} color="red" />
                </div>

                {/* Enhanced Search & Filter */}
                <Card>
                    <CardHeader className="border-b">
                        <div className="flex flex-col lg:flex-row justify-between gap-4">
                            <CardTitle>Users Directory</CardTitle>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="relative">
                                    <Input
                                        placeholder="Search by name, email, or phone..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 min-w-[250px]"
                                    />
                                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                </div>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline">
                                            <Filter className="w-4 h-4 mr-2" /> Status
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onClick={() => setFilterStatus("all")}>All Status</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setFilterStatus("active")}>Active</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setFilterStatus("inactive")}>Inactive</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setFilterStatus("banned")}>Banned</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline">
                                            <Shield className="w-4 h-4 mr-2" /> Role
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onClick={() => setFilterRole("all")}>All Roles</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setFilterRole("admin")}>Admin</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setFilterRole("moderator")}>Moderator</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setFilterRole("user")}>User</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Joined</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredUsers?.map(user => (
                                    <TableRow key={user._id} className="group">
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                {user.avatarUrl ? (
                                                    <img src={user.avatarUrl} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm">
                                                        {getInitials(user.userName)}
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="font-medium">{user.userName}</div>
                                                    <div className="text-sm text-gray-500 flex items-center gap-1">
                                                        <Mail className="w-3 h-3" /> {user.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="text-sm text-gray-600 flex items-center gap-2">
                                                <Phone className="w-3 h-3" />
                                                {user.phone || "—"}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="capitalize">
                                                {user.role}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge className={getStatusColor(user.status)}>
                                                <div className="flex items-center gap-1">
                                                    {getStatusIcon(user.status)}
                                                    <span className="capitalize">{user.status}</span>
                                                </div>
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="text-sm text-gray-600 flex items-center gap-2">
                                                <Calendar className="w-3 h-3" />
                                                {formatDate(user.createdAt || Date.now())}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                                                <IconButton
                                                    icon={<Eye />}
                                                    onClick={() => setViewUserId(user._id)}
                                                    tooltip="View Profile"
                                                />
                                                <IconButton
                                                    icon={<Pencil />}
                                                    onClick={() => openEditDialog(user)}
                                                    tooltip="Edit User"
                                                />
                                                <IconButton
                                                    icon={<KeyRound />}
                                                    onClick={() => setResetUserId(user._id)}
                                                    tooltip="Reset Password"
                                                />

                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <IconButton icon={<MoreHorizontal />} />
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => handleStatusChange(user._id, "active")} className="text-green-600">
                                                            <UserCheck className="w-4 h-4 mr-2" /> Activate
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleStatusChange(user._id, "inactive")} className="text-yellow-600">
                                                            <UserX className="w-4 h-4 mr-2" /> Deactivate
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleStatusChange(user._id, "banned")} className="text-orange-600">
                                                            <Ban className="w-4 h-4 mr-2" /> Ban User
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem
                                                            onClick={() => {
                                                                setDeleteUserId(user._id);
                                                                setDeleteType("soft");
                                                            }}
                                                            className="text-red-600"
                                                        >
                                                            <Trash className="w-4 h-4 mr-2" /> Soft Delete
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => {
                                                                setDeleteUserId(user._id);
                                                                setDeleteType("hard");
                                                            }}
                                                            className="text-red-800"
                                                        >
                                                            <Trash className="w-4 h-4 mr-2" /> Hard Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {filteredUsers?.length === 0 && (
                            <div className="text-center py-16 text-gray-500">
                                <Users className="w-10 h-10 mx-auto mb-3" />
                                <p className="text-sm">No users found matching your criteria.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* View User Profile Dialog */}
                <Dialog open={!!viewUserId} onOpenChange={(open) => !open && setViewUserId(null)}>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>User Profile</DialogTitle>
                        </DialogHeader>
                        {viewingUser && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    {viewingUser.avatarUrl ? (
                                        <img src={viewingUser.avatarUrl} alt="avatar" className="w-16 h-16 rounded-full object-cover" />
                                    ) : (
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-bold text-lg">
                                            {getInitials(viewingUser.userName)}
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="text-lg font-semibold">{viewingUser.userName}</h3>
                                        <Badge className="capitalize">{viewingUser.role}</Badge>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-gray-500" />
                                        <span>{viewingUser.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-gray-500" />
                                        <span>{viewingUser.phone || "Not provided"}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-gray-500" />
                                        <span>Joined {formatDate(viewingUser.createdAt)}</span>
                                    </div>
                                </div>
                                <div>
                                    <Badge className={getStatusColor(viewingUser.status)}>
                                        <div className="flex items-center gap-1">
                                            {getStatusIcon(viewingUser.status)}
                                            <span className="capitalize">{viewingUser.status}</span>
                                        </div>
                                    </Badge>
                                </div>
                            </div>
                        )}
                    </DialogContent>
                </Dialog>

                {/* Edit User Dialog */}
                <Dialog open={!!editUserId} onOpenChange={(open) => !open && setEditUserId(null)}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Edit User Information</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="userName">Full Name</Label>
                                <Input
                                    id="userName"
                                    value={editUserData.userName || ""}
                                    onChange={(e) => setEditUserData(prev => ({ ...prev, userName: e.target.value }))}
                                />
                            </div>
                            <div>
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={editUserData.email || ""}
                                    onChange={(e) => setEditUserData(prev => ({ ...prev, email: e.target.value }))}
                                />
                            </div>
                            <div>
                                <Label htmlFor="phone">Phone</Label>
                                <Input
                                    id="phone"
                                    value={editUserData.phone || ""}
                                    onChange={(e) => setEditUserData(prev => ({ ...prev, phone: e.target.value }))}
                                />
                            </div>
                            <div>
                                <Label htmlFor="role">Role</Label>
                                <Select value={editUserData.role || ""} onValueChange={(value) => setEditUserData(prev => ({ ...prev, role: value }))}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="user">User</SelectItem>
                                        <SelectItem value="moderator">Moderator</SelectItem>
                                        <SelectItem value="admin">Admin</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setEditUserId(null)}>Cancel</Button>
                            <Button onClick={handleEditUser}>Save Changes</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Delete User Confirmation */}
                <AlertDialog open={!!deleteUserId} onOpenChange={(open) => !open && setDeleteUserId(null)}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                {deleteType === "hard" ? "Permanently Delete User" : "Delete User"}
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                {deleteType === "hard"
                                    ? "This will permanently delete the user and all associated data. This action cannot be undone."
                                    : "This will soft delete the user. The account can be restored later if needed."
                                }
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleDeleteUser}
                                className={deleteType === "hard" ? "bg-red-600 hover:bg-red-700" : ""}
                            >
                                {deleteType === "hard" ? "Permanently Delete" : "Delete"}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

                {/* Reset Password Confirmation */}
                <AlertDialog open={!!resetUserId} onOpenChange={(open) => !open && setResetUserId(null)}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Reset Password</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to reset this user's password? They will receive an email with instructions to set a new password.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleResetPassword}>
                                Reset Password
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, color }) {
    const getStatCardClasses = (color) => {
        switch (color) {
            case "blue": return "bg-blue-100 text-blue-600";
            case "green": return "bg-green-100 text-green-600";
            case "yellow": return "bg-yellow-100 text-yellow-600";
            case "red": return "bg-red-100 text-red-600";
            default: return "bg-gray-100 text-gray-600";
        }
    };

    const getTextColor = (color) => {
        switch (color) {
            case "blue": return "text-blue-600";
            case "green": return "text-green-600";
            case "yellow": return "text-yellow-600";
            case "red": return "text-red-600";
            default: return "text-gray-600";
        }
    };

    return (
        <Card className="shadow-sm border">
            <CardContent className="p-5 flex justify-between items-center">
                <div>
                    <p className="text-sm text-gray-500">{title}</p>
                    <p className={`text-2xl font-semibold ${getTextColor(color)}`}>{value}</p>
                </div>
                <div className={`p-3 rounded-full ${getStatCardClasses(color)}`}>
                    {icon}
                </div>
            </CardContent>
        </Card>
    );
}

function IconButton({ icon, onClick, tooltip }) {
    return (
        <Button
            size="icon"
            variant="ghost"
            className="w-8 h-8 p-0 hover:bg-muted"
            onClick={onClick}
            title={tooltip}
        >
            {icon}
        </Button>
    );
}

export default AdminUsers;