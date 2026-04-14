import React, { useState } from "react";

const Form: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    let newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.feedback.trim()) {
      newErrors.feedback = "Feedback is required";
    }

    return newErrors;
  };

  // ✅ UPDATED PART
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setErrors({});

      try {
        const res = await fetch("http://localhost:5000/feedback", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const data = await res.json();
        console.log("Server Response:", data);

        setSuccess(true);
        setFormData({ name: "", email: "", feedback: "" });
      } catch (error) {
        console.error("Error:", error);
      }
    } else {
      setErrors(validationErrors);
      setSuccess(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h2>Feedback Form</h2>

      {success && (
        <p style={{ color: "green" }}>Form Submitted Successfully ✅</p>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.name}</p>
        </div>

        <div>
          <label>Email:</label><br />
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.email}</p>
        </div>

        <div>
          <label>Feedback:</label><br />
          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.feedback}</p>
        </div>

        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;