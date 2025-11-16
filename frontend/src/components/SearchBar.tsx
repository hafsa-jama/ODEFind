import "./SearchBar.css";

type Props = {
    value: string;
    onChange: (value: string) => void;
};

const SearchBar = ({ value, onChange }: Props) => {
    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Search school..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="search-input"
            />

            <button
                className="reset-btn"
                onClick={() => onChange("")}
                aria-label="Clear search"
            >
                ✕
            </button>
        </div>
    );
};

export default SearchBar;
