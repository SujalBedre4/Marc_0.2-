import { RouterProvider } from "react-router-dom";
import router from "./Router/AppRouter";
import "./App.css";
import ProductDetail from './Components/Products/ProductDetail/ProductDetail';

function App() {
  return <RouterProvider router={router} />;
}

export default App;