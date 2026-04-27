import Counter from "./features/counter/Counter";
import Cart from "./features/cart/Cart";
import { Provider } from "react-redux";
import store from "./store/store";
function App() {
  return (


     <Provider store={store}>
       <h1>Redux App</h1>
      <Counter />
      <Cart />
  </Provider>

  );
}

export default App;