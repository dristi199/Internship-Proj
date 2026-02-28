import React from 'react';

/**
 * Reusable Card component with optional title, action, and variants
 */
const Card = ({
    children,
    title,
    subtitle,
    action,
    className = '',
    padding = true,
    hover = false,
}) => {
    return (
        <div
            className={`
        bg-white dark:bg-gray-800
        rounded-2xl shadow-md border border-gray-100 dark:border-gray-700
        transition-all duration-200
        ${hover ? 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer' : ''}
        ${className}
      `}
        >
            {(title || action) && (
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                    <div>
                        {title && (
                            <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">
                                {title}
                            </h3>
                        )}
                        {subtitle && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>
                        )}
                    </div>
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className={padding ? 'p-6' : ''}>{children}</div>
        </div>
    );
};

export default Card;
