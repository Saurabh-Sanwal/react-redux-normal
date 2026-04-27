import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./cartSlice";
import { useState } from "react";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const [item, setItem] = useState("");

  return (
    <div className="cart">
      <h2>Cart</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (item.trim() === "") return; 

          dispatch(addItem(item)); 
          setItem(""); // clear input
        }}
      >
        <label htmlFor="additem">Add items </label>
{/* ADD Items in array */}
        <input
          type="text"
          id="additem"
          value={item}
          placeholder="add items..."
          onChange={(e) => setItem(e.target.value)} 
        />

        <button type="submit">Add Item</button>
      </form>

      {/* REMOVE LAST ITEM */}
      <button onClick={() => dispatch(removeItem())}>
        Remove Last
      </button>

      <ul>
        {items.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default Cart;