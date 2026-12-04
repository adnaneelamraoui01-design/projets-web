import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./assets/pages/Login/Login";
import TodoList from "./assets/pages/Home/TodoList";
import MovieDropdownScreen from "./assets/screens/MovieDropdownScreen";
import Footer from "./assets/pages/Home/Footer";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow">
          <Routes>
            
            <Route path="/" element={<Login />} />

            
            <Route path="/todos" element={<TodoList />} />

            <Route path="/films" element={<MovieDropdownScreen />} />
          </Routes>
        </main>

        
      </div>
    </Router>
  );
}