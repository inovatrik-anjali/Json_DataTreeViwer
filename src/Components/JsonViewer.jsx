import React, { useState, useRef, useEffect } from "react";


const TreeNode = ({ name, data }) => {
  const [collapsed, setCollapsed] = useState(false);

  const isObject = typeof data === "object" && data !== null;
  const isArray = Array.isArray(data);

  return (
    <div className="ml-4 text-sm font-mono">
      {isObject ? (
        <div>
          <span
            className="cursor-pointer font-semibold"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? "▶" : "▼"} {name}{" "}
            {isArray ? `[${data.length}]` : "{}"}
          </span>
          {!collapsed && (
            <div className="ml-4">
              {Object.entries(data).map(([key, value]) => (
                <TreeNode key={key} name={key} data={value} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <span className="font-semibold">{name}: </span>
          <span className="text-blue-600">{String(data)}</span>
        </div>
      )}
    </div>
  );
};

const JsonViewer = () => {
  const [mode, setMode] = useState("text");
  const [jsonText, setJsonText] = useState(""); 
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState("");

  const textareaRef = useRef(null);

  //  Auto-resize textarea
  const autoResize = () => {
    const textarea = textareaRef.current;
    textarea.style.height = "150px"; // Fixed initial height
    textarea.style.height = textarea.scrollHeight + "px"; // Expand 
  };

  useEffect(() => {
    autoResize();
   }, [jsonText]);

  const updateJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setJsonData(parsed);
      setError("");
    } catch (err) {
      setError("Invalid JSON");
    }
  };

  const clearJson = () => {
    setJsonText("");
    setJsonData(null);
  };

  const formatJson = () => {
    try {
      setJsonText(JSON.stringify(JSON.parse(jsonText), null, 2));
    } catch {
      setError("Invalid JSON!");
    }
  };

  const removeWhitespace = () => {
    try {
      setJsonText(JSON.stringify(JSON.parse(jsonText)));
    } catch {
      setError("Invalid JSON!");
    }
  };

  const loadSample = () => {
    const sample = `{
  "id": 101,
  "product": "Laptop",
  "model":"Dell",
  "price": 45000,
  "features": ["8GB RAM", "512GB SSD"]
  
}`;
    setJsonText(sample);
    setJsonData(JSON.parse(sample));
  };

  const copyText = async () => {
    await navigator.clipboard.writeText(jsonText);
    alert("Copied!");
  };

  const pasteText = async () => {
    const clip = await navigator.clipboard.readText();
    setJsonText(clip);
  };

  return (
    <div className="max-w-6xl mx-auto mt-6">
      
      {/*  Tabs */}
      <div className="flex gap-3 mb-3">
        <button
          className={`px-4 py-2 rounded ${mode === "view" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          onClick={() => { setMode("view"); updateJson(); }}>
          Viewer
        </button>
        <button
          className={`px-4 py-2 rounded ${mode === "text" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          onClick={() => setMode("text")}>
          Text
        </button>
      </div>

      {/*  Text Mode */}
      {mode === "text" && (
        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            <button className="btn" onClick={copyText}>Copy</button>
            <button className="btn" onClick={pasteText}>Paste</button>
            <button className="btn" onClick={formatJson}>Format</button>
            <button className="btn" onClick={removeWhitespace}>Remove Space</button>
            <button className="btn" onClick={clearJson}>Clear</button>
            <button className="btn" onClick={loadSample}>Load Sample</button>
          </div>

          <textarea
            ref={textareaRef}
            className="w-full border p-2 overflow-hidden"
            style={{ minHeight: "150px", resize: "none" }}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
          />

          

          
        </div>
      )}

      {/*  Viewer Mode */}
      {mode === "view" && jsonData && (
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="border p-3 bg-gray-50 rounded">
            <h3 className="font-bold mb-2">Tree View</h3>
            <TreeNode name="root" data={jsonData} />
          </div>

          <div className="border p-3 bg-gray-50 rounded">
            <h3 className="font-bold mb-2">Table View</h3>
            <table className="w-full border text-sm">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-1">Name</th>
                  <th className="border p-1">Value</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(jsonData).map(([key, value], i) => (
                  <tr key={i}>
                    <td className="border p-1 font-semibold">{key}</td>
                    <td className="border p-1">{String(value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {mode === "view" && !jsonData && (
        <p className="text-gray-500 mt-4">No JSON Data Loaded</p>
      )}
    </div>
  );
};

export default JsonViewer;
