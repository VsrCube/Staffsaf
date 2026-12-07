export default function DataTable({
  columns = [],
  data = [],
  keyField = '_id',
  onRowClick,
  selectedId,
  emptyMessage = 'No records found.',
  loading = false,
}) {
  if (loading) {
    return (
      <div className="table-wrap">
        <div className="table-empty" style={{ display: 'flex', justifyContent: 'center', gap: 10, alignItems: 'center' }}>
          <div className="spinner" />
          <span>Loading records...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  textAlign: col.align || 'left',
                  width: col.width,
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length || 1} className="table-empty">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => {
              const rowKey = row[keyField] ?? row.id ?? rowIdx;
              const isSelected = selectedId !== undefined && selectedId !== null && rowKey === selectedId;
              const rowClasses = [
                onRowClick ? 'clickable' : '',
                isSelected ? 'selected' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <tr
                  key={rowKey}
                  className={rowClasses}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={col.className}
                      style={{ textAlign: col.align || 'left' }}
                    >
                      {col.render ? col.render(row) : (row[col.key] ?? '—')}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
