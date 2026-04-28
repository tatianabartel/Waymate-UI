import { useRef, useState, useEffect } from "react";
import type { Locale } from "date-fns";
import { Button } from "../../primitives/Button";
import { DatePicker } from "../../primitives/DatePicker";
import { FieldLabel } from "../../primitives/FieldLabel";
import { FormSectionCard } from "../FormSectionCard";
import { Input } from "../../primitives/Input";
import { SegmentedControl } from "../../controls/SegmentedControl";
import { CalendarIcon } from "../../icons/CalendarIcon";
import { CarIcon } from "../../icons/CarIcon";
import { CircleIcon } from "../../icons/CircleIcon";
import { ClockIcon } from "../../icons/ClockIcon";
import { CoinsIcon } from "../../icons/CoinsIcon";
import { MapPinIcon } from "../../icons/MapPinIcon";
import { UserIcon } from "../../icons/UserIcon";
import "./OfferRideForm.css";

export type OfferRideCar = {
    id: string;
    brand: string;
    model: string;
    plate: string;
};

export type OfferRideFormLabels = {
    title?: string;
    subtitle?: string;
    routeSection?: string;
    pickup?: string;
    pickupPlaceholder?: string;
    dropoff?: string;
    dropoffPlaceholder?: string;
    dateTimeSection?: string;
    date?: string;
    time?: string;
    seatsPriceSection?: string;
    availableSeats?: string;
    seatsPlaceholder?: string;
    pricePerSeat?: string;
    pricePlaceholder?: string;
    carSection?: string;
    myCars?: string;
    manualCar?: string;
    chooseCar?: string;
    carBrand?: string;
    carBrandPlaceholder?: string;
    carModel?: string;
    carModelPlaceholder?: string;
    selectCarBrand?: string;
    selectCarModel?: string;
    loadingCarBrands?: string;
    loadingCarModels?: string;
    licensePlate?: string;
    platePlaceholder?: string;
    plateError?: string;
    noCars?: string;
    publishLabel?: string;
};

export type OfferRideFormProps = {
    labels?: OfferRideFormLabels;

    pickup?: string;
    onPickupChange?: (value: string) => void;
    dropoff?: string;
    onDropoffChange?: (value: string) => void;

    date?: Date;
    onDateChange?: (date: Date | undefined) => void;
    dateLocale?: Locale;
    today?: Date;
    time?: string;
    onTimeChange?: (time: string) => void;
    timeOptions?: string[];

    seats?: string;
    onSeatsChange?: (value: string) => void;
    price?: string;
    onPriceChange?: (value: string) => void;

    savedCars?: OfferRideCar[];
    carMode?: "saved" | "manual";
    onCarModeChange?: (mode: "saved" | "manual") => void;
    selectedCarId?: string;
    onSelectedCarChange?: (id: string) => void;
    manualBrand?: string;
    onManualBrandChange?: (value: string) => void;
    manualBrandOptions?: string[];
    manualBrandLoading?: boolean;
    manualModel?: string;
    onManualModelChange?: (value: string) => void;
    manualModelOptions?: string[];
    manualModelLoading?: boolean;
    manualModelDisabled?: boolean;
    manualPlate?: string;
    onManualPlateChange?: (value: string) => void;
    manualPlateError?: string;

    publishedMessage?: string;
    onPublishClick?: () => void;
};

const DEFAULT_TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => {
    const h = Math.floor(i / 2);
    const m = i % 2 === 0 ? "00" : "30";
    return `${String(h).padStart(2, "0")}:${m}`;
});

