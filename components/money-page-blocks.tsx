import type { MoneyPageSteps, MoneyPageTable } from "@/lib/product-money-pages";

export function MoneyStepsBlock({ steps }: { steps: MoneyPageSteps }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900">{steps.title}</h2>
      <ol className="mt-6 space-y-4">
        {steps.items.map((item, index) => (
          <li
            key={item.title}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              {index + 1}. {item.title}
            </h3>
            <p className="mt-2 text-gray-700">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function MoneyTableRow({ row }: { row: string[] }) {
  return (
    <tr className="border-t border-gray-100 align-top">
      {row.map((cell, index) =>
        index === 0 ? (
          <th
            key={`${row[0]}-${index}`}
            scope="row"
            className="py-3 pr-4 text-left font-medium text-gray-900"
          >
            {cell}
          </th>
        ) : (
          <td
            key={`${row[0]}-${index}`}
            className="py-3 pr-4 text-gray-700 last:pr-0"
          >
            {cell}
          </td>
        )
      )}
    </tr>
  );
}

export function MoneyTableBlock({ table }: { table: MoneyPageTable }) {
  return (
    <section className="mb-12 overflow-x-auto">
      <h2 className="text-2xl font-bold text-gray-900">{table.title}</h2>
      <table className="mt-6 min-w-[700px] divide-y divide-gray-200 text-left text-sm">
        <thead>
          <tr className="text-gray-600">
            {table.columnLabels.map((label) => (
              <th
                key={label}
                scope="col"
                className="py-3 pr-4 font-medium last:pr-0"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <MoneyTableRow key={row[0]} row={row} />
          ))}
        </tbody>
      </table>
      {table.note ? (
        <p className="mt-3 text-sm text-gray-500">{table.note}</p>
      ) : null}
    </section>
  );
}
