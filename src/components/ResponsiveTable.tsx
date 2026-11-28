import type { GrammarTable } from '../types/grammar';

interface Props {
  table: GrammarTable;
}

export function ResponsiveTable({ table }: Props) {
  const captionId = `${table.id}-caption`;
  return (
    <div tabIndex={0} role="region" aria-labelledby={captionId} className="table-wrapper">
      <table>
        <caption id={captionId}>{table.caption}</caption>
        <thead>
          <tr>
            {table.headers.map((h, i) => (
              <th key={i} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) =>
                ci === 0 ? (
                  <th key={ci} scope="row">{cell}</th>
                ) : (
                  <td key={ci} data-label={table.headers[ci] || ''}>{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
