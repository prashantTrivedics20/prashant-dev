import { Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-accent" />
          <span className="text-sm text-gray-500">
            Built by <span className="text-accent">Prashant Kumar</span>
          </span>
        </div>
        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} · Designed & developed with React + Tailwind
        </p>
      </div>
    </footer>
  );
}
