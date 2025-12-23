import { useState, useCallback } from 'react';
import { Checkbox } from './Checkbox';
import { Button } from './Button';

interface PageSelectorProps {
  onDone?: (selectedPages: string[]) => void;
}

export function PageSelector({ onDone }: PageSelectorProps) {
  const [selectedPages, setSelectedPages] = useState({
    all: false,
    page1: false,
    page2: false,
    page3: false,
    page4: false,
  });

  const handleCheckboxChange = useCallback((page: string) => {
    if (page === 'all') {
      const newValue = !selectedPages.all;
      setSelectedPages({
        all: newValue,
        page1: newValue,
        page2: newValue,
        page3: newValue,
        page4: newValue,
      });
    } else {
      setSelectedPages((prev) => {
        const newSelectedPages = {
          ...prev,
          [page]: !prev[page as keyof typeof prev],
        };

        // Update "All pages" checkbox based on individual pages
        const allPagesSelected =
          newSelectedPages.page1 &&
          newSelectedPages.page2 &&
          newSelectedPages.page3 &&
          newSelectedPages.page4;
        newSelectedPages.all = allPagesSelected;

        return newSelectedPages;
      });
    }
  }, [selectedPages.all]);

  const handleDone = useCallback(() => {
    const selected = Object.keys(selectedPages)
      .filter((key) => selectedPages[key as keyof typeof selectedPages] && key !== 'all')
      .map((key) => key.replace('page', 'Page '));
    onDone?.(selected);
  }, [onDone, selectedPages]);

  return (
    <div className="w-full max-w-[448px] bg-white rounded-[8px] shadow-[0_4px_24px_rgba(0,0,0,0.1)] p-6">
      {/* All pages option */}
      <div className="flex items-center justify-between py-3 border-b border-gray-200">
        <label
          htmlFor="all-pages"
          className="text-gray-700 text-[14px] font-normal cursor-pointer flex-1"
        >
          All pages
        </label>
        <Checkbox
          id="all-pages"
          checked={selectedPages.all}
          onCheckedChange={() => handleCheckboxChange('all')}
          size="xs"
        />
      </div>

      {/* Individual pages */}
      <div className="flex flex-col gap-2 pt-4">
        {[1, 2, 3, 4].map((num) => (
          <div
            key={num}
            className="flex items-center justify-between py-2"
          >
            <label
              htmlFor={`page${num}`}
              className="text-gray-700 text-[14px] font-normal cursor-pointer flex-1"
            >
              Page {num}
            </label>
            <Checkbox
              id={`page${num}`}
              checked={selectedPages[`page${num}` as keyof typeof selectedPages]}
              onCheckedChange={() => handleCheckboxChange(`page${num}`)}
              size="xs"
            />
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-b border-gray-200 mt-4 mb-6" />

      {/* Done button */}
      <div>
        <Button fullWidth onClick={handleDone}>
          Done
        </Button>
      </div>
    </div>
  );
}
