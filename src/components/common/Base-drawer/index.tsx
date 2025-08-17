"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { X } from "lucide-react";
import { RiQuestionAnswerLine } from "react-icons/ri";

interface BaseDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  loading?: boolean;
}

const BaseDrawer = ({
  isOpen,
  onClose,
  title,
  children,
  loading,
}: BaseDrawerProps) => {
  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="transition-opacity ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="fixed inset-y-0 right-0 rounded-lg flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-300"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-200"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
                
              >
                <Dialog.Panel className="w-screen max-w-2xl rounded-lg bg-gray-50  flex flex-col">
                  <div className="flex items-center justify-between px-[1rem] py-[1rem]">
                    <Dialog.Title className="text-sm font-semibold text-gray-900">
                      <div className="flex gap-[.5rem] px-[1rem] py-[.5rem]  items-center text-gray-600">
                        <RiQuestionAnswerLine className="w-[2rem]" />
                        <h4> {loading ? "Loading..." : title ?? "Drawer"}</h4>
                      </div>
                      <div>

                      </div>
                    </Dialog.Title>
                    <button
                      onClick={onClose}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="h-[1rem] w-[1rem]" />
                    </button>
                  </div>
                        <hr className="border-1 w=[100%] border-gray-200"/>
                  <div className="p-[2rem] overflow-y-auto">{children}</div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default BaseDrawer;
