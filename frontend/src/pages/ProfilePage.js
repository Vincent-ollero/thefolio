// src/pages/ProfilePage.js
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const ProfilePage = () => {
  const { user, setUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [pic, setPic] = useState(null);

  const [curPw, setCurPw] = useState("");
  const [newPw, setNewPw] = useState("");

  const [msg, setMsg] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  // ─────────────────────────────────────────
  // UPDATE PROFILE
  // ─────────────────────────────────────────
  const handleProfile = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoadingProfile(true);

    const fd = new FormData();
    fd.append("name", name);
    fd.append("bio", bio);
    if (pic) fd.append("profilePic", pic);

    try {
      const { data } = await API.put("/auth/profile", fd);

      setUser(data); // ✅ update global user
      setMsg("Profile updated successfully!");
      setPic(null); // reset file input
    } catch (err) {
      setMsg(err.response?.data?.message || "Error updating profile");
    } finally {
      setLoadingProfile(false);
    }
  };

  // ─────────────────────────────────────────
  // CHANGE PASSWORD
  // ─────────────────────────────────────────
  const handlePassword = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoadingPassword(true);

    try {
      await API.put("/auth/change-password", {
        currentPassword: curPw,
        newPassword: newPw,
      });

      setMsg("Password changed successfully!");
      setCurPw("");
      setNewPw("");
    } catch (err) {
      setMsg(err.response?.data?.message || "Error changing password");
    } finally {
      setLoadingPassword(false);
    }
  };

  // Profile image source
  const picSrc = user?.profilePic
    ? `http://localhost:5000/uploads/${user.profilePic}`
    : "/default-avatar.png";

  return (
    <div className="profile-page">
      <h2>My Profile</h2>

      <img
        src={picSrc}
        alt="Profile"
        className="profile-pic-preview"
      />

      {msg && <p className="success-msg">{msg}</p>}

      {/* ───── Profile Form ───── */}
      <form onSubmit={handleProfile}>
        <h3>Edit Profile</h3>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Display name"
        />

        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Short bio..."
          rows={3}
        />

        <label>Change Profile Picture:</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPic(e.target.files[0])}
        />

        <button type="submit" disabled={loadingProfile}>
          {loadingProfile ? "Saving..." : "Save Profile"}
        </button>
      </form>

      {/* ───── Password Form ───── */}
      <form onSubmit={handlePassword}>
        <h3>Change Password</h3>

        <input
          type="password"
          placeholder="Current password"
          value={curPw}
          onChange={(e) => setCurPw(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="New password (min 6 chars)"
          value={newPw}
          onChange={(e) => setNewPw(e.target.value)}
          required
          minLength={6}
        />

        <button type="submit" disabled={loadingPassword}>
          {loadingPassword ? "Updating..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;