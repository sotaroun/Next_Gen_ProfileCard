"use client";

import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect } from "react";
import { Howl } from "howler";

type ExchangeModalProps = {
  isOpen: boolean;
  onClose: () => void;
  cardName: string;
};

export const ExchangeModal: React.FC<ExchangeModalProps> = ({
  isOpen,
  onClose,
  cardName,
}) => {
  useEffect(() => {
    if (isOpen) {
      const sound = new Howl({
        src: ["/sounds/invasion.mp3"],
        volume: 0.7,
      });
      sound.play();
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-xl p-6 w-80 text-center shadow-lg relative overflow-hidden"
            initial={{ scale: 0.5, rotate: -15, x: "-100vw" }}
            animate={{ scale: 1, rotate: 0, x: 0 }}
            exit={{ scale: 0.5, rotate: 15, x: "100vw" }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            {/* 乱入風テキスト */}
            <motion.div
              className="absolute top-[-40px] left-1/2 transform -translate-x-1/2 text-2xl font-extrabold text-red-600"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              乱入者現る！
            </motion.div>

            <h2 className="text-2xl font-bold mb-2 mt-8">交換完了！</h2>
            <p className="text-gray-700 mb-4">{cardName} のカードをゲットしました</p>
            <button
              onClick={onClose}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded"
            >
              閉じる
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};