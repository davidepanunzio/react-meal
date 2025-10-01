import "./App.css";
import { UserProvider } from "./contexts/UserContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ProductsProvider } from "./contexts/ProductsContext";
import AppRouter from "./routes/AppRouter";

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <ProductsProvider>
          <AppRouter />
        </ProductsProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
