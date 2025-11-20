
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import Products from "./Products";
const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Products />
    </QueryClientProvider>
  );
}

export default App;
