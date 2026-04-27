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

function LocationInput({
    placeholder,
    value,
    onChange,
    onSearchCities,
    icon,
}: LocationInputProps) {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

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

    async function handleChange(val: string) {
        onChange(val);
        if (val.length >= 3) {
            const results = await onSearchCities(val);
            setSuggestions(results);
            setOpen(results.length > 0);
        } else {
            setSuggestions([]);
            setOpen(false);
        }
    }

    function handleSelect(city: string) {
        onChange(city);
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
                    onChange={(e) => handleChange(e.target.value)}
                />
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
