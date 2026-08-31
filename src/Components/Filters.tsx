import "./Filter.css";
import type { FilterOption } from "../App";

type FiltersProps = {
    filterPriority: FilterOption;
    setFilterPriority: React.Dispatch<React.SetStateAction<FilterOption>>
}
export function Filters({ filterPriority, setFilterPriority }: FiltersProps) {
    const filterClicked = (priority: FilterOption) => {
        setFilterPriority(priority);
    };
    return (
        <>
            <div className="filter-row">
                <button
                    className={`filter-btn ${
                        filterPriority === "all" ? "active" : ""
                    }`}
                    data-filter="all"
                    onClick={() => filterClicked("all")}
                >
                    All
                </button>
                <button
                    className={`filter-btn ${
                        filterPriority === "high" ? "active" : ""
                    }`}
                    data-filter="high"
                    onClick={() => filterClicked("high")}
                >
                    🔴 High
                </button>
                <button
                    className={`filter-btn ${
                        filterPriority === "med" ? "active" : ""
                    }`}
                    data-filter="med"
                    onClick={() => filterClicked("med")}
                >
                    🟡 Medium
                </button>
                <button
                    className={`filter-btn ${
                        filterPriority === "low" ? "active" : ""
                    }`}
                    data-filter="low"
                    onClick={() => filterClicked("low")}
                >
                    🟢 Low
                </button>
                <button
                    className={`filter-btn ${
                        filterPriority === "done" ? "active" : ""
                    }`}
                    data-filter="done"
                    onClick={() => filterClicked("done")}
                >
                    ✅ Done
                </button>
            </div>
        </>
    );
}
