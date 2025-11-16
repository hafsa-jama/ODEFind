import "./SearchBar.css";

type Suggestion = {
    id: string;
    label: string;
};

type Props = {
    value: string;
    onChange: (value: string) => void;
    suggestions: Suggestion[];
    onSelect: (suggestion: Suggestion) => void;
};

const SearchBar = ({ value, onChange, suggestions, onSelect }: Props) => {
    return (
        <div className="search-container">
            <div className="search-inner"> 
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

            {suggestions.length > 0 && (
                <ul className="search-suggestions">
                    {suggestions.map((s) => (
                        <li
                            key={s.id}
                            className="search-suggestion-item"
                            onClick={() => onSelect(s)}
                        >
                            {s.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SearchBar;
