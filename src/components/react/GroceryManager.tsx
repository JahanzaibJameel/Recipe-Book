import { useStore } from "../../utils/store";

export default function GroceryManager() {
  const { grocery, remove, clear } = useStore();

  if (grocery.length === 0) {
    return <p>No items added yet.</p>;
  }

  return (
    <div>
      <ul>
        {grocery.map(item => (
          <li key={item.id} style={{ marginBottom: "8px" }}>
            {item.name} ({item.amount} {item.unit})
            <button onClick={() => remove(item.id)} style={{ marginLeft: "10px" }}>
              ❌
            </button>
          </li>
        ))}
      </ul>

      <button onClick={clear} style={{ marginTop: "16px" }}>
        Clear All
      </button>
    </div>
  );
}
