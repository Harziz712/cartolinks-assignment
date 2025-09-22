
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
        flex items-center justify-between p-4 rounded-xl  hover:shadow-sm transition
        bg-white dark:bg-gray-900 
      "
    >
      {/* Left side */}
      <div className="flex items-center space-x-3">
        {icon && (
          <div>
            {icon}
          </div>
        )}
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              {title}
            </h3>
            {tag && (
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded-xl bg-blue-700 text-white dark:bg-blue-900 dark:text-blue-200">
                {tag}
              </span>
            )}
          </div>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>
      </div>

      {/* Right button */}
      <button
        onClick={onClick}
        className="ml-4 px-4 py-1.5 rounded-full text-xs md:text-sm font-medium  bg-gray-200 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200"
      >
        Open
      </button>
    </div>
  );
};
