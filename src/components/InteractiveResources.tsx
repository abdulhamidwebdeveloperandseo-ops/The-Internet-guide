import { useState } from 'react';
import { CheckSquare, FileText, ArrowUpRight } from 'lucide-react';
import { CHECKOUT_URL, IMAGES, PRACTICAL_RESOURCES } from '../data/handbookData';
import { ResilientImage } from './ResilientImage';

export function InteractiveResources() {
  const [selectedId, setSelectedId] = useState<string>(PRACTICAL_RESOURCES[0].id);
  const activeResource =
    PRACTICAL_RESOURCES.find((item) => item.id === selectedId) ?? PRACTICAL_RESOURCES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left column: 8 Interactive Worksheet & Checklist Selectors */}
      <div className="lg:col-span-6">
        <div className="divide-y divide-[#071B38]/10 border-t border-b border-[#071B38]/10">
          {PRACTICAL_RESOURCES.map((resource, index) => {
            const isActive = resource.id === activeResource.id;
            return (
              <button
                key={resource.id}
                type="button"
                onClick={() => setSelectedId(resource.id)}
                aria-pressed={isActive}
                className={`w-full text-left py-4 px-4 transition-colors duration-150 flex items-start justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] ${
                  isActive
                    ? 'bg-[#071B38] text-white'
                    : 'bg-transparent text-[#071B38] hover:bg-[#071B38]/[0.03]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums pt-1 shrink-0 ${
                      isActive ? 'text-[#FFD43B]' : 'text-[#0878D1]'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <div>
                    <p
                      className={`text-base font-semibold leading-snug ${
                        isActive ? 'text-white' : 'text-[#071B38]'
                      }`}
                    >
                      {resource.title}
                    </p>
                    <p
                      className={`text-sm mt-1 leading-relaxed ${
                        isActive ? 'text-white/80' : 'text-[#071B38]/70'
                      }`}
                    >
                      {resource.purpose}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-medium whitespace-nowrap shrink-0 pt-1 ${
                    isActive ? 'text-[#00A99D]' : 'text-[#071B38]/50'
                  }`}
                >
                  {isActive ? 'Previewing' : 'Preview'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right column: Studio Flatlay + Interactive Printable Sheet Mockup */}
      <div className="lg:col-span-6 space-y-8">
        {/* Printable Worksheet Mockup */}
        <div className="bg-white rounded-2xl border border-[#071B38]/12 shadow-sm overflow-hidden">
          <div className="bg-[#071B38] px-6 py-5 text-white flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#00A99D] font-medium">
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{activeResource.format}</span>
                <span aria-hidden="true">·</span>
                <span className="text-white/75">Included in Bundle</span>
              </div>
              <h3 className="text-xl font-semibold text-white mt-1.5 leading-snug">
                {activeResource.title}
              </h3>
            </div>
            <span className="font-mono text-xs text-[#FFD43B] tabular-nums shrink-0">
              PDF · A4 / US Letter
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-[#0878D1] mb-4">
              {activeResource.previewHeading}
            </p>
            <ul className="space-y-3.5">
              {activeResource.previewItems.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#071B38]/85 leading-relaxed"
                >
                  <CheckSquare
                    className="w-4 h-4 text-[#00A99D] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-[#071B38]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#071B38]/65">{activeResource.previewFooterNote}</p>
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0878D1] hover:text-[#071B38] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] rounded"
              >
                <span>Access all 8 templates</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Promotional Practical Tools Visual */}
        <div className="rounded-2xl overflow-hidden border border-[#071B38]/10 bg-white shadow-sm">
          <div className="aspect-square w-full overflow-hidden">
            <ResilientImage
              src={IMAGES.printableResources}
              alt="Practical Tools Included: Safety Checklists, Printable Worksheets, 30-Day Family Safety Programme, Device and Privacy Settings Guide, Conversation Starters, and Emergency Response Steps"
              className="w-full h-full object-cover"
              fallbackTitle="Practical Tools Included"
            />
          </div>
          <div className="px-6 py-4 bg-white border-t border-[#071B38]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#071B38]/70">
            <span>Ready to print at home or view on any device</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="font-medium text-[#071B38]">8 Practical Family Tools Included</span>
          </div>
        </div>
      </div>
    </div>
  );
}
