import { useSave } from "../SaveProvider";

interface CollectableCardProps {
    collectable: {
        id: number;
        location: string;
        description: string;
        imageUrl: string;
    };
}

const CollectableCard = ({ collectable }: CollectableCardProps) => {

    const { isDone, toggleDone } = useSave();
    return (
        <div className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-white mb-2">
                {collectable.location}
            </h2>

            <img
                src={collectable.imageUrl}
                alt={collectable.location}
                className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <p className="text-sm text-gray-300 mb-4">
                {collectable.description}
            </p>
            <button
                onClick={() => toggleDone(`grub-${collectable.id}`)}
                className={`px-4 py-2 rounded ${isDone(`grub-${collectable.id}`) ? "bg-green-500 text-white" : "bg-gray-600 text-gray-300"
                    }`}
            >
                {isDone(`grub-${collectable.id}`) ? "Collected" : "Not Collected"}
            </button>
        </div>
    );
};

export default CollectableCard;
