import { useState } from "react";
import AddTaskModal from "../components/AddTaskModal";

export function useAddTaskModal() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const renderModal = () => (
    <AddTaskModal show={isOpen} onClose={closeModal} />
  );

  return { openModal, closeModal, renderModal };
}
