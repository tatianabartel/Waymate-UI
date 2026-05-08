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

export type SearchBoxProps = {
    onSearchCities: (query: string) => Promise<string[]>;
    onSearch: (from: string, to: string, date: Date | undefined) => void;
    labels?: SearchBoxLabels;
    locale?: Locale;
};

type LocationInputProps = {
    placeholder: string;
    value: string;
    onChange: (val: string) => void;
    onSearchCities: (query: string) => Promise<string[]>;
    icon: "dot" | "pin";
};

const DEBOUNCE_MS = 500;
const MIN_QUERY_LENGTH = 3;

function LocationInput({
    placeholder,
    value,
    onChange,
    onSearchCities,
    icon,
}: LocationInputProps) {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const requestIdRef = useRef(0);
    // Keep a stable ref to the callback so the effect doesn't re-run on every render
    const onSearchCitiesRef = useRef(onSearchCities);
    onSearchCitiesRef.current = onSearchCities;

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (value.length < MIN_QUERY_LENGTH) {
            setSuggestions([]);
            setOpen(false);
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        const id = ++requestIdRef.current;

        const timer = setTimeout(async () => {
            try {
                const results = await onSearchCitiesRef.current(value);
                if (id !== requestIdRef.current) return;
                setSuggestions(results);
                setOpen(results.length > 0);
            } catch {
                if (id !== requestIdRef.current) return;
                setSuggestions([]);
                setOpen(false);
            } finally {
                if (id === requestIdRef.current) setIsLoading(false);
            }
        }, DEBOUNCE_MS);

        return () => clearTimeout(timer);
    }, [value]);

    function handleSelect(city: string) {
        onChange(city);
        setSuggestions([]);
        setOpen(false);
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
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />
                {isLoading && <span className="search-box__spinner" />}
            </div>
            {open && (
                <ul className="search-box__suggestions">
                    {suggestions.map((city) => (
                        <li
                            key={city}
                            className="search-box__suggestion-item"
                            onMouseDown={() => handleSelect(city)}
                        >
                            <MapPinIcon />
                            {city}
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
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [date, setDate] = useState<Date | undefined>();

    return (
        <div className="search-box">
            <LocationInput
                placeholder={labels?.from ?? "Pickup location"}
                value={from}
                onChange={setFrom}
                onSearchCities={onSearchCities}
                icon="dot"
            />
            <div className="search-box__divider" />
            <LocationInput
                placeholder={labels?.to ?? "Dropoff location"}
                value={to}
                onChange={setTo}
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
                onClick={() => onSearch(from, to, date)}
            >
                <SearchIcon />
                {labels?.search ?? "Search"}
            </Button>
        </div>
    );
}
