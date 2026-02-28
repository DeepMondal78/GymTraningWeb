import { Dumbbell, Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <Dumbbell className="w-8 h-8 text-primary" />
              <span className="font-display font-bold text-xl tracking-wider text-white">
                GET IN SHAPE GYM<span className="text-primary">& FITNESS CENTRE</span>
              </span>
            </a>
            <p className="text-muted-foreground leading-relaxed">
              We provide the best equipment, expert trainers, and an unbeatable atmosphere to help you crush your fitness goals.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl text-white mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Classes', 'Pricing', 'Trainers', 'Schedule', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xl text-white mb-6 tracking-wide">Our Services</h4>
            <ul className="space-y-4">
              {['Weight Lifting', 'CrossFit', 'Personal Training', 'Cardio Fitness', 'Yoga Classes', 'Nutrition Plan'].map((link) => (
                <li key={link}>
                  <a href="#services" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl text-white mb-6 tracking-wide">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>Fire station in Bangaon, West Bengal</span>
              </li>
              <li className="flex items-center gap-4 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center gap-4 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>join@getinshape.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Get in Shape Gym & Fitness Centre. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
