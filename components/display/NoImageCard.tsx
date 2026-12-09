import ObjectiveControls from "@/components/input/ObjectiveControls";

interface CollectableCardProps {
    collectable: {
        id: string;
        title: string;
        description: string;
    };
}

const NoImageCard = ({ collectable }: CollectableCardProps) => {
    return (
        <div className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-white mb-2">
                {collectable.title}
            </h2>

            <p className="text-sm text-gray-300 mb-4">
                {collectable.description}
            </p>

            {/* Mark done, give up and notes */}
            <ObjectiveControls id={collectable.id} />
        </div>
    );
};

export default NoImageCard;
