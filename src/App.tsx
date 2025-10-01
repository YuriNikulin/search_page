import "./App.css";
import { SearchInput } from "./components/SearchInput";
import { useURLQuery } from "./utils/hooks/useURLQuery";
import { SearchResults } from "./components/SearchResults";

function App() {
  const { currentQueryValue } = useURLQuery("q");

  return (
    <div>
      <div className="search">
        <SearchInput paramName="q" defaultValue={currentQueryValue} />
      </div>
      <div className="list">
        <SearchResults searchQuery={currentQueryValue} />
      </div>
    </div>
  );
}

export default App;
