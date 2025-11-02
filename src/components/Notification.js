import React from "react";

function Notification({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-lg shadow-lg animate-bounce">
      {message}
    </div>
  );
}

export default Notification;
