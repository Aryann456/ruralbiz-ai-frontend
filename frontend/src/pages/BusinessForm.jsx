import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    heading: "Tell Us About Your Business",
    name: "Your Name",
    location: "Business Location",
    businessType: "Business Type",
    experience: "Business Experience",
    skills: "Your Skills",
    investment: "Investment Amount",
    funding: "Funding Requirement",
    land: "Land Availability",
    equipment: "Equipment Details",
    saving: "Saving...",
    submit: "Submit Business Details",
    success: "Business details saved successfully!",
    error: "Unable to save business details. Check backend connection.",
    failed: "Something went wrong",
  },

  hi: {
    heading: "हमें अपने व्यवसाय के बारे में बताएं",
    name: "आपका नाम",
    location: "व्यवसाय का स्थान",
    businessType: "व्यवसाय का प्रकार",
    experience: "व्यवसाय का अनुभव",
    skills: "आपके कौशल",
    investment: "निवेश की राशि",
    funding: "वित्तीय सहायता की आवश्यकता",
    land: "भूमि की उपलब्धता",
    equipment: "उपकरणों का विवरण",
    saving: "सेव हो रहा है...",
    submit: "व्यवसाय का विवरण जमा करें",
    success: "व्यवसाय का विवरण सफलतापूर्वक सेव हो गया!",
    error: "विवरण सेव नहीं हो सका। बैकएंड कनेक्शन जांचें।",
    failed: "कुछ गलत हो गया",
  },

  gu: {
    heading: "અમને તમારા વ્યવસાય વિશે જણાવો",
    name: "તમારું નામ",
    location: "વ્યવસાયનું સ્થળ",
    businessType: "વ્યવસાયનો પ્રકાર",
    experience: "વ્યવસાયનો અનુભવ",
    skills: "તમારી કુશળતા",
    investment: "રોકાણની રકમ",
    funding: "નાણાકીય સહાયની જરૂરિયાત",
    land: "જમીનની ઉપલબ્ધતા",
    equipment: "સાધનોની વિગતો",
    saving: "સેવ થઈ રહ્યું છે...",
    submit: "વ્યવસાયની વિગતો સબમિટ કરો",
    success: "વ્યવસાયની વિગતો સફળતાપૂર્વક સેવ થઈ ગઈ!",
    error: "વિગતો સેવ થઈ શકી નથી. બેકએન્ડ કનેક્શન તપાસો.",
    failed: "કંઈક ખોટું થયું",
  },
};

function BusinessForm() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const lang = String(language).toLowerCase().split("-")[0];
  const copy = translations[lang] || translations.en;

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    businessType: "",
    experience: "",
    skills: "",
    investment: "",
    funding: "",
    land: "",
    equipment: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/business/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || copy.failed);
      }

      alert(copy.success);
      console.log("Backend response:", data);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error:", error);
      alert(copy.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="business-form-container">
      <h1>{copy.heading}</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder={copy.name}
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder={copy.location}
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="businessType"
          placeholder={copy.businessType}
          value={formData.businessType}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="experience"
          placeholder={copy.experience}
          value={formData.experience}
          onChange={handleChange}
        />

        <textarea
          name="skills"
          placeholder={copy.skills}
          value={formData.skills}
          onChange={handleChange}
        />

        <input
          type="number"
          name="investment"
          placeholder={copy.investment}
          value={formData.investment}
          onChange={handleChange}
        />

        <input
          type="text"
          name="funding"
          placeholder={copy.funding}
          value={formData.funding}
          onChange={handleChange}
        />

        <input
          type="text"
          name="land"
          placeholder={copy.land}
          value={formData.land}
          onChange={handleChange}
        />

        <input
          type="text"
          name="equipment"
          placeholder={copy.equipment}
          value={formData.equipment}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? copy.saving : copy.submit}
        </button>
      </form>
    </div>
  );
}

export default BusinessForm;