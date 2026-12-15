import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/handbookData';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <div className="divide-y divide-[#071B38]/12 border-t border-b border-[#071B38]/12">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5 sm:py-6">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="w-full flex items-center justify-between gap-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:ring-offset-4 rounded-lg cursor-pointer"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-medium text-[#0878D1] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-lg sm:text-xl font-semibold text-[#071B38] group-hover:text-[#0878D1] transition-colors duration-150">
                  {item.question}
                </span>
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#071B38]/60 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#0878D1]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-panel-${item.id}`}
              hidden={!isOpen}
              className="pt-3 pl-9 pr-4 text-base leading-relaxed text-[#071B38]/80 max-w-2xl"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