export function OfferRideForm({
    labels,
    pickup = "",
    onPickupChange,
    dropoff = "",
    onDropoffChange,
    date,
    onDateChange,
    dateLocale,
    today,
    time = "",
    onTimeChange,
    timeOptions = DEFAULT_TIME_OPTIONS,
    seats = "",
    onSeatsChange,
    price = "",
    onPriceChange,
    savedCars = [],
    carMode = "saved",
    onCarModeChange,
    selectedCarId = "",
    onSelectedCarChange,
    manualBrand = "",
    onManualBrandChange,
    manualBrandOptions,
    manualBrandLoading = false,
    manualModel = "",
    onManualModelChange,
    manualModelOptions,
    manualModelLoading = false,
    manualModelDisabled = false,
    manualPlate = "",
    onManualPlateChange,
    manualPlateError,
    publishedMessage,
    onPublishClick,
}: OfferRideFormProps) {
    const [timeOpen, setTimeOpen] = useState(false);
    const timeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                timeRef.current &&
                !timeRef.current.contains(e.target as Node)
            ) {
                setTimeOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const selectedCar = savedCars.find((c) => c.id === selectedCarId);
    const hasSavedCars = savedCars.length > 0;
    const useBrandSelect = Boolean(manualBrandOptions);
    const useModelSelect = Boolean(manualModelOptions);

    const carModeOptions = [
        { label: labels?.myCars ?? "My cars", value: "saved" },
        { label: labels?.manualCar ?? "Manual entry", value: "manual" },
    ];

    return (
        <div className="offer-ride-form">
            <div className="offer-ride-form__header">
                <h1 className="offer-ride-form__title">
                    {labels?.title ?? "Offer a ride"}
                </h1>
                <p className="offer-ride-form__subtitle">
                    {labels?.subtitle ?? "Share your journey and earn money"}
                </p>
            </div>

            <div className="offer-ride-form__sections">
                <FormSectionCard title={labels?.routeSection ?? "Route"}>
                    <div className="offer-ride-form__field">
                        <FieldLabel
                            label={labels?.pickup ?? "Pickup location"}
                            icon={<CircleIcon />}
                        />
                        <Input
                            value={pickup}
                            onChange={(e) => onPickupChange?.(e.target.value)}
                            placeholder={
                                labels?.pickupPlaceholder ??
                                "Enter pickup location"
                            }
                        />
                    </div>

                    <div className="offer-ride-form__field">
                        <FieldLabel
                            label={labels?.dropoff ?? "Dropoff location"}
                            icon={<MapPinIcon />}
                        />
                        <Input
                            value={dropoff}
                            onChange={(e) => onDropoffChange?.(e.target.value)}
                            placeholder={
                                labels?.dropoffPlaceholder ??
                                "Enter destination"
                            }
                        />
                    </div>
                </FormSectionCard>

                <FormSectionCard
                    title={labels?.dateTimeSection ?? "Date & Time"}
                >
                    <div className="offer-ride-form__grid offer-ride-form__grid--two-columns">
                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label={labels?.date ?? "Date"}
                                icon={<CalendarIcon />}
                            />
                            <DatePicker
                                value={date}
                                onChange={onDateChange}
                                locale={dateLocale}
                                today={today}
                                disablePastDates
                            />
                        </div>

                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label={labels?.time ?? "Time"}
                                icon={<ClockIcon />}
                            />
                            <div
                                className="offer-ride-form__time-picker"
                                ref={timeRef}
                            >
                                <button
                                    type="button"
                                    className={`offer-ride-form__time-trigger${time ? "" : " offer-ride-form__time-trigger--placeholder"}`}
                                    onClick={() => setTimeOpen((o) => !o)}
                                >
                                    <span>{time || "--:--"}</span>
                                    <ClockIcon />
                                </button>
                                {timeOpen && (
                                    <div className="offer-ride-form__time-dropdown">
                                        {timeOptions.map((t) => (
                                            <button
                                                key={t}
                                                type="button"
                                                className={`offer-ride-form__time-option${time === t ? " offer-ride-form__time-option--active" : ""}`}
                                                onClick={() => {
                                                    onTimeChange?.(t);
                                                    setTimeOpen(false);
                                                }}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </FormSectionCard>

                <FormSectionCard
                    title={
                        labels?.seatsPriceSection ??
                        "Available seats & Price per seat"
                    }
                >
                    <div className="offer-ride-form__grid offer-ride-form__grid--two-columns">
                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label={
                                    labels?.availableSeats ?? "Available seats"
                                }
                                icon={<UserIcon />}
                            />
                            <Input
                                type="number"
                                value={seats}
                                onChange={(e) =>
                                    onSeatsChange?.(e.target.value)
                                }
                                placeholder={
                                    labels?.seatsPlaceholder ?? "e.g., 3"
                                }
                            />
                        </div>

                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label={labels?.pricePerSeat ?? "Price per seat"}
                                icon={<CoinsIcon />}
                            />
                            <Input
                                type="number"
                                value={price}
                                onChange={(e) =>
                                    onPriceChange?.(e.target.value)
                                }
                                placeholder={
                                    labels?.pricePlaceholder ?? "e.g., 12"
                                }
                            />
                        </div>
                    </div>
                </FormSectionCard>

                <FormSectionCard
                    title={labels?.carSection ?? "Car details"}
                    headerRight={
                        hasSavedCars ? (
                            <SegmentedControl
                                options={carModeOptions}
                                value={carMode}
                                onChange={(v) =>
                                    onCarModeChange?.(v as "saved" | "manual")
                                }
                            />
                        ) : undefined
                    }
                >
                    {hasSavedCars && carMode === "saved" ? (
                        <div className="offer-ride-form__car-saved">
                            <div className="offer-ride-form__field">
                                <FieldLabel
                                    label={labels?.chooseCar ?? "Choose car"}
                                    icon={<CarIcon />}
                                />
                                <select
                                    className="offer-ride-form__select"
                                    value={selectedCarId}
                                    onChange={(e) =>
                                        onSelectedCarChange?.(e.target.value)
                                    }
                                >
                                    {savedCars.map((car) => (
                                        <option
                                            key={car.id}
                                            value={car.id}
                                        >
                                            {car.brand} {car.model} –{" "}
                                            {car.plate}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="offer-ride-form__grid offer-ride-form__grid--two-columns">
                                <div className="offer-ride-form__car-info">
                                    <p className="offer-ride-form__car-info-label">
                                        {labels?.carBrand ?? "Brand"}
                                    </p>
                                    <p className="offer-ride-form__car-info-value">
                                        {selectedCar?.brand ?? "—"}
                                    </p>
                                </div>
                                <div className="offer-ride-form__car-info">
                                    <p className="offer-ride-form__car-info-label">
                                        {labels?.carModel ?? "Model"}
                                    </p>
                                    <p className="offer-ride-form__car-info-value">
                                        {selectedCar?.model ?? "—"}
                                    </p>
                                </div>
                                <div className="offer-ride-form__car-info offer-ride-form__car-info--full">
                                    <p className="offer-ride-form__car-info-label">
                                        {labels?.licensePlate ??
                                            "License plate"}
                                    </p>
                                    <p className="offer-ride-form__car-info-value">
                                        {selectedCar?.plate ?? "—"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="offer-ride-form__car-manual">
                            {!hasSavedCars && (
                                <p className="offer-ride-form__no-cars">
                                    {labels?.noCars ??
                                        "You have no saved cars. Enter car details manually."}
                                </p>
                            )}
                            <div className="offer-ride-form__grid offer-ride-form__grid--two-columns">
                                <div className="offer-ride-form__field">
                                    <FieldLabel
                                        label={labels?.carBrand ?? "Brand"}
                                        icon={<CarIcon />}
                                    />
                                    {useBrandSelect ? (
                                        <select
                                            className="offer-ride-form__select"
                                            value={manualBrand}
                                            disabled={manualBrandLoading}
                                            onChange={(e) =>
                                                onManualBrandChange?.(
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="">
                                                {manualBrandLoading
                                                    ? (labels?.loadingCarBrands ??
                                                      "Loading brands...")
                                                    : (labels?.selectCarBrand ??
                                                      labels?.carBrandPlaceholder ??
                                                      "Select brand")}
                                            </option>
                                            {manualBrandOptions?.map(
                                                (brand) => (
                                                    <option
                                                        key={brand}
                                                        value={brand}
                                                    >
                                                        {brand}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    ) : (
                                        <Input
                                            value={manualBrand}
                                            onChange={(e) =>
                                                onManualBrandChange?.(
                                                    e.target.value
                                                )
                                            }
                                            placeholder={
                                                labels?.carBrandPlaceholder ??
                                                "e.g., Škoda"
                                            }
                                        />
                                    )}
                                </div>
                                <div className="offer-ride-form__field">
                                    <FieldLabel
                                        label={labels?.carModel ?? "Model"}
                                    />
                                    {useModelSelect ? (
                                        <select
                                            className="offer-ride-form__select"
                                            value={manualModel}
                                            disabled={
                                                manualModelLoading ||
                                                manualModelDisabled
                                            }
                                            onChange={(e) =>
                                                onManualModelChange?.(
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="">
                                                {manualModelLoading
                                                    ? (labels?.loadingCarModels ??
                                                      "Loading models...")
                                                    : (labels?.selectCarModel ??
                                                      labels?.carModelPlaceholder ??
                                                      "Select model")}
                                            </option>
                                            {manualModelOptions?.map(
                                                (model) => (
                                                    <option
                                                        key={model}
                                                        value={model}
                                                    >
                                                        {model}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    ) : (
                                        <Input
                                            value={manualModel}
                                            onChange={(e) =>
                                                onManualModelChange?.(
                                                    e.target.value
                                                )
                                            }
                                            placeholder={
                                                labels?.carModelPlaceholder ??
                                                "e.g., Fabia"
                                            }
                                        />
                                    )}
                                </div>
                                <div className="offer-ride-form__field offer-ride-form__field--full">
                                    <FieldLabel
                                        label={
                                            labels?.licensePlate ??
                                            "License plate"
                                        }
                                    />
                                    <Input
                                        value={manualPlate}
                                        onChange={(e) =>
                                            onManualPlateChange?.(
                                                e.target.value.toUpperCase()
                                            )
                                        }
                                        placeholder={
                                            labels?.platePlaceholder ??
                                            "e.g., BA-123AB"
                                        }
                                    />
                                    {(manualPlateError ||
                                        labels?.plateError) && (
                                        <p className="offer-ride-form__field-error">
                                            {manualPlateError ??
                                                labels?.plateError}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </FormSectionCard>
            </div>

            {publishedMessage && (
                <p className="offer-ride-form__published">{publishedMessage}</p>
            )}

            <div className="offer-ride-form__actions">
                <Button
                    fullWidth
                    onClick={onPublishClick}
                >
                    {labels?.publishLabel ?? "Publish ride"}
                </Button>
            </div>
        </div>
    );
}
