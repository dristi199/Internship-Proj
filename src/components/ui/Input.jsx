import React from 'react';

/**
 * Reusable Input component with label, error, and icon support
 */
const Input = ({
    label,
    id,
    type = 'text',
    placeholder = '',
    value,
    onChange,
    error = '',
    required = false,
    disabled = false,
    icon: Icon,
    rightIcon: RightIcon,
    className = '',
    min,
    max,
    rows,
}) => {
    const baseInputStyles = `
    w-full rounded-xl border px-4 py-2.5 text-sm transition-all duration-200 outline-none
    bg-white dark:bg-gray-800
    text-gray-900 dark:text-gray-100
    placeholder-gray-400 dark:placeholder-gray-500
    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    disabled:bg-gray-50 dark:disabled:bg-gray-900 disabled:cursor-not-allowed
    ${error
            ? 'border-red-400 focus:ring-red-400 focus:border-red-400'
            : 'border-gray-300 dark:border-gray-600'
        }
    ${Icon ? 'pl-10' : ''}
    ${RightIcon ? 'pr-10' : ''}
    ${className}
  `;

    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <Icon className="w-4 h-4" />
                    </div>
                )}
                {type === 'textarea' ? (
                    <textarea
                        id={id}
                        placeholder={placeholder}
                        value={value}
                        onChange={onChange}
                        disabled={disabled}
                        required={required}
                        rows={rows || 3}
                        className={baseInputStyles}
                    />
                ) : (
                    <input
                        id={id}
                        type={type}
                        placeholder={placeholder}
                        value={value}
                        onChange={onChange}
                        disabled={disabled}
                        required={required}
                        min={min}
                        max={max}
                        className={baseInputStyles}
                    />
                )}
                {RightIcon && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <RightIcon className="w-4 h-4" />
                    </div>
                )}
            </div>
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
};

export default Input;
