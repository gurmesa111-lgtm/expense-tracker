// What this component does: renders the category and date filter controls plus a Clear filters button.
// Concepts shown: function component, controlled inputs via props and callback setters, map with key, and onClick event handler.
function ExpenseFilters({
  categories,
  filterCategory,
  setFilterCategory,
  filterFrom,
  setFilterFrom,
  filterTo,
  setFilterTo,
}) {
  // Make an array of category IDs so we can render the filter <option> tags with map
  const categoryIds = Object.keys(categories);

  // Concept: event handler that resets all three filter states back to empty strings
  function handleClear() {
    setFilterCategory("");
    setFilterFrom("");
    setFilterTo("");
  }

  return (
    <section>
      <form className="filter-forms" id="filter-form">
        <div className="filter-form">
          <label htmlFor="filter-category">Category</label>
          {/* Concept: controlled select driven by state and setter passed from App */}
          <select
            id="filter-category"
            name="category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {/* Concept: map with key to list every category option */}
            {categoryIds.map((id) => (
              <option key={id} value={id}>
                {categories[id]}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-form">
          <label htmlFor="filter-from">From</label>
          {/* Concept: controlled date input for start date filter */}
          <input
            type="date"
            id="filter-from"
            name="date-from"
            value={filterFrom}
            onChange={(e) => setFilterFrom(e.target.value)}
          />
        </div>

        <div className="filter-form">
          <label htmlFor="filter-to">To</label>
          {/* Concept: controlled date input for end date filter */}
          <input
            type="date"
            id="filter-to"
            name="date-to"
            value={filterTo}
            onChange={(e) => setFilterTo(e.target.value)}
          />
        </div>

        {/* Concept: onClick event handler calling handleClear */}
        <button
          className="btn-clear"
          id="clear-filters"
          type="button"
          onClick={handleClear}
        >
          Clear filters
        </button>
      </form>
    </section>
  );
}

export default ExpenseFilters;
