import ObjectiveControls from "@/components/input/ObjectiveControls";
import  { locations } from "@/data/locations";
interface CollectableCardProps {
    collectable: {
        id: string;
        title?: string;
        location: string;
        description: string;
        imageUrl: string;
    };
}

const CollectableCard = ({ collectable }: CollectableCardProps) => {
    // Use the item's own name if it has one (e.g. charms), otherwise its area.
    const areaName = locations[collectable.location as keyof typeof locations] ?? collectable.location;
    const heading = collectable.title || areaName;

    return (
        <div className="flex items-start justify-between gap-4 p-4 bg-gray-800 rounded-lg shadow-md">
            <div className="flex flex-col flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-white mb-1">
                    {heading}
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
                alt={heading}
                className="h-40 w-24 shrink-0 rounded-lg object-cover"
            />
        </div>
    );
};


export default CollectableCard;
