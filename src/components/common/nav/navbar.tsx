"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Cpu, Menu, X, User2, ChevronDown, LogOut, Bot } from "lucide-react";
import { useAppSelector } from "@/hook";
import { RootState } from "@/store";
import { ConfirmLogoutModal } from "./logout-modal";
import { AppRouteConstants } from "@/navigation";
import { BaseButton } from "../base-button";

export const Navbar = () => {
  const router = useRouter();

  const [isMenuOpen, setMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLogoutModal, setLogoutModal] = useState(false);

  const { user } = useAppSelector((state: RootState) => state.user);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  }, [isMenuOpen]);

  return (
    <div className="w-full">
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => router.push("/")}
          >
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <Cpu size={18} className="text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">
              InterviewAI
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="nav-link">
              AI Features
            </a>
            <a href="#how-it-works" className="nav-link">
              AI Process
            </a>
            <a href="#pricing" className="nav-link">
              Pricing
            </a>
          </div>

          {/* Desktop User Actions */}
          <div className="hidden md:flex items-center gap-4">
            {!user.data ? (
              <Link
                href={AppRouteConstants.LOGIN}
                className="px-5 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition flex items-center gap-2 text-sm"
              >
                <Bot size={16} />
                Launch AI
              </Link>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <BaseButton
                  onClick={() => setShowDropdown((p) => !p)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg border border-gray-200 hover:bg-gray-200 transition"
                >
                  <User2 size={18} />
                  <span className="text-sm font-medium">
                    {user.data.firstName}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      showDropdown ? "rotate-180" : ""
                    }`}
                  />
                </BaseButton>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-md py-2 z-50">
                    <button
                      onClick={() => {
                        setLogoutModal(true);
                        setShowDropdown(false);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50 p-6 transition-transform duration-300 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <Cpu size={18} className="text-white" />
            </div>
            <span className="text-lg font-semibold">InterviewAI</span>
          </div>

          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <X size={22} />
          </button>
        </div>

        <div className="space-y-4">
          <a href="#features" className="mobile-link">
            AI Features
          </a>
          <a href="#how-it-works" className="mobile-link">
            AI Process
          </a>
          <a href="#pricing" className="mobile-link">
            Pricing
          </a>

          {!user.data ? (
            <Link
              href={AppRouteConstants.LOGIN}
              className="block w-full py-3 bg-gray-900 text-white text-center rounded-lg font-medium mt-4"
            >
              Launch AI
            </Link>
          ) : (
            <>
              <div className="p-4 bg-gray-50 border rounded-lg mt-4">
                <p className="text-gray-900 font-medium">
                  {user.data.firstName}
                </p>
                <p className="text-gray-600 text-sm">{user.data.email}</p>
              </div>

              <button
                onClick={() => {
                  setLogoutModal(true);
                  setMenuOpen(false);
                }}
                className="w-full mt-3 flex items-center justify-center gap-2 py-3 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      <ConfirmLogoutModal
        isOpen={isLogoutModal}
        onClose={() => setLogoutModal(false)}
      />

      <style jsx>{`
        .nav-link {
          color: #666;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .nav-link:hover {
          color: #111;
        }
        .mobile-link {
          display: block;
          padding: 0.75rem 1rem;
          background: #f8f8f8;
          border-radius: 8px;
          font-size: 0.9rem;
          color: #444;
          border: 1px solid #eee;
        }
        .mobile-link:hover {
          background: #f0f0f0;
        }
      `}</style>
    </div>
  );
};
