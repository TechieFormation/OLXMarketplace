import React, { useState } from 'react';
import { Activity, X, Trash2, ChevronUp, ChevronDown, CheckCircle2 } from 'lucide-react';
import { AnalyticsEvent } from '../types';

interface AnalyticsDrawerProps {
  events: AnalyticsEvent[];
  onClearEvents: () => void;
}

export const AnalyticsDrawer: React.FC<AnalyticsDrawerProps> = ({
  events,
  onClearEvents,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#002f34] text-white px-3.5 py-2 rounded-full shadow-xl hover:bg-[#003d44] border border-teal-500/40 text-xs font-bold transition-all cursor-pointer"
        title="View Analytics Event Stream"
      >
        <Activity className="w-4 h-4 text-[#23e5db] animate-pulse" />
        <span>Analytics Events ({events.length})</span>
        {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
      </button>

      {/* Expanded Log Drawer */}
      {isOpen && (
        <div className="absolute bottom-12 right-0 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="px-4 py-2.5 bg-gray-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#23e5db]" />
              <span className="text-xs font-bold tracking-wide">PDP Event Stream</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onClearEvents}
                className="p-1 text-gray-400 hover:text-red-400 rounded transition-colors"
                title="Clear Events"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-white rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-3 max-h-72 overflow-y-auto space-y-2 bg-gray-50 text-xs font-mono">
            {events.length === 0 ? (
              <p className="text-gray-400 text-center py-6">No events captured yet.</p>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className="p-2.5 rounded bg-white border border-gray-200 shadow-2xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-teal-800">{ev.name}</span>
                    <span className="text-[10px] text-gray-400">{ev.timestamp}</span>
                  </div>
                  <pre className="text-[10px] text-gray-600 overflow-x-auto bg-gray-50 p-1.5 rounded border border-gray-100">
                    {JSON.stringify(ev.payload, null, 2)}
                  </pre>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
