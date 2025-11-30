// "use client";

// import React, { useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import clsx from "clsx";

// interface BaseModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   position?: "top" | "center" | "bottom" | "left" | "right";
//   animation?: "fade" | "slide" | "scale";
//   children: React.ReactNode;
//   className?: string;
//   overlayClassName?: string;
//   width?: string;
// }

// const getAnimation = (animation: BaseModalProps["animation"]) => {
//   switch (animation) {
//     case "fade":
//       return {
//         initial: { opacity: 0 },
//         animate: { opacity: 1 },
//         exit: { opacity: 0 },
//       };
//     case "slide":
//       return {
//         initial: { y: 100, opacity: 0 },
//         animate: { y: 0, opacity: 1 },
//         exit: { y: 100, opacity: 0 },
//       };
//     case "scale":
//       return {
//         initial: { scale: 0.9, opacity: 0 },
//         animate: { scale: 1, opacity: 1 },
//         exit: { scale: 0.9, opacity: 0 },
//       };
//     default:
//       return {
//         initial: { opacity: 0 },
//         animate: { opacity: 1 },
//         exit: { opacity: 0 },
//       };
//   }
// };

// const getPositionClass = (position: BaseModalProps["position"]) => {
//   switch (position) {
//     case "top":
//       return "top-4 left-1/2 -translate-x-1/2";
//     case "bottom":
//       return "bottom-4 left-1/2 -translate-x-1/2";
//     case "left":
//       return "left-4 top-1/2 -translate-y-1/2";
//     case "right":
//       return "right-4 top-1/2 -translate-y-1/2";
//     case "center":
//     default:
//       return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";
//   }
// };

// export const BaseModal: React.FC<BaseModalProps> = ({
//   isOpen,
//   onClose,
//   children,
//   position = "center",
//   animation = "fade",
//   className = "",
//   overlayClassName = "",
// }) => {
//   useEffect(() => {
//     if (isOpen) document.body.style.overflow = "hidden";
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [isOpen]);

//   const animationProps = getAnimation(animation);
//   const positionClass = getPositionClass(position);

//   const defaultModalClass = `
//     bg-white
//     rounded-lg shadow-lg
//     px-4 sm:px-6 md:px-4 py-4
//     max-h-[90vh] overflow-y-auto
//   `;

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <>
//           <motion.div
//             className={clsx("fixed inset-0 bg-black/40 z-40", overlayClassName)}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//           />

//           <motion.div
//             {...animationProps}
//             transition={{ duration: 0.2 }}
//             className={clsx(
//               "fixed z-50",
//               positionClass,
//               defaultModalClass,
//               className
//             )}
//             onClick={(e) => e.stopPropagation()}
//           >
//             {children}
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   );
// };

"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  position?: "top" | "center" | "bottom" | "left" | "right";
  animation?: "fade" | "slide" | "scale";
  children: React.ReactNode;
  className?: string;
  overlayClassName?: string;
}

const getAnimation = (animation: BaseModalProps["animation"]) => {
  switch (animation) {
    case "fade":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };

    case "slide":
      return {
        initial: { y: 80, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: 80, opacity: 0 },
      };

    case "scale":
      return {
        initial: { scale: 0.9, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.9, opacity: 0 },
      };

    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };
  }
};

const getPositionClass = (position: BaseModalProps["position"]) => {
  switch (position) {
    case "top":
      return "top-6 left-1/2 -translate-x-1/2";
    case "bottom":
      return "bottom-6 left-1/2 -translate-x-1/2";
    case "left":
      return "left-6 top-1/2 -translate-y-1/2";
    case "right":
      return "right-6 top-1/2 -translate-y-1/2";
    default:
      return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";
  }
};

export const BaseModal: React.FC<BaseModalProps> = ({
  isOpen,
  onClose,
  children,
  position = "center",
  animation = "fade",
  className = "",
  overlayClassName = "",
}) => {
  /**
   * Prevent page scroll when modal is open
   */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      // MUST return void, NOT string → this is correct!
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const animationProps = getAnimation(animation);
  const positionClass = getPositionClass(position);

  const defaultModalClass = `
    bg-white 
    rounded-xl shadow-xl
    w-[90%] max-w-lg
    p-4 sm:p-6
    max-h-[90vh] overflow-y-auto
  `;

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          <motion.div
            className={clsx("fixed inset-0 bg-black/40 z-40", overlayClassName)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            {...animationProps}
            transition={{ duration: 0.2 }}
            className={clsx(
              "fixed z-50",
              positionClass,
              defaultModalClass,
              className
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
};
