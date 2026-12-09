import ObjectiveControls from "@/components/input/ObjectiveControls";

interface CollectableCardProps {
    collectable: {
        id: string;
        title: string;
        description: string;
        imageUrl: string;
    };
}

const CollectableCard = ({ collectable }: CollectableCardProps) => {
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

            {/* Mark done, give up and notes */}
            <ObjectiveControls id={collectable.id} />
        </div>
    );
};

export default CollectableCard;
