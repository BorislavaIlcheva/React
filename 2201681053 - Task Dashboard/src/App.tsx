import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";

type Category = {
  name: string,
  image: string,
}

type DailyTask = {
  id: number,
  text: string,
  done: boolean,
  category: Category
}

const categories = [
  { name: "Work", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c" },
  { name: "Study", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b" },
  { name: "Fitness", image: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74" },
  { name: "Personal", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" }
];

export default function App() {
  const [tasks, setTasks] = useState<DailyTask[]>([]);
  const [input, setInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [filter, setFilter] = useState("all");

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");
  const [editCategory, setEditCategory] = useState(categories[0]);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: input,
        done: false,
        category: selectedCategory
      }
    ]);
    setInput("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const startEdit = (task: DailyTask) => {
    setEditingTaskId(task.id);
    setEditText(task.text);
    setEditCategory(task.category);
  };

  const saveEdit = (id: number) => {
    setTasks(tasks.map(t =>
      t.id === id
        ? { ...t, text: editText, category: editCategory }
        : t
    ));
    setEditingTaskId(null);
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 text-gray-800 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center text-indigo-700">Task Dashboard</h1>

        <Card className="mb-6 shadow-lg rounded-2xl">
          <CardContent className="flex flex-col gap-3 p-4">
            <Input
              placeholder="Add a task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <div className="flex gap-2 flex-wrap">
              {categories.map(cat => (
                <Button
                  key={cat.name}
                  variant={selectedCategory.name === cat.name ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat.name}
                </Button>
              ))}
            </div>

            <Button onClick={addTask}>Add Task</Button>
          </CardContent>
        </Card>

        <div className="flex justify-center gap-2 mb-6">
          <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>All</Button>
          <Button variant={filter === "active" ? "default" : "outline"} onClick={() => setFilter("active")}>Active</Button>
          <Button variant={filter === "completed" ? "default" : "outline"} onClick={() => setFilter("completed")}>Completed</Button>
        </div>

        <div className="space-y-4">
          {filteredTasks.map(task => (
            <motion.div key={task.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="overflow-hidden p-0 shadow-md rounded-2xl">
                <div className="flex">
                  <img src={task.category.image} alt={task.category.name} className="w-32 h-32 object-cover" />

                  <div className="flex-1 p-4 flex flex-col justify-between">
                    {editingTaskId === task.id ? (
                      <>
                        <Input value={editText} onChange={(e) => setEditText(e.target.value)} />

                        <div className="flex gap-2 flex-wrap mt-2">
                          {categories.map(cat => (
                            <Button
                              key={cat.name}
                              size="sm"
                              variant={editCategory.name === cat.name ? "default" : "outline"}
                              onClick={() => setEditCategory(cat)}
                            >
                              {cat.name}
                            </Button>
                          ))}
                        </div>

                        <div className="flex gap-2 mt-3">
                          <Button size="sm" onClick={() => saveEdit(task.id)}>Save</Button>
                          <Button size="sm" variant="outline" onClick={() => setEditingTaskId(null)}>Cancel</Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <Checkbox checked={task.done} onCheckedChange={() => toggleTask(task.id)} />
                          <span className={`text-lg ${task.done ? "line-through text-gray-400" : ""}`}>
                            {task.text}
                          </span>
                        </div>

                        <div className="flex justify-between items-center mt-3">
                          <span className="text-sm text-indigo-600 font-medium">
                            {task.category.name}
                          </span>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => startEdit(task)}>Edit</Button>
                            <Button size="sm" variant="destructive" onClick={() => deleteTask(task.id)}>Delete</Button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center text-gray-600">
          Total: {tasks.length} | Completed: {tasks.filter(t => t.done).length}
        </div>
      </div>
    </div>
  );
}
