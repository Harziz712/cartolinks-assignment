
import { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  tag?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

export const FeatureCard = ({
  title,
  description,
  tag,
  icon,
  onClick,
}: FeatureCardProps) => {
  return (
    <div
      className="
        flex items-center justify-between p-4 rounded-xl border hover:shadow-sm transition
        bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700
      "
    >
      {/* Left side */}
      <div className="flex items-center space-x-3">
        {icon && (
          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
            {icon}
          </div>
        )}
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              {title}
            </h3>
            {tag && (
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded-md bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
                {tag}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>
      </div>

      {/* Right button */}
      <button
        onClick={onClick}
        className="ml-4 px-4 py-1.5 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200"
      >
        Open
      </button>
    </div>
  );
};
