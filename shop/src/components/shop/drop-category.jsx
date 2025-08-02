import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { categoryMenu } from "@/config/categoryMenu"; // ✅ Make sure this file exports properly

function CategoryDropdown() {
    return (
        <div className="w-full bg-white border-b shadow-sm overflow-x-auto">
            <ul className="flex whitespace-nowrap px-4 py-2 text-sm font-medium text-gray-700 gap-6">
                {categoryMenu.map((category, index) => (
                    <li key={index}>
                        <DropdownMenu>
                            <DropdownMenuTrigger className="hover:text-purple-700 outline-none">
                                {category.label}
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                align="start"
                                sideOffset={8}
                                className="bg-white shadow-xl rounded-md border mt-2 p-4 w-auto max-w-screen-xl"
                            >
                                <div className="grid grid-cols-3 gap-8 max-w-screen-lg">
                                    {category.subcategories.map((group, groupIndex) => (
                                        <div key={groupIndex}>
                                            <h4 className="text-sm font-semibold text-purple-700 mb-2">
                                                {group.groupLabel}
                                            </h4>
                                            <ul className="space-y-1">
                                                {group.items.map((item, itemIndex) => (
                                                    <li key={itemIndex}>
                                                        <Link
                                                            to={`/shop/listing?category=${encodeURIComponent(item)}`}
                                                            className="block text-gray-700 hover:text-purple-600 text-sm"
                                                        >
                                                            {item}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CategoryDropdown;
