import "./Divider.css";

export type DividerProps = {
    label?: string;
};

export function Divider({ label }: DividerProps) {
    return (
        <div className="divider">
            <span className="divider__line" />

            {label && <span className="divider__text">{label}</span>}

            <span className="divider__line" />
        </div>
    );
}
