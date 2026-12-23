
import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function ProfilePage() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    profilePic: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await fetch(`${API}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setUser(data.user);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, [token]);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: user.name,
          email: user.email
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const uploadProfilePic = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const response = await fetch(`${API}/upload-profile`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Picture upload failed");
      }

      setUser({
        ...user,
        profilePic: data.profilePic
      });

      setMessage("Profile picture uploaded successfully!");
    } catch (error) {
      setMessage(error.message);
    }

    e.target.value = "";
  };

  if (loading) return <p className="page-message">Loading profile...</p>;

  return (
    <div className="feature-page">
      <div className="feature-card">
        <h1>My Profile</h1>

        <div className="profile-image-section">
          {user.profilePic ? (
            <img
              className="profile-image"
              src={`${API}/profile-pictures/${encodeURIComponent(user.profilePic)}`}
              alt="Profile"
            />
          ) : (
            <div className="profile-placeholder">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
          )}

          <label className="upload-label">
            Change Profile Picture
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={uploadProfilePic}
              hidden
            />
          </label>
        </div>

        <form onSubmit={updateProfile}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={user.name || ""}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={user.email || ""}
            onChange={handleChange}
            required
          />

          <button type="submit">Update Profile</button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default ProfilePage;
