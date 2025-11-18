import { useParams, Link, useNavigate } from "react-router-dom";
import { doc, onSnapshot, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";

export default function TaskItem() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const ref = doc(db, "tasks", id);
    const unsubscribe = onSnapshot(ref, (docSnap) => {
      if (docSnap.exists()) {
        setTask({ id: docSnap.id, ...docSnap.data() });
      } else {
        setTask(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("⚠️ Confirm deletion of this task?")) {
      await deleteDoc(doc(db, "tasks", id));
      navigate("/");
    }
  };

  const handleDone = async () => {
    if (!task.completed) {
      await updateDoc(doc(db, "tasks", id), { completed: true });
      alert("✅ Task marked as completed!");
    } else {
      alert("ℹ️ Task is already completed.");
    }

    navigate("/");
  };

  if (loading)
    return (
      <div className="matrix-terminal p-4 text-center text-matrixBright">
        {">"} loading_task...
      </div>
    );

  if (!task)
    return (
      <div className="matrix-terminal p-4 text-red-500 text-center">
        {">"} task_not_found
      </div>
    );

  return (
    <div className="matrix-terminal border border-matrixGreen shadow-crt p-5 text-left max-w-2xl mx-auto font-code relative overflow-hidden">
      {/* CRT overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-30 bg-[repeating-linear-gradient(to_bottom,rgba(0,255,65,0.08)_0px,rgba(0,255,65,0.08)_1px,transparent_2px,transparent_3px)]"></div>

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center mb-2">
        <h2 className="text-matrixBright text-sm cursor-blink">
          {">"} TASK_LOG::{task.id.slice(0, 8)}
        </h2>
        <span className="text-matrixDim text-xs">
          {task.createdAt?.toDate
            ? task.createdAt.toDate().toLocaleString()
            : "N/A"}
        </span>
      </div>

      {/* Body */}
      <div className="relative z-10 border-t border-matrixDim mt-2 pt-3 space-y-3">
        <p>
          <span className="text-matrixBright">{">"} Title:</span>{" "}
          <span className="text-matrixGreen">{task.title}</span>
        </p>

        <p>
          <span className="text-matrixBright">{">"} Status:</span>{" "}
          {task.completed ? (
            <span className="text-matrixBright animate-pulse">✅ Completed</span>
          ) : (
            <span className="text-matrixBright animate-pulse-slow">
              ⏳ Pending
            </span>
          )}
        </p>

        <p>
          <span className="text-matrixBright">{">"} Priority:</span>{" "}
          <span
            className={
              task.priority === "2"
                ? "text-yellow-400"
                : task.priority === "1"
                ? "text-matrixGreen"
                : "text-red-500"
            }
          >
            {task.priority === "2"
              ? "Medium"
              : task.priority === "1"
              ? "Low"
              : "High"}
          </span>
        </p>

        {task.description && (
          <div>
            <p className="text-matrixBright">{">"} Description:</p>
            <pre className="bg-black bg-opacity-70 border border-matrixDim text-matrixGreen mt-1 p-2 text-sm shadow-inner leading-relaxed whitespace-pre-wrap">
              {task.description}
            </pre>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-matrixDim mt-4 pt-3 flex items-center justify-between">
        {/* Left Section */}
        <Link
          to="/"
          className="text-matrixBright hover:text-matrixGreen underline decoration-dotted"
        >
          [HOME]
        </Link>

        {/* Right Section */}
        <div className="flex gap-2">
          <Button
            variant="outline-success"
            size="sm"
            onClick={handleDone}
            className="border border-matrixBright text-matrixBright hover:bg-matrixBright hover:text-black transition-all matrix-done-btn"
          >
            [DONE]
          </Button>

          <Button
            variant="outline-danger"
            size="sm"
            onClick={handleDelete}
            className="text-red-500 hover:text-black hover:bg-red-500 border border-red-500 transition-all matrix-del-btn"
          >
            [DEL]
          </Button>
        </div>
      </div>
    </div>
  );
}
