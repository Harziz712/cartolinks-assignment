"use client";
import { 
  House, 
  ImageSquare, 
  VideoCamera, 
  Folder,
  CaretDown,
  MagicWand,
  PaintBrush,
  PenNib, 
} from "phosphor-react";
import { useEffect, useRef, useState } from "react";

interface EditTabProps {
  className?: string;
  showText?: boolean;
}

const navItems = [
  { icon: House, label: "Home" },
  { icon: ImageSquare, label: "Images" },
  { icon: VideoCamera, label: "Videos" },
  { icon: MagicWand, label: "enhancer" },
  { icon: PaintBrush, label: "color" },
  { icon: PenNib, label: "edit" },
  { icon: Folder, label: "Files" },
];

export const EditTab = ({ className, showText = false }: EditTabProps) => {
  const [active, setActive] = useState("Home");

  return (
    <div className={className}>
      {navItems.map(({ icon: Icon, label }) => {
        const isActive = active === label;
        return (
          <button
            key={label}
            onClick={() => setActive(label)}
            className={`flex items-center space-x-2 p-2 rounded-lg transition-colors
              ${isActive ? "bg-white shadow-sm dark:bg-gray-700" : "hover:bg-gray-200 dark:hover:bg-gray-700"}`}
          >
            <Icon
              size={20}
              className={`${
                isActive
                  ? "text-black dark:text-white"
                  : "text-gray-700 dark:text-gray-200"
              }`}
              weight="fill"
            />
            {showText && (
              <span
                className={`${
                  isActive
                    ? "text-black dark:text-white"
                    : "text-gray-700 dark:text-gray-200"
                }`}
              >
                {label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};



export default function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left " ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center space-x-2 px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-purple-400 to-blue-400" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
          Akanbi Abdulazeez k.
        </span>
        <CaretDown className="h-4 w-4 text-gray-500 dark:text-gray-300" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-lg bg-white dark:bg-gray-900 shadow-lg ring-1  ring-black/5">
          <div className="py-1">
            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              Profile
            </button>
            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              Settings
            </button>
            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              Creations
            </button>
            <button className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800">
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


export const Logo = () => {
    return (
        <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-700 dark:text-gray-200">Ak</span>
        </div>
    );
}


