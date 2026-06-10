function SearchSort({
  search,
  setSearch,
  sort,
  setSort,
}) {
  return (
    <div className="searchRow">
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <select
        value={sort}
        onChange={(e) =>
          setSort(e.target.value)
        }
      >
        <option value="newest">
          Newest First
        </option>

        <option value="oldest">
          Oldest First
        </option>

        <option value="az">
          A-Z
        </option>

        <option value="za">
          Z-A
        </option>
      </select>
    </div>
  );
}

export default SearchSort;