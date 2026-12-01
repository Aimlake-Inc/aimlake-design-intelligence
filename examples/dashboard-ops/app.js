const ROWS = [
  { id: "SHP-10421", route: "YYZ → ORD", carrier: "Linehaul 7", eta: "14:20", status: "in-transit", label: "In transit" },
  { id: "SHP-10418", route: "SEA → LAX", carrier: "Coastal", eta: "16:05", status: "delayed", label: "Delayed" },
  { id: "SHP-10402", route: "DFW → ATL", carrier: "Southgrid", eta: "—", status: "delivered", label: "Delivered" },
  { id: "SHP-10398", route: "YVR → YYZ", carrier: "Northhaul", eta: "11:45", status: "in-transit", label: "In transit" },
  { id: "SHP-10377", route: "ORD → JFK", carrier: "Linehaul 2", eta: "18:30", status: "delayed", label: "Delayed" },
  { id: "SHP-10365", route: "LAX → PHX", carrier: "Desert", eta: "—", status: "delivered", label: "Delivered" },
  { id: "SHP-10344", route: "BOS → MIA", carrier: "Coastal", eta: "09:15", status: "in-transit", label: "In transit" },
  { id: "SHP-10331", route: "DEN → SLC", carrier: "Mountain", eta: "21:00", status: "in-transit", label: "In transit" },
];

const statusEl = document.getElementById("filter-status");
const searchEl = document.getElementById("filter-search");
const resetEl = document.getElementById("filter-reset");
const tbody = document.getElementById("shipments-body");
const countEl = document.getElementById("table-count");
const updatedEl = document.getElementById("updated");

function render() {
  const status = statusEl.value;
  const query = searchEl.value.trim().toLowerCase();

  const filtered = ROWS.filter((row) => {
    const matchStatus = status === "all" || row.status === status;
    const matchSearch = !query || row.id.toLowerCase().includes(query);
    return matchStatus && matchSearch;
  });

  tbody.replaceChildren(
    ...filtered.map((row) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <th scope="row"><code>${row.id}</code></th>
        <td>${row.route}</td>
        <td>${row.carrier}</td>
        <td class="num tabular">${row.eta}</td>
        <td><span class="status status--${row.status}">${row.label}</span></td>
      `;
      return tr;
    })
  );

  countEl.textContent =
    filtered.length === ROWS.length
      ? `Showing all ${ROWS.length} shipments`
      : `Showing ${filtered.length} of ${ROWS.length} shipments`;
}

statusEl.addEventListener("change", render);
searchEl.addEventListener("input", render);
resetEl.addEventListener("click", () => {
  statusEl.value = "all";
  searchEl.value = "";
  render();
});

updatedEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
render();