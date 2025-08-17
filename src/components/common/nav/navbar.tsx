"use client";

import { SignupModal } from "@/components/modal/signup-modal";
import { BaseButton } from "../base-button";
import { BasePageContainer } from "../base-page-container";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hook";
import { RootState } from "@/store";
import { BaseSpinner } from "../base-spinner";
import { logoutUser } from "@/store/actions/logout";
import { Menu, X } from "lucide-react";
import { FaUserCircle } from "react-icons/fa";

export const Navbar = () => {
  const dispatch = useAppDispatch();
  const [isOpen, setOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleModal = () => setOpen((pre) => !pre);
  const toggleMenu = () => setMenuOpen((pre) => !pre);

  const { user, loading } = useAppSelector((state: RootState) => state.user);

  // 🔑 Shared profile block (used for desktop + mobile)
  const ProfileBlock = () => (
    <>
      {user ? (
        <>
          {/* Profile Section */}
          <div className="flex items-center gap-3  ">
            <FaUserCircle size={"2rem"} className="text-gray-400" />
            <div>
              <p className="text-[.9rem] text-gray-900">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-[.7rem] text-gray-500">{user?.email}</p>
            </div>
          </div>

          {/* Logout Button */}
          <BaseButton
            onClick={() => {
              dispatch(logoutUser());
              setMenuOpen(false);
            }}
            className="w-full text-center text-sm text-white bg-black px-4 py-2 rounded-full transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
          >
            Logout
          </BaseButton>
        </>
      ) : (
        <BaseButton
          onClick={() => {
            toggleModal();
            setMenuOpen(false);
          }}
          className="w-full text-center text-white bg-black px-4 py-2 rounded-full transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
        >
          {loading ? <BaseSpinner /> : "Login"}
        </BaseButton>
      )}
    </>
  );

  return (
    <BasePageContainer className="bg-white py-[1rem] shadow-md transition-all duration-300">
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-semibold text-gray-800 transition-colors duration-300 hover:text-gray-600">
          INTERVIEW AI
        </h1>

        {/* ✅ Desktop Profile */}
        <div className="hidden md:flex items-center gap-4  rounded-lg ">
          <ProfileBlock />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-700 transition-transform duration-300 hover:rotate-90"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div
          className={`flex flex-col gap-3 md:hidden transform transition-all duration-300 origin-top z-30 bg-white rounded-lg p-4${
            isMenuOpen
              ? "opacity-100 scale-100 translate-y-2"
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          }`}
        >
          <ProfileBlock />
        </div>
      )}

      {/* Modal */}
      <SignupModal title="Signup" isOpen={isOpen} onClose={toggleModal} />
    </BasePageContainer>
  );
};
