import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-10 px-6 mt-10">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                {/* Company Info */}
                <div>
                    <h2 className="text-xl font-bold mb-4">ShopZone</h2>
                    <p className="text-sm text-gray-300">
                        Your go-to online store for the latest trends in fashion, electronics, and more.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link to="/shop/listing">Shop</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                    </ul>
                </div>

                {/* Customer Support */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Customer Support</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link to="/returns">Returns</Link></li>
                        <li><Link to="/shipping">Shipping Info</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                        <li><Link to="/terms">Terms of Service</Link></li>
                    </ul>
                </div>

                {/* Contact & Social */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Connect with Us</h3>
                    <div className="flex items-center gap-3 mb-2 text-gray-300 text-sm">
                        <Phone className="w-4 h-4" />
                        +91 98765 43210
                    </div>
                    <div className="flex items-center gap-3 mb-4 text-gray-300 text-sm">
                        <Mail className="w-4 h-4" />
                        support@shopzone.com
                    </div>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white"><Facebook className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-white"><Instagram className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-white"><Twitter className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} ShopZone. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
