
import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function FileManager() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const loadFiles = async () => {
    try {
      const response = await fetch(`${API}/files`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load files");
      }

      setFiles(data.files || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const uploadFile = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setMessage("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API}/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setMessage("File uploaded successfully!");
      setSelectedFile(null);
      e.target.reset();

      await loadFiles();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadFile = async (filename) => {
    try {
      const response = await fetch(
        `${API}/download/${encodeURIComponent(filename)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="feature-page">
      <div className="feature-card file-card">
        <h1>File Management</h1>
        <p>Upload and manage your documents</p>

        <form onSubmit={uploadFile}>
          <label>Select Image or PDF</label>

          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            required
          />

          {selectedFile && (
            <p>Selected: {selectedFile.name}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Uploading..." : "Upload File"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}

        <div className="file-list">
          <h2>Uploaded Files</h2>

          {files.length === 0 ? (
            <p>No files uploaded yet.</p>
          ) : (
            files.map((file) => (
              <div className="file-item" key={file}>
                <span>{file}</span>
                <button
                  type="button"
                  onClick={() => downloadFile(file)}
                >
                  Download
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default FileManager;
