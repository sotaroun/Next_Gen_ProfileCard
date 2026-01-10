"use client";

import { useState } from "react";
import { dummyCards } from "../data/dummyData";
import { Card } from "../components/Card";
import { ExchangeModal } from "../components/ExchangeModal";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState("");

  const handleExchange = (cardName: string) => {
    setSelectedCard(cardName);
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-6 p-6">
      <div className="grid gap-6">
        {dummyCards.map((card) => (
          <div key={card.id}>
            <Card {...card} />
            <button
              onClick={() => handleExchange(card.name)}
              className="mt-2 w-full bg-blue-500 hover:bg-blue-600 text-white py-1 rounded"
            >
              カード交換
            </button>
          </div>
        ))}
      </div>

      <ExchangeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        cardName={selectedCard}
      />
    </main>
  );
}