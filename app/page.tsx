"use client"

import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [tasks, setTasks] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  function insertTask() {
    if (inputRef.current) {
      const inputValue = inputRef.current.value || '';
      if (!inputValue.length) {
        alert("can't insert empty tasks");
      } else {
        setTasks([...tasks, inputValue]);// DB Insert should happen at this point as well
        inputRef.current.value = '';
      }
    }
  }

  useEffect(() => {
    fetch("http://127.0.0.1:8000/tasks")
      .then((response) => response.json())
      .then((tasks: string[]) => {
       setTasks(tasks)
      });

  }); // being called only once
  return (
    <div className="flex center justify-center items-center flex-col">
      <input ref={inputRef} className="dark:bg-white rounded-md my-8 text-stone-950" type="text" name="task" />
      <input className="dark:bg-cyan-500 bg-blue-500 rounded-md px-4 py-2" type="button" value="Insert new task" onClick={insertTask} />
      <hr />
      {!tasks.length && <h1>No tasks so far</h1>}
      {tasks.map((item, index) => (
        <div key={`${index}-${item}`} className="text-white">{item}</div>
      ))}
    </div>
  );
}
