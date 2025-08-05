import { useEffect, useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      navigate("/home");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <>
        <div className="h-screen w-screen flex justify-center items-center bg-white">
          {/* You can replace this with an SVG spinner or animation */}
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-500" />
        </div>
      </>
    );
  }
}

export default App;
