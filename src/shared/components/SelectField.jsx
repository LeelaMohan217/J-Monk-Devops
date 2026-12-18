import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

// A styled replacement for a native <select>, following the WAI-ARIA
// select-only combobox pattern: focus stays on the trigger, arrow keys move
// the highlighted option, Enter or Space picks it, Escape closes. onChange
// receives an event-shaped object so it drops into the same handler as the
// form's other inputs.
const SelectField = ({
  id,
  name,
  value,
  options,
  placeholder = "Select one",
  onChange,
  className = "",
  invalid,
  describedBy,
  required,
}) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const typeahead = useRef({ text: "", timer: null });

  const listId = `${id}-listbox`;
  const optionId = (index) => `${id}-option-${index}`;
  const selectedIndex = options.indexOf(value);

  useEffect(() => {
    if (!open) return undefined;
    const handlePointer = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handlePointer);
    return () => document.removeEventListener("mousedown", handlePointer);
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const option = listRef.current?.querySelector(`#${CSS.escape(optionId(activeIndex))}`);
    option?.scrollIntoView({ block: "nearest" });
  });

  useEffect(() => () => clearTimeout(typeahead.current.timer), []);

  const openList = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    setActiveIndex(index);
    setOpen(true);
  };

  const choose = (index) => {
    onChange({ target: { name, value: options[index] } });
    setOpen(false);
  };

  const matchTypeahead = (key) => {
    const state = typeahead.current;
    clearTimeout(state.timer);
    state.text += key.toLowerCase();
    state.timer = setTimeout(() => {
      state.text = "";
    }, 500);
    const start = open ? activeIndex + 1 : selectedIndex + 1;
    const ordered = [...options.slice(start), ...options.slice(0, start)];
    const hit = ordered.find((option) =>
      option.toLowerCase().startsWith(state.text),
    );
    return hit ? options.indexOf(hit) : -1;
  };

  const handleKeyDown = (event) => {
    const last = options.length - 1;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openList(
          event.key === "ArrowUp" && selectedIndex < 0 ? last : undefined,
        );
      } else if (event.key.length === 1 && /\S/.test(event.key)) {
        const index = matchTypeahead(event.key);
        if (index >= 0) onChange({ target: { name, value: options[index] } });
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (activeIndex >= 0) choose(activeIndex);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const index = matchTypeahead(event.key);
          if (index >= 0) setActiveIndex(index);
        }
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && activeIndex >= 0 ? optionId(activeIndex) : undefined
        }
        aria-required={required || undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className={`${className} flex cursor-pointer items-center justify-between gap-3 pr-4 text-left ${
          open ? "border-neutral-900" : ""
        }`}
      >
        <span className={value ? "text-neutral-900" : "text-neutral-400"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-[transform,color] duration-200 ${
            open ? "rotate-180 text-red-600" : "text-neutral-400"
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-64 origin-top overflow-auto rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg shadow-black/5"
          >
            {options.map((option, index) => {
              const selected = option === value;
              const active = index === activeIndex;
              return (
                <li
                  key={option}
                  id={optionId(index)}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(index)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-150 ${
                    active ? "bg-red-50 text-red-700" : "text-neutral-700"
                  } ${selected ? "font-medium" : ""}`}
                >
                  {option}
                  {selected && (
                    <Check className="h-4 w-4 text-red-600" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SelectField;
