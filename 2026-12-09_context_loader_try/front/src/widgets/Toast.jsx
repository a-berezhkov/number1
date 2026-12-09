import React, { useEffect } from "react";

import "./Toast.css";

export default function Toast({ message, onClose, duration = 3000 }) {

    console.log(message);
    

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [message]);



  if (!message) return null;

  return <div className="toast">{message}</div>;
}
