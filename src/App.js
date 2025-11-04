import React, { useState, useEffect } from "react";
import useFetchJobs from "./useFetchJobs";
import { Spinner, Form, ProgressBar } from "react-bootstrap";
import Job from "./Job";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import ProfileModal from "./ProfileModal";

const defaultAvatar = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("user") || null);
  const [isSignup, setIsSignup] = useState(false);
  const [authData, setAuthData] = useState({ email: "", password: "", name: "" });
  const [profile, setProfile] = useState({
    name: "Your Name",
    title: "Field",
    bio: "",
    skills: "",
    image: defaultAvatar,
    resume: "",
  });
  const [params, setParams] = useState({ search: "", location: "", type: "" });
  const { jobs, loading, error } = useFetchJobs(params);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (user) {
      const savedProfile = localStorage.getItem(`profile_${user}`);
      if (savedProfile) setProfile(JSON.parse(savedProfile));
    }
  }, [user]);

  useEffect(() => {
    if (user) localStorage.setItem(`profile_${user}`, JSON.stringify(profile));
  }, [profile, user]);

  const handleAuthChange = (e) => {
    const { name, value } = e.target;
    setAuthData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === authData.email)) {
      alert("User already exists. Please sign in.");
      setIsSignup(false);
    } else {
      users.push(authData);
      localStorage.setItem("users", JSON.stringify(users));
      const newProfile = {
        name: authData.name,
        title: "Field",
        bio: "",
        skills: "",
        image: defaultAvatar,
        resume: "",
      };
      localStorage.setItem(`profile_${authData.email}`, JSON.stringify(newProfile));
      alert("✅ Account created successfully! Please sign in now.");
      setIsSignup(false);
      setAuthData({ email: "", password: "", name: "" });
    }
  };

  const handleSignin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u) => u.email === authData.email && u.password === authData.password
    );
    if (found) {
      localStorage.setItem("user", authData.email);
      setUser(authData.email);
      const savedProfile = localStorage.getItem(`profile_${authData.email}`);
      if (savedProfile) setProfile(JSON.parse(savedProfile));
      else
        setProfile({
          name: found.name || "Your Name",
          title: "Field",
          bio: "",
          skills: "",
          image: defaultAvatar,
          resume: "",
        });
    } else {
      alert("Invalid credentials. Try again or sign up.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleParamChange = (e) => {
    const { name, value } = e.target;
    setParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const updated = { ...profile, image: reader.result };
      setProfile(updated);
      localStorage.setItem(`profile_${user}`, JSON.stringify(updated));
    };
    reader.readAsDataURL(file);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-500 via-purple-600 to-pink-500 text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md p-8 rounded-2xl shadow-2xl bg-white/10 backdrop-blur-lg border border-white/30 text-center"
        >
          <img
            src={defaultAvatar}
            alt="avatar"
            className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-white"
          />
          <h3 className="text-2xl font-bold mb-4">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h3>

          <form onSubmit={isSignup ? handleSignup : handleSignin} className="space-y-3">
            {isSignup && (
              <input
                type="text"
                name="name"
                value={authData.name}
                onChange={handleAuthChange}
                placeholder="Full Name"
                required
                className="w-full p-2 rounded-md text-gray-900"
              />
            )}
            <input
              type="email"
              name="email"
              value={authData.email}
              onChange={handleAuthChange}
              placeholder="Email"
              required
              className="w-full p-2 rounded-md text-gray-900"
            />
            <input
              type="password"
              name="password"
              value={authData.password}
              onChange={handleAuthChange}
              placeholder="Password"
              required
              className="w-full p-2 rounded-md text-gray-900"
            />
            <button
              type="submit"
              className="w-full py-2 rounded-md font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-blue-500 hover:to-cyan-400 transition"
            >
              {isSignup ? "Sign Up" : "Sign In"}
            </button>
          </form>

          <div className="mt-4">
            {isSignup ? (
              <p>
                Already have an account?{" "}
                <button
                  onClick={() => setIsSignup(false)}
                  className="underline hover:text-cyan-300"
                >
                  Sign In
                </button>
              </p>
            ) : (
              <p>
                New here?{" "}
                <button
                  onClick={() => setIsSignup(true)}
                  className="underline hover:text-cyan-300"
                >
                  Sign Up
                </button>
              </p>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center bg-white/70 backdrop-blur-lg shadow-md rounded-xl mx-6 mt-4 px-6 py-3"
      >
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="JobFinder Logo" className="w-12 h-12 rounded-full object-cover" />
          <h3 className="text-2xl font-bold text-blue-600">JobFinder</h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-gray-600 font-semibold">{user}</span>
          <img src={profile.image || defaultAvatar} alt="avatar" className="w-10 h-10 rounded-full border border-gray-300" />
          <button
            onClick={handleLogout}
            className="text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </motion.nav>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {/* Profile Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl shadow-md p-6 col-span-1"
        >
          <div className="text-center">
            <img src={profile.image || defaultAvatar} alt="avatar" className="w-24 h-24 mx-auto rounded-full mb-3" />
            <button
              onClick={() => document.getElementById("imageUpload").click()}
              className="text-sm text-blue-600 hover:underline"
            >
              Change Photo
            </button>
            <input id="imageUpload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

            <h4 className="mt-3 text-lg font-semibold">{profile.name}</h4>
            <p className="text-gray-500">{profile.title}</p>
            {profile.bio && <p className="mt-2 text-gray-600 italic text-sm">{profile.bio}</p>}

            <button
              onClick={() => setShowModal(true)}
              className="mt-3 text-sm px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-md hover:from-indigo-600 hover:to-blue-500 transition"
            >
              ✏️ Edit Profile
            </button> {/* ✅ closed correctly */}

            {/* Resume Upload Section */}
            <div className="mt-4">
              <button
                onClick={() => document.getElementById("resumeUpload").click()}
                className="text-sm px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
              >
                📄 {profile.resume ? "Update Resume" : "Upload Resume"}
              </button>

              <input
                id="resumeUpload"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      const updated = { ...profile, resume: reader.result, resumeName: file.name };
                      setProfile(updated);
                      localStorage.setItem(`profile_${user}`, JSON.stringify(updated));
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />

              {profile.resume && (
                <div className="mt-3 text-sm text-green-700 bg-green-50 p-2 rounded-md border border-green-200">
                  ✅ <b>{profile.resumeName || "Resume Uploaded"}</b>
                  <div className="mt-1">
                    <a
                      href={profile.resume}
                      download={profile.resumeName || "Resume"}
                      className="text-blue-600 underline hover:text-blue-800"
                    >
                      ⬇️ Download Resume
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <hr className="my-4" />

          <h6 className="text-blue-600 font-bold mb-2">Top Skills</h6>
          <div className="space-y-3">
            {profile.skills && profile.skills.trim() !== "" ? (
              profile.skills.split(",").map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <p className="font-medium">{skill.trim()}</p>
                  <ProgressBar now={65 + (index * 7) % 25} label={`${65 + (index * 7) % 25}%`} />
                </motion.div>
              ))
            ) : (
              <>
                <div>
                  <p>React.js</p>
                  <ProgressBar now={90} label={`90%`} />
                </div>
                <div>
                  <p>Node.js</p>
                  <ProgressBar now={80} label={`80%`} />
                </div>
                <div>
                  <p>UI/UX</p>
                  <ProgressBar now={70} label={`70%`} />
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* Job Feed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="col-span-2 bg-white/80 backdrop-blur-md rounded-2xl shadow-md p-6"
        >
          <Form>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <Form.Control
                name="search"
                type="text"
                placeholder="🔍 Job title, skills, or company"
                value={params.search}
                onChange={handleParamChange}
                className="col-span-2"
              />
              <Form.Control
                name="location"
                type="text"
                placeholder="📍 Location (e.g. USA, Remote)"
                value={params.location}
                onChange={handleParamChange}
                className="col-span-2"
              />
              <Form.Select name="type" value={params.type} onChange={handleParamChange} className="col-span-1">
                <option value="">All Types</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </Form.Select>
            </div>
          </Form>

          {loading && (
            <div className="text-center my-6">
              <Spinner animation="border" variant="primary" />
              <p className="text-gray-500 mt-2">Loading fresh job listings...</p>
            </div>
          )}

          {error && <p className="text-center text-red-600 mt-4">⚠️ Failed to load jobs. Try again later.</p>}

          {!loading && Array.isArray(jobs) && jobs.length > 0 ? (
            jobs.map((job, index) => (
              <motion.div key={job.id || index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                <Job job={job} />
              </motion.div>
            ))
          ) : (
            !loading && <p className="text-center text-gray-500 mt-4">😕 No jobs found. Try different filters.</p>
          )}
        </motion.div>
      </div>

      <footer className="text-center text-gray-600 my-6">
        🌟 Built by <b>Soumitra Mahapatra</b> — <b> Job Finder</b> All rights reserved.
      </footer>

      <ProfileModal
        show={showModal}
        onClose={() => setShowModal(false)}
        profile={profile}
        onSave={(data) => {
          setProfile(data);
          localStorage.setItem(`profile_${user}`, JSON.stringify(data));
        }}
      />
    </div>
  );
}
























