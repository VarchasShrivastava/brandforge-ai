import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  // Auth State

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("token")
  );

  const [authMode, setAuthMode] = useState("login");

  const [authData, setAuthData] = useState({
    email: "",
    password: "",
  });

  // Workspace State

  const [workspaces, setWorkspaces] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    niche: "",
    tone: "",
    audience: "",
  });

  // AI State

  const [generatedContent, setGeneratedContent] = useState("");

  const [generatedImage, setGeneratedImage] = useState("");

  const [aiForm, setAiForm] = useState({
    brand: "",
    platform: "",
    tone: "",
  });

  // Scheduling State

  const [scheduleDate, setScheduleDate] = useState("");

  const [scheduleTime, setScheduleTime] = useState("");

  const [scheduledPosts, setScheduledPosts] = useState([]);

  // Fetch Workspaces

  const fetchWorkspaces = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/workspaces"
      );

      if (Array.isArray(response.data)) {
        setWorkspaces(response.data);
      } else {
        setWorkspaces([]);
      }

    } catch (error) {

      console.log(error);

      setWorkspaces([]);
    }
  };

  useEffect(() => {

    if (isLoggedIn) {
      fetchWorkspaces();
    }

  }, [isLoggedIn]);

  // Auth Change

  const handleAuthChange = (e) => {

    setAuthData({
      ...authData,
      [e.target.name]: e.target.value,
    });
  };

  // Signup

  const handleSignup = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/signup",
        authData
      );

      alert("Signup successful");

      setAuthMode("login");

    } catch (error) {
      console.log(error);
    }
  };

  // Login

  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/login",
        authData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      setIsLoggedIn(true);

    } catch (error) {
      console.log(error);
    }
  };

  // Logout

  const logout = () => {

    localStorage.removeItem("token");

    setIsLoggedIn(false);
  };

  // Workspace Form Change

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // AI Form Change

  const handleAiChange = (e) => {

    setAiForm({
      ...aiForm,
      [e.target.name]: e.target.value,
    });
  };

  // Create Workspace

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/workspace",
        formData
      );

      fetchWorkspaces();

      setFormData({
        name: "",
        niche: "",
        tone: "",
        audience: "",
      });

    } catch (error) {
      console.log(error);
    }
  };

  // Generate AI Content

  const generateAIContent = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/generate",
        aiForm
      );

      setGeneratedContent(
        response.data.generated_content
      );

    } catch (error) {
      console.log(error);
    }
  };

  // Generate AI Image

  const generateImage = async () => {

    try {

      const response = await axios.get(
        `http://127.0.0.1:8000/generate-image?prompt=${aiForm.brand} ${aiForm.tone} social media poster`
      );

      setGeneratedImage(
        response.data.image_url
      );

    } catch (error) {
      console.log(error);
    }
  };

  // Schedule Post

  const schedulePost = () => {

    const newPost = {
      content: generatedContent,
      date: scheduleDate,
      time: scheduleTime,
    };

    setScheduledPosts([
      ...scheduledPosts,
      newPost,
    ]);

    alert("Post Scheduled!");
  };

  // AUTH SCREEN

  if (!isLoggedIn) {

    return (

      <div className="container mt-5">

        <div className="card p-5 shadow-sm">

          <h1 className="text-center mb-4">
            BrandForge AI
          </h1>

          <h3 className="text-center mb-4">
            {authMode === "login"
              ? "Login"
              : "Signup"}
          </h3>

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-3"
            value={authData.email}
            onChange={handleAuthChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            value={authData.password}
            onChange={handleAuthChange}
          />

          {authMode === "login" ? (

            <button
              className="btn btn-dark w-100"
              onClick={handleLogin}
            >
              Login
            </button>

          ) : (

            <button
              className="btn btn-primary w-100"
              onClick={handleSignup}
            >
              Signup
            </button>

          )}

          <button
            className="btn btn-link mt-3"
            onClick={() =>
              setAuthMode(
                authMode === "login"
                  ? "signup"
                  : "login"
              )
            }
          >
            {authMode === "login"
              ? "Create Account"
              : "Already have an account?"}
          </button>

        </div>

      </div>
    );
  }

  // DASHBOARD

  return (

    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h1 className="text-primary">
          BrandForge AI
        </h1>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      {/* Workspace Form */}

      <div className="card p-4 mb-4 shadow-sm">

        <h3 className="text-center mb-4">
          Create Workspace
        </h3>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Workspace Name"
            className="form-control mb-3"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="niche"
            placeholder="Niche"
            className="form-control mb-3"
            value={formData.niche}
            onChange={handleChange}
          />

          <input
            type="text"
            name="tone"
            placeholder="Tone"
            className="form-control mb-3"
            value={formData.tone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="audience"
            placeholder="Audience"
            className="form-control mb-3"
            value={formData.audience}
            onChange={handleChange}
          />

          <button className="btn btn-primary w-100">
            Create Workspace
          </button>

        </form>

      </div>

      {/* AI Generator */}

      <div className="card p-4 mb-4 shadow-sm">

        <h3 className="mb-4 text-center">
          AI Content Generator
        </h3>

        <input
          type="text"
          name="brand"
          placeholder="Brand Name"
          className="form-control mb-3"
          value={aiForm.brand}
          onChange={handleAiChange}
        />

        <select
          name="platform"
          className="form-control mb-3"
          value={aiForm.platform}
          onChange={handleAiChange}
        >
          <option value="">
            Select Platform
          </option>

          <option value="Instagram">
            Instagram
          </option>

          <option value="LinkedIn">
            LinkedIn
          </option>

          <option value="Twitter/X">
            Twitter/X
          </option>

        </select>

        <select
          name="tone"
          className="form-control mb-3"
          value={aiForm.tone}
          onChange={handleAiChange}
        >
          <option value="">
            Select Tone
          </option>

          <option value="Professional">
            Professional
          </option>

          <option value="Motivational">
            Motivational
          </option>

          <option value="Funny">
            Funny
          </option>

        </select>

        <div className="d-flex">

          <button
            className="btn btn-dark w-100"
            onClick={generateAIContent}
          >
            Generate AI Content
          </button>

          <button
            className="btn btn-success ms-2 w-100"
            onClick={generateImage}
          >
            Generate Image
          </button>

        </div>

        {/* Generated Content */}

        {generatedContent && (

          <div className="mt-4 p-4 border rounded">

            <h4 className="mb-4 text-center">
              Generated Content
            </h4>

            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit",
              }}
            >
              {generatedContent}
            </pre>

          </div>
        )}

        {/* Generated Image */}

        {generatedImage && (

          <div className="mt-4 text-center d-flex flex-column align-items-center">

            <h4 className="mb-3">
              Generated Image
            </h4>

            <img
              src={generatedImage}
              alt="AI Generated"
              className="rounded shadow"
              style={{
                width: "300px",
                height: "300px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />

          </div>
        )}

      </div>

      {/* Scheduling UI */}

      <div className="card p-4 mb-4 shadow-sm">

        <h3 className="mb-4 text-center">
          Schedule Post
        </h3>

        <input
          type="date"
          className="form-control mb-3"
          value={scheduleDate}
          onChange={(e) =>
            setScheduleDate(e.target.value)
          }
        />

        <input
          type="time"
          className="form-control mb-3"
          value={scheduleTime}
          onChange={(e) =>
            setScheduleTime(e.target.value)
          }
        />

        <button
          className="btn btn-warning w-100"
          onClick={schedulePost}
        >
          Schedule Content
        </button>

      </div>

      {/* Scheduled Posts */}

      <div className="card p-4 mb-4 shadow-sm">

        <h3 className="mb-4 text-center">
          Scheduled Posts
        </h3>

        {scheduledPosts.map((post, index) => (

          <div
            key={index}
            className="border rounded p-3 mb-3"
          >

            <p>
              <strong>Date:</strong>{" "}
              {post.date}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {post.time}
            </p>

            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit",
              }}
            >
              {post.content}
            </pre>

          </div>

        ))}

      </div>

      {/* Workspace List */}

      <div className="row">

        {Array.isArray(workspaces) &&
          workspaces.map((workspace, index) => (

            <div
              className="col-md-4 mb-4"
              key={index}
            >

              <div className="card p-3 h-100 shadow-sm">

                <h4>
                  {workspace.name}
                </h4>

                <p>
                  <strong>Niche:</strong>{" "}
                  {workspace.niche}
                </p>

                <p>
                  <strong>Tone:</strong>{" "}
                  {workspace.tone}
                </p>

                <p>
                  <strong>Audience:</strong>{" "}
                  {workspace.audience}
                </p>

              </div>

            </div>

        ))}

      </div>

    </div>
  );
}

export default App;