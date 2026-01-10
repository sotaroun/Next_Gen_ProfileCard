import React from "react";

type CardProps = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
};

export const Card: React.FC<CardProps> = ({ name, role, bio, avatar }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-64">
      <img
        src={avatar}
        alt={name}
        className="w-16 h-16 rounded-full mx-auto mb-4"
      />
      <h2 className="text-xl font-bold text-center">{name}</h2>
      <p className="text-center text-gray-500">{role}</p>
      <p className="mt-2 text-gray-700 text-sm">{bio}</p>
    </div>
  );
};