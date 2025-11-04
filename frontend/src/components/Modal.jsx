function Modal({ children, closeDialog }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center backdrop-blur-sm" onClick={closeDialog}>
      <div className="relative w-2xl bg-white p-2 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="absolute cursor-pointer right-2 top-2" onClick={closeDialog}>X</div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
