import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { GiCrossMark } from "react-icons/gi";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

function SignPop({ setSignDel, setFormData, signDel, formData,  }) {
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({ mode: "onChange" });

  const portal = document.getElementById("portal");
  if (!portal) return null;

  const HandleFormData = (data) => {
    setFormData([...formData, data]);
    reset();
    setSignDel(false);
  };

  const handleClose = () => {
    reset();
    setSignDel(false);
  };

  // Animation variants
  const childVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, type: "spring", stiffness: 180, damping: 15 },
    }),
  };

  return createPortal(
    <AnimatePresence>
      {signDel && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(6px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.4 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4"
        >
          <motion.div
            key="modal"
            initial={{ scale: 0.7, y: -80, opacity: 0, rotateX: -20 }}
            animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
            exit={{ scale: 0.7, y: 80, opacity: 0, rotateX: 20 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 relative overflow-hidden"
          >
            {/* Glow Effect Border */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-r from-purple-400/20 to-pink-400/20 blur-2xl"
            />

            {/* Header */}
            <motion.div
              variants={childVariant}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex justify-between items-center mb-4 relative z-10"
            >
              <h2 className="text-xl font-bold text-gray-800">Sign Up</h2>
              <button
                onClick={handleClose}
                className="text-gray-600 hover:text-red-500 transition-transform hover:rotate-90"
              >
                <GiCrossMark size={22} />
              </button>
            </motion.div>

            {/* Step 1: Name */}
            {step === 1 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(2);
                }}
                className="flex flex-col gap-4"
              >
                <motion.div
                  variants={childVariant}
                  initial="hidden"
                  animate="visible"
                  custom={1}
                >
                  <input
                    {...register("name", {
                      required: { value: true, message: "Field required" },
                    })}
                    type="text"
                    placeholder="Your Name"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-300 focus:ring-purple-400"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </motion.div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 rounded-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                >
                  Next
                </motion.button>
              </form>
            )}

            {/* Step 2: Number */}
            {step === 2 && (
              <form
                onSubmit={handleSubmit(HandleFormData)}
                className="flex flex-col gap-4"
              >
                <motion.div
                  variants={childVariant}
                  initial="hidden"
                  animate="visible"
                  custom={2}
                >
                  <input
                    {...register("Number", {
                      required: { value: true, message: "Field required" },
                      maxLength: { value: 10, message: "Max 10 digits allowed" },
                      minLength: { value: 10, message: "Must be 10 digits" },
                      pattern: {
                        value: /^[0-9]+$/,
                        message: "Only numbers allowed",
                      },
                    })}
                    type="text"
                    placeholder="Mobile Number"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.Number
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-300 focus:ring-purple-400"
                    }`}
                  />
                  {errors.Number && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.Number.message}
                    </p>
                  )}
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-2 rounded-lg font-semibold transition-all duration-200 ${
                    isValid
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? "Sending..." : "REQUEST OTP"}
                </motion.button>
              </form>
            )}

            {/* Footer */}
            <motion.p
              variants={childVariant}
              initial="hidden"
              animate="visible"
              custom={3}
              className="text-center text-sm text-gray-600 mt-6 relative z-10"
            >
              Already have an account?{" "}
              <span
                onClick={onNext}
                className="text-purple-600 font-medium cursor-pointer hover:underline"
              >
                Sign In
              </span>
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    portal
  );
}

export default SignPop;