"use client";

import { useSave } from "@/components/SaveProvider";

interface CollectableCardProps {
    collectable: {
        id: string;
        title: string;
        description: string;
        imageUrl: string;
    };
}

const CollectableCard = ({ collectable }: CollectableCardProps) => {
    const { isDone, toggleDone } = useSave();

    const completed = isDone(collectable.id);

    return (
        <div className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-white mb-2">
                {collectable.title}
            </h2>

            <img
                src={collectable.imageUrl}
                alt={collectable.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <p className="text-sm text-gray-300 mb-4">
                {collectable.description}
            </p>

            <button
                onClick={() => toggleDone(collectable.id)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            >
                {completed ? "Mark Not Done" : "Mark Done"}
            </button>
        </div>
    );
};

export default CollectableCard;
