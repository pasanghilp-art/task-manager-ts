import { useState, useEffect } from "react";
import { HomePage } from "./Pages/HomePage";
import "./App.css";

export type Task = {
    id: string;
    text: string;
    priority: "low" | "med" | "high";
    done: boolean;
    created: number;
}

export type FilterOption = "all" | "high" | "med" | "low" | "done";
   

function App() {
   
    const [task, setTask] = useState<Task[]>(
        JSON.parse(localStorage.getItem("list") || "[]"),
    );

    const [filterPriority, setFilterPriority] = useState<FilterOption>("all");

    useEffect(() => {
        localStorage.setItem("list", JSON.stringify(task));
    }, [task]);
    return (
        <>
            <HomePage
                task={task}
                setTask={setTask}
                filterPriority={filterPriority}
                setFilterPriority={setFilterPriority}
            />
        </>
    );
}

export default App;
