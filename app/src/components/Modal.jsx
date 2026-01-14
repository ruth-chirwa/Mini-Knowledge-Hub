function Modal({ resource, onClose }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{resource.title}</h2>

        <p>
          <strong>Category:</strong> {resource.category}
        </p>
        <p>
          <strong>Difficulty:</strong> {resource.difficulty}
        </p>

        <p>{resource.fullDesc}</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default Modal;
