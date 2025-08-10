"use client";
import { useEffect, useState } from "react";

export default function Toast({ message }: { message?: string }) {
  const [show, setShow] = useState(!!message);
  useEffect(()=>{
    if (message) {
      setShow(true);
      const t = setTimeout(()=>setShow(false), 3000);
      return ()=>clearTimeout(t);
    }
  }, [message]);
  if (!show || !message) return null;
  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-green-600 text-white px-4 py-2 rounded-xl shadow-soft">{message}</div>
    </div>
  );
}
