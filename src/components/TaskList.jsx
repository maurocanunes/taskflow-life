import { Link } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import ListGroup from "react-bootstrap/ListGroup";
import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";

export default function TaskList() {
  const { tasks, toggleComplete, deleteTask } = useTasks();

  return (
    <div className="matrix-tasklist-container bg-black bg-opacity-90 text-matrixGreen border border-matrixGreen shadow-crt rounded-sm p-4 relative font-code max-w-2xl mx-auto">
      {/* Matrix scanline overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-30 bg-[repeating-linear-gradient(to_bottom,rgba(0,255,65,0.08)_0px,rgba(0,255,65,0.08)_1px,transparent_2px,transparent_3px)]"></div>

      <h2 className="text-matrixBright mb-4 text-sm tracking-wide cursor-blink relative z-10">
        {">"} ACTIVE_TASKS
      </h2>

      {tasks.length === 0 ? (
        <p className="text-matrixDim italic text-sm relative z-10">No active tasks...</p>
      ) : (
        <ListGroup variant="flush" className="relative z-10">
          {tasks.map((task) => (
            <ListGroup.Item
              key={task.id}
              className="bg-black border border-matrixDim text-matrixGreen py-2 px-3 d-flex justify-content-between align-items-center matrix-task-item"
            >
              {/* Left side: checkbox + title */}
              <div className="d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id, !task.completed)}
                  className="form-check-input accent-matrixBright cursor-pointer"
                />
                <Link
                  to={`/task/${task.id}`}
                  className={`${
                    task.completed
                      ? "text-matrixDim text-decoration-line-through"
                      : "text-matrixGreen hover:text-matrixBright"
                  } transition-all`}
                >
                  {task.title}
                </Link>
              </div>
              {/* Right side: Priority + Delete */}
              <div className="d-flex align-items-center gap-3">
              <tr />
                <Badge
                  pill
                  bg={
                    task.priority === "2"
                      ? "warning"
                      : task.priority === "1"
                      ? "success"
                      : "danger"
                  }
                  text="dark"
                  className="text-uppercase small border border-matrixDim"
                >
                  {task.priority === "2"
                    ? "MED"
                    : task.priority === "1"
                    ? "LOW"
                    : "HIGH"}
                </Badge>
                  <tr />
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500 hover:text-red-700 border border-red-500 hover:border-red-700 transition-all matrix-del-btn"
                >
                  [DEL]
                </Button>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
}
