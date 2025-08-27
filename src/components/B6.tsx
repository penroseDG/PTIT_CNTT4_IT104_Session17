import React, { useState } from "react";

export default function B6() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div>
      <textarea placeholder="Nhập nội dung đi anh đức đẹp trai " value={text} onChange={handleChange} ></textarea>
      <p>{text.length}</p>
    </div>
  );
}