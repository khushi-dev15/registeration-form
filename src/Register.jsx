import React, { useState } from "react";
import "./Register.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [errors, setErrors] = useState({});

  function generateCaptcha() {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    return { question: `${a} + ${b}`, answer: String(a + b) };
  }

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaAnswer("");
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, photo: "" }));
    } else {
      setErrors((prev) => ({ ...prev, photo: "Please upload a valid image file." }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required.";
    if (!email.includes("@")) newErrors.email = "Enter a valid email.";
    if (!mobile.match(/^[6-9]\d{9}$/))
      newErrors.mobile = "Enter a valid 10-digit mobile number.";
    if (!photo) newErrors.photo = "Upload your photo.";
    if (captchaAnswer !== captcha.answer)
      newErrors.captcha = "Incorrect captcha answer.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("✅ Registration Successful!");
      setName("");
      setEmail("");
      setMobile("");
      setPhoto(null);
      setPhotoPreview(null);
      refreshCaptcha();
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Registration Form</h2>

        {/* Name */}
        <label>Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
        />
        {errors.name && <p className="error">{errors.name}</p>}

        {/* Email */}
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        {errors.email && <p className="error">{errors.email}</p>}

        {/* Mobile */}
        <label>Mobile Number</label>
        <input
          type="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Enter your 10-digit mobile number"
        />
        {errors.mobile && <p className="error">{errors.mobile}</p>}

        {/* Photo */}
        <label>Upload Photo</label>
        <input type="file" accept="image/*" onChange={handlePhoto} />
        {photoPreview && <img src={photoPreview} alt="Preview" />}
        {errors.photo && <p className="error">{errors.photo}</p>}

        {/* Captcha */}
        <label>Captcha: {captcha.question} = ?</label>
        <div className="captcha-box">
          <input
            type="text"
            value={captchaAnswer}
            onChange={(e) => setCaptchaAnswer(e.target.value)}
            placeholder="Enter answer"
          />
          <button type="button" onClick={refreshCaptcha}>
            ↻
          </button>
        </div>
        {errors.captcha && <p className="error">{errors.captcha}</p>}

        <button type="submit" className="submit-btn">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
