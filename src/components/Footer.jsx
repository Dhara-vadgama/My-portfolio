import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
          Built with <Heart size={14} className="text-primary" /> by
          <span className="gradient-text font-semibold">Dhara Vadgama</span>
        </p>
        <p className="text-muted-foreground text-xs mt-2">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
