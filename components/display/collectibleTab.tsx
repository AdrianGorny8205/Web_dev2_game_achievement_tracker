interface collectibleTabProps {
  id: string;
  name: string;
  imageLink: string;
  selected: boolean;
  onSelect: (id: string) => void;
}

// Just the button. The completionist page keeps track of which tab is picked
// and renders the cards itself, so React can draw them properly.
const CollectibleTab = (collectible: collectibleTabProps) => {
  return (
    <button
      className={`flex p-2 rounded-t-xl h-25 items-center ${
        collectible.selected ? "bg-gray-700" : "bg-gray-900"
      }`}
      id={collectible.id}
      onClick={() => collectible.onSelect(collectible.id)}
    >
      <img
        src={collectible.imageLink}
        alt={collectible.name}
        className="max-h-8 max-w-8"
      />
      <p className="text-xs">{collectible.name}</p>
    </button>
  );
};

export default CollectibleTab;
