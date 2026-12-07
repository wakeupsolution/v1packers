
"use client";

export default function EnquiryForm() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/send-enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send enquiry");
      }

      alert("Enquiry submitted successfully!");
      form.reset();
    } catch (error) {
      console.error("Enquiry error:", error);
      alert(error.message || "Something went wrong");
    }
  };

  return (
    <div
      id="contact"
      className="bg-white rounded-[24px] p-6 md:p-9 lg:p-10 shadow-2xl"
    >
      <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
        ✓ Free Moving Estimate
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-[#082D52] mt-5 tracking-tight">
        Get Your Moving Quote
      </h2>

      <p className="text-gray-500 text-sm mt-2">
        Tell us about your move. Our team will contact you.
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-7"
      >
        <div>
          <label className="form-label">Your Name *</label>
          <input
            type="text"
            name="name"
            required
            placeholder="Enter your name"
            className="form-input"
          />
        </div>

        <div>
          <label className="form-label">Mobile Number *</label>
          <input
            type="tel"
            name="phone"
            required
            pattern="[0-9]{10}"
            maxLength={10}
            placeholder="10-digit mobile"
            className="form-input"
          />
        </div>

        <div>
          <label className="form-label">Moving From *</label>
          <input
            type="text"
            name="moving_from"
            required
            placeholder="Area / City"
            className="form-input"
          />
        </div>

        <div>
          <label className="form-label">Moving To *</label>
          <input
            type="text"
            name="moving_to"
            required
            placeholder="Area / City"
            className="form-input"
          />
        </div>

        <div>
          <label className="form-label">Moving Type *</label>
          <select
            name="moving_type"
            required
            defaultValue=""
            className="form-input"
          >
            <option value="" disabled>Select service</option>
            <option>House Shifting</option>
            <option>Office Relocation</option>
            <option>Domestic Moving</option>
            <option>Bike Transportation</option>
            <option>Car Transportation</option>
          </select>
        </div>

        <div>
          <label className="form-label">Found Us Via</label>
          <select
            name="source"
            defaultValue=""
            className="form-input"
          >
            <option value="">Select</option>
            <option>Google</option>
            <option>Instagram</option>
            <option>Facebook</option>
            <option>Friends</option>
            <option>Other</option>
          </select>
        </div>

        <button
          type="submit"
          className="sm:col-span-2 bg-[#F37405] text-white py-4 rounded-full font-bold text-base hover:bg-[#082D52] transition duration-300 shadow-lg shadow-orange-100"
        >
          Get My Free Moving Quote →
        </button>
      </form>
    </div>
  );
}


