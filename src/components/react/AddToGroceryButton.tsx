import { useStore } from "../../utils/store";

export default function AddToGroceryButton({ ingredients }) {
  const add = useStore((s) => s.add);

  return (
    <button
      onClick={() => add(ingredients)}
      className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
    >
      Add Ingredients to Grocery List
    </button>
  );
}
