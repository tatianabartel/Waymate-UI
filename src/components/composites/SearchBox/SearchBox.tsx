import { useState, useRef, useEffect } from "react";
import type { Locale } from "date-fns";
import { DatePicker } from "../../primitives/DatePicker";
import { SearchIcon } from "../../icons/SearchIcon";
import { MapPinIcon } from "../../icons/MapPinIcon";
import { Button } from "../../primitives/Button";
import "./SearchBox.css";

export type SearchBoxLabels = {
    from?: string;
    to?: string;
    search?: string;
    datePlaceholder?: string;
};

export type SearchBoxCityOption = {
    id: string;
    name: string;
};

export type SearchBoxProps = {
    onSearchCities: (query: string) => Promise<SearchBoxCityOption[]>;
    onSearch: (
        from: SearchBoxCityOption | null,
        to: SearchBoxCityOption | null,
        date: Date | undefined
    ) => void;
    labels?: SearchBoxLabels;
    locale?: Locale;
};

type LocationInputProps = {
    placeholder: string;
    selected: SearchBoxCityOption | null;
    onSelect: (city: SearchBoxCityOption | null) => void;
    onSearchCities: (query: string) => Promise<SearchBoxCityOption[]>;
    icon: "dot" | "pin";
};

const DEBOUNCE_MS = 500;
const MIN_QUERY_LENGTH = 2;

function LocationInput({
    placeholder,
    selected,
    onSelect,
    onSearchCities,
    icon,
}: LocationInputProps) {
    const [inputValue, setInputValue] = useState(selected?.name ?? "");
    const [suggestions, setSuggestions] = useState<SearchBoxCityOption[]>([]);
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const ref = useRef<HTMLDivElement>(null);
    const requestIdRef = useRef(0);
    const onSearchCitiesRef = useRef(onSearchCities);
    onSearchCitiesRef.current = onSearchCities;

    // Sync input when external selection changes (e.g. cleared by parent)
    useEffect(() => {
        setInputValue(selected?.name ?? "");
    }, [selected?.id]);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
                // If user typed but didn't pick — revert to last valid selection
                setInputValue(selected?.name ?? "");
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [selected?.name]);

    useEffect(() => {
        if (inputValue.length < MIN_QUERY_LENGTH) {
            setSuggestions([]);
            setOpen(false);
            setIsLoading(false);
            return;
        }

        // Don't re-search if the input already matches the selected city
        if (selected && inputValue === selected.name) {
            return;
        }

        setIsLoading(true);
        const id = ++requestIdRef.current;

        const timer = setTimeout(async () => {
            try {
                const results = await onSearchCitiesRef.current(inputValue);
                if (id !== requestIdRef.current) return;
                setSuggestions(results);
                setOpen(results.length > 0);
                setActiveIndex(-1);
            } catch {
                if (id !== requestIdRef.current) return;
                setSuggestions([]);
                setOpen(false);
            } finally {
                if (id === requestIdRef.current) setIsLoading(false);
            }
        }, DEBOUNCE_MS);

        return () => clearTimeout(timer);
    }, [inputValue, selected?.name]);

    function handleSelect(city: SearchBoxCityOption) {
        onSelect(city);
        setInputValue(city.name);
        setSuggestions([]);
        setOpen(false);
        setActiveIndex(-1);
    }

    function handleInputChange(value: string) {
        setInputValue(value);
        if (!value) {
            onSelect(null);
        }
    }

    function handleKeyDown(e: React.KeyboardEvent) {
        if (!open) return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(i - 1, 0));
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (activeIndex >= 0 && suggestions[activeIndex]) {
                handleSelect(suggestions[activeIndex]);
            }
        } else if (e.key === "Escape") {
            setOpen(false);
            setInputValue(selected?.name ?? "");
        }
    }

    return (
        <div
            className="search-box__location"
            ref={ref}
        >
            <div className="search-box__input-row">
                {icon === "dot" ? (
                    <span className="search-box__dot" />
                ) : (
                    <MapPinIcon />
                )}
                <input
                    className="search-box__input"
                    placeholder={placeholder}
                    value={inputValue}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    aria-autocomplete="list"
                    aria-expanded={open}
                />
                {isLoading && <span className="search-box__spinner" />}
            </div>
            {open && suggestions.length > 0 && (
                <ul
                    className="search-box__suggestions"
                    role="listbox"
                >
                    {suggestions.map((city, idx) => (
                        <li
                            key={city.id}
                            className={`search-box__suggestion-item${activeIndex === idx ? " search-box__suggestion-item--active" : ""}`}
                            role="option"
                            aria-selected={activeIndex === idx}
                            onMouseDown={() => handleSelect(city)}
                            onMouseEnter={() => setActiveIndex(idx)}
                        >
                            <MapPinIcon />
                            {city.name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export function SearchBox({
    onSearchCities,
    onSearch,
    labels,
    locale,
}: SearchBoxProps) {
    const [fromCity, setFromCity] = useState<SearchBoxCityOption | null>(null);
    const [toCity, setToCity] = useState<SearchBoxCityOption | null>(null);
    const [date, setDate] = useState<Date | undefined>();

    return (
        <div className="search-box">
            <LocationInput
                placeholder={labels?.from ?? "Pickup location"}
                selected={fromCity}
                onSelect={setFromCity}
                onSearchCities={onSearchCities}
                icon="dot"
            />
            <div className="search-box__divider" />
            <LocationInput
                placeholder={labels?.to ?? "Dropoff location"}
                selected={toCity}
                onSelect={setToCity}
                onSearchCities={onSearchCities}
                icon="pin"
            />
            <div className="search-box__divider" />
            <div className="search-box__date">
                <DatePicker
                    placeholder={labels?.datePlaceholder ?? "dd.mm.rr"}
                    value={date}
                    onChange={setDate}
                    locale={locale}
                    disablePastDates
                />
            </div>
            <Button
                variant="black"
                fullWidth
                onClick={() => onSearch(fromCity, toCity, date)}
            >
                <SearchIcon />
                {labels?.search ?? "Search"}
            </Button>
        </div>
    );
}
