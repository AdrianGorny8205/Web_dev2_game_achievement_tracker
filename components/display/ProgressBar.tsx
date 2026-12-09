interface ProgressBarProps {
    title: string;
    completed: number;
    total: number;
}

const ProgressBar = ({ title, completed, total }: ProgressBarProps) => {
    const percentage = total === 0 ? 0 : (completed / total) * 100;
    return (
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
            <div className="flex justify-between text-white mb-2">
                <p>{title}</p>
                <p>{completed} / {total}</p>
            </div>
            <div className="w-full bg-gray-600 rounded-full h-4">
                <div
                    className="bg-green-500 h-4 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                />
            </div>
            <p className="text-gray-300 text-sm mt-2">
                {Math.round(percentage)}% Completed
            </p>
        </div>
    );
};

export default ProgressBar;
