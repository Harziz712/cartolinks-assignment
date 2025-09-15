"use client";
import { useState } from "react";
import { Bell, Headset, ImageSquare, List, X } from "phosphor-react";
import ThemeToggle from "./ToggleTheme";
import ProfileDropdown, { EditTab, Logo } from "./Navbarui";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const btnStyle =
    "bg-gray-100 dark:bg-gray-800 py-2 px-3 rounded-xl hover:bg-gray-200 hover:dark:bg-gray-700 text-gray-700 dark:text-gray-200";

  return (
    <nav className="w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur supports-[backdrop-filter]:bg-opacity-80">
      <div className="max-w-[100%] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navbar container */}
        <div className="flex h-16 items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center space-x-4">
            <Logo />
            <ProfileDropdown />
          </div>

          {/* CENTER (hidden on mobile) */}
          <div className="hidden md:flex flex-1 justify-center items-center">
            <EditTab
              className="flex justify-center items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-2 py-1 md:space-x-1 lg:space-x-3"
            />
          </div>

          {/* RIGHT */}
          <div className="flex items-center space-x-4">
            {/* hide these on small screens, show from md up */}
            <div className="hidden md:flex items-center space-x-4">
              <button className={`text-sm flex items-center gap-1 ${btnStyle}`}>
                <ImageSquare weight="fill" /> Gallery
              </button>
              <button className={`text-sm flex items-center gap-1 ${btnStyle}`}>
                <Headset weight="fill" /> Support
              </button>
              <button className={`relative p-2 ${btnStyle}`}>
                <Bell weight="fill" />
              </button>
              <ThemeToggle className={`${btnStyle}`} />
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-400 to-blue-400" />
            </div>

            {/* Mobile toggle button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-gray-700 dark:text-gray-200" />
              ) : (
                <List className="h-5 w-5 text-gray-700 dark:text-gray-200" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* === Mobile Menu === */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t absolute w-full z-10">
          <div className="px-2 py-3 space-y-2">
            <EditTab
              className="grid w-full items-center space-y-2 px-3 py-2"
              showText={true}
            />

            <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200">
              Gallery
            </button>
            <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200">
              Support
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
