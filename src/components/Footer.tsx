import { Globe, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-hero text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center text-center space-y-6">
          <Globe className="w-16 h-16 animate-bounce-slow" />
          
          <blockquote className="text-xl italic max-w-2xl">
            "Every small step you take today becomes a giant leap for Earth tomorrow."
          </blockquote>

          <div className="flex items-center gap-2 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 fill-current animate-pulse" />
            <span>for our planet</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:contact@ecosteps.com"
              className="flex items-center gap-2 hover:underline transition-all"
            >
              <Mail className="w-4 h-4" />
              contact@ecosteps.com
            </a>
          </div>

          <div className="text-xs opacity-80">
            © 2025 EcoSteps. Every action counts.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
