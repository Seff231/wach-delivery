import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Facebook, Instagram, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <Card className="w-full max-w-md rounded-2xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20">
        <CardContent className="p-6 text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white"
          >
            مرحبا 👋
          </motion.h1>

          <p className="text-gray-200 text-sm">
            اختار فين بغيت تتواصل معانا
          </p>

          <div className="space-y-3">
            <Button className="w-full flex items-center gap-2 bg-green-500 hover:bg-green-600">
              <MessageCircle size={18} /> WhatsApp
            </Button>

            <Button className="w-full flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
              <Facebook size={18} /> Facebook
            </Button>

            <Button className="w-full flex items-center gap-2 bg-pink-500 hover:bg-pink-600">
              <Instagram size={18} /> Instagram
            </Button>

            <Button className="w-full flex items-center gap-2 bg-gray-700 hover:bg-gray-800">
              <Phone size={18} /> Call Now
            </Button>
          </div>

          <p className="text-xs text-gray-400 pt-4">
            Scan the QR code to access this page
          </p>
        </CardContent>
      </Card>
    </div>
  );
}