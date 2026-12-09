import ObjectiveControls from "@/components/input/ObjectiveControls";
import  { locations } from "@/data/locations";
interface CollectableCardProps {
    collectable: {
        id: string;
        location: keyof typeof locations;
        description: string;
        imageUrl: string;
    };
}

const CollectableCard = ({ collectable }: CollectableCardProps) => {
    return (
        <div className="flex items-start justify-between gap-4 p-4 bg-gray-800 rounded-lg shadow-md">
            <div className="flex flex-col flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-white mb-1">
                    {locations[collectable.location]}
                </h2>

                <p className="text-sm text-gray-300 mb-4">
                    {collectable.description}
                </p>

                <div className="mt-auto">
                    <ObjectiveControls id={collectable.id} />
                </div>
            </div>
            <img
                src={collectable.imageUrl}
                alt={locations[collectable.location]}
                className="h-40 w-24 shrink-0 rounded-lg object-cover"
            />
        </div>
    );
};


export default CollectableCard;
