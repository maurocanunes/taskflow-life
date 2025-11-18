import React, { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import FloatingLabel from "react-bootstrap/FloatingLabel";

export default function AddTaskModal({ show, onClose }) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("0");

  const handleAddTask = () => {
    if (!title || !description) return;
    addTask(title, description, priority);
    setTitle("");
    setDescription("");
    setPriority("0");
    onClose();
  };

  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      contentClassName="bg-black text-matrixGreen border border-matrixGreen shadow-crt font-code"
    >
      <Modal.Header closeButton closeVariant="white" className="border-b border-matrixDim">
        <Modal.Title className="text-matrixBright text-sm cursor-blink">
          {">"} CREATE_NEW_TASK
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form className="matrix-form">
          <FloatingLabel 
            controlId="floatingTextArea" 
            label="Title" 
            className="mb-3">
            <Form.Control 
              type="textarea"
              placeholder="Enter Title" 
              style={{ height: '100px' }}
              value={title}
              onChange={(e) => setTitle(e.target.value)}/>
          </FloatingLabel>

          <FloatingLabel 
            controlId="floatingTextarea"
            label="Description"
            className="mb-3">
            <Form.Control 
              type="textarea" 
              placeholder="Enter Description" 
              style={{ height: '100px' }}
              value={description}
              onChange={(e) => setDescription(e.target.value)}/>
          </FloatingLabel>

          <FloatingLabel 
            controlId="floatingSelect"
            label="Priority"
            className="mb-3">
            <Form.Select aria-label="Default select" onChange={(e) => setPriority(e.target.value)}>
              <option>Select Priority Level</option>
              <option value="1">Low</option>
              <option value="2">Medium</option>
              <option value="3">High</option>
            </Form.Select>
          </FloatingLabel>
        </Form>
        {/* <input
          type="text"
          placeholder="> Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-black text-matrixGreen border border-matrixDim p-2 mb-2 placeholder-matrixDim outline-none"
        />
        <input
          type="text"
          placeholder="> Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-black text-matrixGreen border border-matrixDim p-2 mb-2 placeholder-matrixDim outline-none"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full bg-black text-matrixGreen border border-matrixDim p-2 mb-3"
        >
          <option value="0">Low</option>
          <option value="1">Medium</option>
          <option value="2">High</option>
        </select> */}
      </Modal.Body>

      <Modal.Footer className="border-t border-matrixDim">
        <Button
          variant="outline-light"
          onClick={handleAddTask}
          className="border border-matrixBright text-matrixBright hover:bg-matrixBright hover:text-black transition-all"
        >
          EXECUTE
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
