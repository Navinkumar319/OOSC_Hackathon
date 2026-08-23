import React, { useState } from 'react';
import { Send, Mic } from 'lucide-react';

interface AIInputProps {
  value?: string;
  onChange?: (val: string) => void;
  onSend: (message: string) => void;
  placeholder?: string;
  onVoiceTrigger?: () => void;
  disabled?: boolean;
}

const AIInput: React.FC<AIInputProps> = ({ value: controlledValue, onChange: controlledOnChange, onSend, placeholder = 'Ask anything...', onVoiceTrigger, disabled }) => {
  const [localValue, setLocalValue] = useState('');

  const value = controlledValue !== undefined ? controlledValue : localValue;
  const setValue = (val: string) => {
    if (controlledOnChange) {
      controlledOnChange(val);
    } else {
      setLocalValue(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSend(value);
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center w-full">
      <div className="relative flex items-center w-full rounded-2xl border border-stone-200/80 bg-white/90 shadow-sm shadow-stone-100 hover:border-emerald-300 transition-all duration-200 pl-4 pr-12 py-1.5 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          className="w-full bg-transparent text-stone-900 placeholder-stone-400 text-sm outline-none border-none py-2 pr-4 disabled:opacity-50"
        />

        {/* Action button inside the input */}
        <div className="absolute right-2 flex items-center gap-1.5">
          {onVoiceTrigger && (
            <button
              type="button"
              onClick={onVoiceTrigger}
              className="p-2 rounded-xl text-stone-400 hover:text-emerald-600 hover:bg-stone-50 transition-all duration-150"
              title="Voice Search"
            >
              <Mic className="w-4 h-4" />
            </button>
          )}

          <button
            type="submit"
            disabled={!value.trim() || disabled}
            className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-stone-100 disabled:text-stone-400 transition-all duration-150 shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default AIInput;
