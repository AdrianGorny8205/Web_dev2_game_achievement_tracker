interface CollectableCardProps {
    collectable: {
        id: number;
        location: string;
        description: string;
        imageUrl: string;
    };
    children?: React.ReactNode;
}

const CollectableCard = ({ collectable, children }: CollectableCardProps) => {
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

            {children}
        </div>
    );
};

export default CollectableCard;
