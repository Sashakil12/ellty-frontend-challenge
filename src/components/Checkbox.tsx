import * as RadixCheckbox from '@radix-ui/react-checkbox';

interface CheckboxProps {
  checked: boolean | 'indeterminate';
  onCheckedChange: (checked: boolean) => void;
  id?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const sizeConfig = {
  xs: {
    box: 'w-[24px] h-[24px] rounded-[4px]',
    icon: { width: 12, height: 12, strokeWidth: 2 },
  },
  sm: {
    box: 'w-[32px] h-[32px] rounded-[4px]',
    icon: { width: 16, height: 16, strokeWidth: 2 },
  },
  md: {
    box: 'w-[40px] h-[40px] rounded-[6px]',
    icon: { width: 20, height: 20, strokeWidth: 2 },
  },
  lg: {
    box: 'w-[48px] h-[48px] rounded-[8px]',
    icon: { width: 24, height: 24, strokeWidth: 3 },
  },
};

export function Checkbox({ checked, onCheckedChange, id, size = 'md' }: CheckboxProps) {
  const config = sizeConfig[size];
  const isIndeterminate = checked === 'indeterminate';
  const isChecked = checked === true;

  const getStyles = () => {
    if (isChecked) {
      return 'bg-[#3B82F6] border-2 border-[#3B82F6] shadow-[0_2px_8px_rgba(59,130,246,0.35)] hover:opacity-85';
    }
    if (isIndeterminate) {
      return 'bg-[#EEF2FF] border-2 border-[#D1D5DB] hover:opacity-85';
    }
    return 'bg-white border-2 border-[#D1D5DB] hover:border-[#9CA3AF]';
  };

  const isUnchecked = !isChecked && !isIndeterminate;

  return (
    <RadixCheckbox.Root
      id={id}
      checked={isIndeterminate ? 'indeterminate' : isChecked}
      onCheckedChange={onCheckedChange}
      className={`
        ${config.box} flex items-center justify-center shrink-0 group
        transition-all duration-150 ease-out cursor-pointer
        outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]
        ${getStyles()}
      `}
    >
      {/* Hover hint for unchecked state */}
      {isUnchecked && (
        <svg
          width={config.icon.width}
          height={config.icon.height}
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#D1D5DB] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
        >
          <path
            d="M6 12.5L10.5 17L18 7"
            stroke="currentColor"
            strokeWidth={config.icon.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <RadixCheckbox.Indicator className="flex items-center justify-center animate-in zoom-in-75 duration-150">
        <svg
          width={config.icon.width}
          height={config.icon.height}
          viewBox="0 0 24 24"
          fill="none"
          className={isIndeterminate ? 'text-[#9CA3AF]' : 'text-white'}
        >
          <path
            d="M6 12.5L10.5 17L18 7"
            stroke="currentColor"
            strokeWidth={config.icon.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </RadixCheckbox.Indicator>
    </RadixCheckbox.Root>
  );
}
