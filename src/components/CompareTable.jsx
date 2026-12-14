const rows = [
  { label: "البعد عن الشمس", key: "distance" },
  { label: "طول السنة", key: "year" },
  { label: "القطر", key: "diameter" },
];

function CompareTable({ planets }) {
  return (
    <div className="overflow-x-auto border border-line rounded-card bg-panel">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th />
            {planets.map((planet) => (
              <th
                key={planet.id}
                className="px-[22px] py-[14px] max-sm:px-[14px] max-sm:py-3 text-right border-b border-line bg-panel-2 text-gold font-bold whitespace-nowrap"
              >
                {planet.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.key}>
              <th
                scope="row"
                className={`px-[22px] py-[14px] text-right font-normal text-muted whitespace-nowrap max-sm:px-[14px] max-sm:py-3 ${index < rows.length - 1 ? "border-b border-line" : ""}`}
              >
                {row.label}
              </th>
              {planets.map((planet) => (
                <td
                  key={planet.id}
                  className={`px-[22px] py-[14px] text-right whitespace-nowrap max-sm:px-[14px] max-sm:py-3 ${index < rows.length - 1 ? "border-b border-line" : ""}`}
                >
                  {planet[row.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CompareTable;
