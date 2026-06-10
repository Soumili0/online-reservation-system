import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getCurrentUser, updateProfile } from "../services/userService";

function Profile() {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: "",
    phoneNumber: "",
    city: "",
  });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        phoneNumber: user.phoneNumber || "",
        city: user.city || "",
      });
    } else {
      getCurrentUser().then((res) => {
        const currentUser = res.data;
        setProfile({
          name: currentUser.name || "",
          phoneNumber: currentUser.phoneNumber || "",
          city: currentUser.city || "",
        });
      });
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage(null);

    try {
      const res = await updateProfile(profile);
      login(res.data, localStorage.getItem("auth_token"));
      setMessage("Profile updated successfully.");
    } catch (err) {
      setMessage("Unable to save profile. Please try again.");
    }
  };

  return (
    <div className="profile-page">
      <h2>Profile</h2>
      <form className="profile-form" onSubmit={handleSave}>
        <label>
          Email
          <input value={user?.email || ""} disabled />
        </label>
        <label>
          Name
          <input
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            required
          />
        </label>
        <label>
          Phone
          <input
            value={profile.phoneNumber}
            onChange={(e) => setProfile({ ...profile, phoneNumber: e.target.value })}
          />
        </label>
        <label>
          City
          <input
            value={profile.city}
            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
          />
        </label>
        <button type="submit">Save Profile</button>
      </form>
      {message && <p className="profile-message">{message}</p>}
      <button type="button" onClick={() => navigate(user?.role === "ADMIN" ? "/admin/dashboard" : "/dashboard")}>Back to Dashboard</button>
    </div>
  );
}

export default Profile;
