import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    badge: "FINANCIAL PLANNING",
    heading: "Your Financial Plan",
    intro: "A financial structure based on your business assessment.",
    download: "Download Financial Report PDF",
    investment: "Your Investment",
    available: "Available capital",
    funding: "Funding Required",
    additional: "Additional funding",
    total: "Total Capital",
    estimatedCapital: "Estimated business capital",
    feasibility: "Business Feasibility Score",
    strong: "Strong initial readiness",
    moderate: "Moderate initial readiness",
    more: "More business planning required",
    scoreNote: "Indicative prototype score, not a guarantee of business success or loan approval.",
    information: "Business Information",
    name: "Business Name",
    type: "Business Type",
    location: "Location",
    land: "Land Available",
    equipment: "Equipment Available",
    notProvided: "Not provided",
    allocation: "Working Capital Allocation",
    allocationIntro: "Divide your requested funding between stock, business setup and operating reserves.",
    stock: "Stock & Raw Materials",
    stockDesc: "Inventory and essential materials.",
    setup: "Business Setup",
    setupDesc: "Infrastructure, equipment and setup.",
    buffer: "Operating Buffer",
    bufferDesc: "Transportation and operating reserves.",
    percent: "% of funding",
    totalAllocation: "Total Allocation",
    allocationError: "Allocation must total exactly 100%.",
    allocationSuccess: "Allocation successfully calculated.",
    fundingAmount: "Funding Amount",
    loan: "Loan Repayment Settings",
    loanIntro: "Change these values to explore different repayment scenarios. The schedule updates automatically.",
    rate: "Annual Interest Rate (%)",
    tenure: "Loan Tenure (Years)",
    moratorium: "Moratorium (Months)",
    principal: "Loan principal",
    loanError: "Enter a valid interest rate, tenure and moratorium.",
    installment: "Quarterly Installment",
    totalInterest: "Total Interest",
    totalRepayment: "Total Repayment",
    schedule: "Quarterly Repayment Schedule",
    scheduleNote: "The schedule uses equal quarterly installments on a reducing balance. Moratorium interest is estimated separately and is not added to the loan principal.",
    quarter: "Quarter",
    opening: "Opening Balance",
    principalCol: "Principal",
    interest: "Interest",
    installmentCol: "Installment",
    closing: "Closing Balance",
    moratoriumInterest: "Estimated moratorium interest",
    moratoriumNote: "This amount is shown separately and is not included in the repayment totals above.",
    fundingNote: "Enter a funding amount in your business assessment to generate the repayment schedule.",
    monthly: "Illustrative Monthly Projection",
    revenue: "Estimated Revenue",
    expenses: "Estimated Expenses",
    balance: "Estimated Balance",
    projectionNote: "These revenue and expense figures are illustrative prototype assumptions, not verified business forecasts.",
    schemes: "Explore Government Schemes →",
    back: "← Back to Recommendations",
  },

  hi: {
    badge: "वित्तीय योजना",
    heading: "आपकी वित्तीय योजना",
    intro: "आपके व्यवसाय मूल्यांकन पर आधारित वित्तीय संरचना।",
    download: "वित्तीय रिपोर्ट PDF डाउनलोड करें",
    investment: "आपका निवेश",
    available: "उपलब्ध पूँजी",
    funding: "आवश्यक वित्तीय सहायता",
    additional: "अतिरिक्त वित्तपोषण",
    total: "कुल पूँजी",
    estimatedCapital: "अनुमानित व्यवसाय पूँजी",
    feasibility: "व्यवसाय व्यवहार्यता स्कोर",
    strong: "शुरुआती तैयारी मजबूत है",
    moderate: "शुरुआती तैयारी मध्यम है",
    more: "और व्यावसायिक योजना की आवश्यकता है",
    scoreNote: "यह प्रोटोटाइप का अनुमानित स्कोर है, व्यवसाय की सफलता या ऋण स्वीकृति की गारंटी नहीं।",
    information: "व्यवसाय की जानकारी",
    name: "व्यवसाय का नाम",
    type: "व्यवसाय का प्रकार",
    location: "स्थान",
    land: "उपलब्ध भूमि",
    equipment: "उपलब्ध उपकरण",
    notProvided: "जानकारी उपलब्ध नहीं",
    allocation: "कार्यशील पूँजी का आवंटन",
    allocationIntro: "अपनी माँगी गई वित्तीय सहायता को स्टॉक, व्यवसाय की स्थापना और संचालन के लिए बाँटें।",
    stock: "स्टॉक और कच्चा माल",
    stockDesc: "इन्वेंटरी और आवश्यक सामग्री।",
    setup: "व्यवसाय की स्थापना",
    setupDesc: "बुनियादी ढाँचा, उपकरण और स्थापना।",
    buffer: "संचालन के लिए आरक्षित राशि",
    bufferDesc: "परिवहन और संचालन के लिए आरक्षित धन।",
    percent: "% वित्तीय सहायता का",
    totalAllocation: "कुल आवंटन",
    allocationError: "कुल आवंटन ठीक 100% होना चाहिए।",
    allocationSuccess: "आवंटन की गणना सफलतापूर्वक हो गई।",
    fundingAmount: "वित्तीय सहायता की राशि",
    loan: "ऋण पुनर्भुगतान सेटिंग",
    loanIntro: "अलग-अलग पुनर्भुगतान विकल्प देखने के लिए ये मान बदलें। समय-सारणी अपने आप अपडेट होगी।",
    rate: "वार्षिक ब्याज दर (%)",
    tenure: "ऋण अवधि (वर्ष)",
    moratorium: "भुगतान स्थगन (महीने)",
    principal: "ऋण की मूल राशि",
    loanError: "मान्य ब्याज दर, ऋण अवधि और भुगतान स्थगन अवधि दर्ज करें।",
    installment: "त्रैमासिक किस्त",
    totalInterest: "कुल ब्याज",
    totalRepayment: "कुल पुनर्भुगतान",
    schedule: "त्रैमासिक पुनर्भुगतान तालिका",
    scheduleNote: "इस तालिका में घटती शेष राशि के आधार पर समान त्रैमासिक किस्तें हैं। स्थगन अवधि का ब्याज अलग से अनुमानित है और मूल ऋण में नहीं जोड़ा गया है।",
    quarter: "तिमाही",
    opening: "प्रारंभिक शेष",
    principalCol: "मूलधन",
    interest: "ब्याज",
    installmentCol: "किस्त",
    closing: "अंतिम शेष",
    moratoriumInterest: "स्थगन अवधि का अनुमानित ब्याज",
    moratoriumNote: "यह राशि अलग से दिखाई गई है और ऊपर दिए गए कुल पुनर्भुगतान में शामिल नहीं है।",
    fundingNote: "पुनर्भुगतान तालिका बनाने के लिए व्यवसाय मूल्यांकन में वित्तीय सहायता की राशि दर्ज करें।",
    monthly: "अनुमानित मासिक प्रक्षेपण",
    revenue: "अनुमानित राजस्व",
    expenses: "अनुमानित खर्च",
    balance: "अनुमानित शेष राशि",
    projectionNote: "राजस्व और खर्च के ये आँकड़े प्रोटोटाइप की अनुमानित मान्यताओं पर आधारित हैं, सत्यापित व्यावसायिक पूर्वानुमान नहीं हैं।",
    schemes: "सरकारी योजनाएँ देखें →",
    back: "← व्यवसाय सुझावों पर वापस जाएँ",
  },

  gu: {
    badge: "નાણાકીય આયોજન",
    heading: "તમારી નાણાકીય યોજના",
    intro: "તમારા વ્યવસાય મૂલ્યાંકન પર આધારિત નાણાકીય માળખું.",
    download: "નાણાકીય અહેવાલ PDF ડાઉનલોડ કરો",
    investment: "તમારું રોકાણ",
    available: "ઉપલબ્ધ મૂડી",
    funding: "જરૂરી નાણાકીય સહાય",
    additional: "વધારાનું ભંડોળ",
    total: "કુલ મૂડી",
    estimatedCapital: "અંદાજિત વ્યવસાય મૂડી",
    feasibility: "વ્યવસાયની વ્યવહાર્યતાનો સ્કોર",
    strong: "શરૂઆતની તૈયારી મજબૂત છે",
    moderate: "શરૂઆતની તૈયારી મધ્યમ છે",
    more: "વધુ વ્યવસાય આયોજન જરૂરી છે",
    scoreNote: "આ પ્રોટોટાઇપનો અંદાજિત સ્કોર છે, વ્યવસાયની સફળતા કે લોન મંજૂરીની ખાતરી નથી.",
    information: "વ્યવસાયની માહિતી",
    name: "વ્યવસાયનું નામ",
    type: "વ્યવસાયનો પ્રકાર",
    location: "સ્થળ",
    land: "ઉપલબ્ધ જમીન",
    equipment: "ઉપલબ્ધ સાધનો",
    notProvided: "માહિતી ઉપલબ્ધ નથી",
    allocation: "કાર્યકારી મૂડીની ફાળવણી",
    allocationIntro: "માગેલું ભંડોળ સ્ટોક, વ્યવસાયની સ્થાપના અને સંચાલન માટે વહેંચો.",
    stock: "સ્ટોક અને કાચો માલ",
    stockDesc: "ઇન્વેન્ટરી અને જરૂરી સામગ્રી.",
    setup: "વ્યવસાયની સ્થાપના",
    setupDesc: "માળખાકીય સુવિધા, સાધનો અને સ્થાપના.",
    buffer: "સંચાલન માટે અનામત રકમ",
    bufferDesc: "પરિવહન અને સંચાલન માટે અનામત ભંડોળ.",
    percent: "% ભંડોળમાંથી",
    totalAllocation: "કુલ ફાળવણી",
    allocationError: "કુલ ફાળવણી બરાબર 100% હોવી જોઈએ.",
    allocationSuccess: "ફાળવણીની ગણતરી સફળતાપૂર્વક થઈ ગઈ.",
    fundingAmount: "ભંડોળની રકમ",
    loan: "લોન ચુકવણીની સેટિંગ્સ",
    loanIntro: "જુદી જુદી ચુકવણીની સ્થિતિ જોવા આ મૂલ્યો બદલો. સમયપત્રક આપમેળે અપડેટ થશે.",
    rate: "વાર્ષિક વ્યાજ દર (%)",
    tenure: "લોનની મુદત (વર્ષ)",
    moratorium: "ચુકવણી સ્થગન (મહિના)",
    principal: "લોનની મૂળ રકમ",
    loanError: "માન્ય વ્યાજ દર, મુદત અને સ્થગન સમયગાળો દાખલ કરો.",
    installment: "ત્રિમાસિક હપ્તો",
    totalInterest: "કુલ વ્યાજ",
    totalRepayment: "કુલ ચુકવણી",
    schedule: "ત્રિમાસિક ચુકવણીનું સમયપત્રક",
    scheduleNote: "આ સમયપત્રકમાં ઘટતી બાકી રકમ પર સમાન ત્રિમાસિક હપ્તા છે. સ્થગન સમયગાળાનું વ્યાજ અલગથી ગણવામાં આવે છે અને લોનની મૂળ રકમમાં ઉમેરાતું નથી.",
    quarter: "ત્રિમાસિક ગાળો",
    opening: "શરૂઆતની બાકી રકમ",
    principalCol: "મૂળ રકમ",
    interest: "વ્યાજ",
    installmentCol: "હપ્તો",
    closing: "અંતિમ બાકી રકમ",
    moratoriumInterest: "સ્થગન સમયગાળાનું અંદાજિત વ્યાજ",
    moratoriumNote: "આ રકમ અલગથી દર્શાવવામાં આવી છે અને ઉપરની કુલ ચુકવણીમાં સામેલ નથી.",
    fundingNote: "ચુકવણીનું સમયપત્રક બનાવવા વ્યવસાય મૂલ્યાંકનમાં ભંડોળની રકમ દાખલ કરો.",
    monthly: "અંદાજિત માસિક પ્રક્ષેપણ",
    revenue: "અંદાજિત આવક",
    expenses: "અંદાજિત ખર્ચ",
    balance: "અંદાજિત બાકી રકમ",
    projectionNote: "આવક અને ખર્ચના આ આંકડા પ્રોટોટાઇપની ધારણાઓ પર આધારિત છે, ચકાસેલા વ્યવસાયિક અંદાજ નથી.",
    schemes: "સરકારી યોજનાઓ જુઓ →",
    back: "← વ્યવસાય સૂચનો પર પાછા જાઓ",
  },
};

function FinancialPlan() {
  const { language } = useLanguage();
  const lang = String(language).toLowerCase().split("-")[0];
  const t = translations[lang] || translations.en;

  const [businessData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("businessData")) || {};
    } catch {
      return {};
    }
  });

  const investment = Number(businessData.investment) || 0;
  const funding = Number(businessData.funding) || 0;
  const totalCapital = investment + funding;
  const feasibilityScore = Number(businessData.feasibilityScore) || 0;

  const [allocation, setAllocation] = useState({
    stock: 50,
    setup: 30,
    buffer: 20,
  });

  const [loanSettings, setLoanSettings] = useState({
    interestRate: 6.5,
    tenureYears: 3,
    moratoriumMonths: 3,
  });

  const allocationTotal =
    Number(allocation.stock) +
    Number(allocation.setup) +
    Number(allocation.buffer);

  const validAllocation = allocationTotal === 100;

  function handleAllocationChange(event) {
    const { name, value } = event.target;
    setAllocation((prev) => ({
      ...prev,
      [name]: value === "" ? "" : Number(value),
    }));
  }

  function handleLoanChange(event) {
    const { name, value } = event.target;
    setLoanSettings((prev) => ({
      ...prev,
      [name]: value === "" ? "" : Number(value),
    }));
  }

  function formatCurrency(value) {
    return Math.round(Number(value) || 0).toLocaleString("en-IN");
  }

  const stockAmount = validAllocation
    ? Math.round(funding * Number(allocation.stock) / 100)
    : 0;

  const setupAmount = validAllocation
    ? Math.round(funding * Number(allocation.setup) / 100)
    : 0;

  const bufferAmount = validAllocation
    ? funding - stockAmount - setupAmount
    : 0;

  const estimatedRevenue = Math.round(totalCapital * 0.35);
  const estimatedMonthlyExpense = Math.round(totalCapital * 0.18);
  const estimatedProfit = estimatedRevenue - estimatedMonthlyExpense;

  const validLoanSettings =
    loanSettings.interestRate !== "" &&
    Number.isFinite(Number(loanSettings.interestRate)) &&
    loanSettings.interestRate >= 0 &&
    loanSettings.interestRate <= 100 &&
    Number.isInteger(Number(loanSettings.tenureYears)) &&
    loanSettings.tenureYears >= 1 &&
    loanSettings.tenureYears <= 20 &&
    loanSettings.moratoriumMonths !== "" &&
    Number.isInteger(Number(loanSettings.moratoriumMonths)) &&
    loanSettings.moratoriumMonths >= 0 &&
    loanSettings.moratoriumMonths <= 24;

  const quarterlySchedule = [];
  const numberOfQuarters = Number(loanSettings.tenureYears) * 4;
  const quarterlyRate = Number(loanSettings.interestRate) / 400;

  const moratoriumInterest =
    funding *
    (Number(loanSettings.interestRate) / 100) *
    (Number(loanSettings.moratoriumMonths) / 12);

  const quarterlyPayment =
    funding > 0 && validLoanSettings
      ? quarterlyRate === 0
        ? funding / numberOfQuarters
        : funding * quarterlyRate *
          Math.pow(1 + quarterlyRate, numberOfQuarters) /
          (Math.pow(1 + quarterlyRate, numberOfQuarters) - 1)
      : 0;

  let outstandingBalance = funding;

  if (funding > 0 && validLoanSettings) {
    for (let quarter = 1; quarter <= numberOfQuarters; quarter++) {
      const openingBalance = outstandingBalance;
      const interest = openingBalance * quarterlyRate;
      const principal = Math.min(
        openingBalance,
        Math.max(0, quarterlyPayment - interest)
      );
      const installment = principal + interest;

      outstandingBalance = Math.max(0, openingBalance - principal);

      quarterlySchedule.push({
        quarter,
        openingBalance,
        principal,
        interest,
        installment,
        closingBalance: outstandingBalance,
      });
    }
  }

  const totalRepayment = quarterlySchedule.reduce(
    (sum, item) => sum + item.installment, 0
  );

  const totalInterest = validLoanSettings
    ? totalRepayment - funding
    : 0;

  useEffect(() => {
    if (!validAllocation || !validLoanSettings || totalCapital <= 0) {
      localStorage.removeItem("financialPlan");
      return;
    }

    const financialPlanData = {
      investment,
      funding,
      totalCapital,
      feasibilityScore,
      allocation: {
        stock: Number(allocation.stock),
        setup: Number(allocation.setup),
        buffer: Number(allocation.buffer),
      },
      allocationAmounts: {
        stock: stockAmount,
        setup: setupAmount,
        buffer: bufferAmount,
      },
      loanSettings,
      quarterlySchedule,
      totalRepayment,
      totalInterest,
      estimatedRevenue,
      estimatedMonthlyExpense,
      estimatedProfit,
      generatedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "financialPlan",
      JSON.stringify(financialPlanData)
    );
  }, [
    investment,
    funding,
    totalCapital,
    feasibilityScore,
    allocation,
    validAllocation,
    loanSettings,
    validLoanSettings,
    stockAmount,
    setupAmount,
    bufferAmount,
    estimatedRevenue,
    estimatedMonthlyExpense,
    estimatedProfit,
    totalRepayment,
    totalInterest,
  ]);

  function downloadPDF() {
    window.print();
  }

  const infoItems = [
    {
      label: t.name,
      value: businessData.businessName || businessData.name,
    },
    { label: t.type, value: businessData.businessType },
    { label: t.location, value: businessData.location },
    { label: t.land, value: businessData.land },
    { label: t.equipment, value: businessData.equipment },
  ];

  const allocationItems = [
    { name: "stock", title: t.stock, desc: t.stockDesc, amount: stockAmount },
    { name: "setup", title: t.setup, desc: t.setupDesc, amount: setupAmount },
    { name: "buffer", title: t.buffer, desc: t.bufferDesc, amount: bufferAmount },
  ];

  return (
    <div className="financial-page">
      <div className="financial-header">
        <p className="dashboard-label">{t.badge}</p>
        <h1>{t.heading}</h1>
        <p>{t.intro}</p>

        <button
          type="button"
          className="primary-button"
          onClick={downloadPDF}
        >
          {t.download}
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="financial-summary">
        <div className="financial-card">
          <span>{t.investment}</span>
          <h2>₹{formatCurrency(investment)}</h2>
          <p>{t.available}</p>
        </div>

        <div className="financial-card">
          <span>{t.funding}</span>
          <h2>₹{formatCurrency(funding)}</h2>
          <p>{t.additional}</p>
        </div>

        <div className="financial-card">
          <span>{t.total}</span>
          <h2>₹{formatCurrency(totalCapital)}</h2>
          <p>{t.estimatedCapital}</p>
        </div>
      </div>

      {/* FEASIBILITY SCORE */}
      <div className="financial-section">
        <h2>{t.feasibility}</h2>

        <div className="overview-card">
          <div className="overview-icon green">📊</div>
          <h3>{feasibilityScore}/100</h3>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${feasibilityScore}%` }}
            />
          </div>

          <p>
            {feasibilityScore >= 75
              ? t.strong
              : feasibilityScore >= 50
              ? t.moderate
              : t.more}
          </p>
          <small>{t.scoreNote}</small>
        </div>
      </div>

      {/* BUSINESS INFORMATION */}
      <div className="financial-section">
        <h2>{t.information}</h2>

        <div className="financial-info-grid">
          {infoItems.map((item) => (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value || t.notProvided}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* WORKING CAPITAL ALLOCATION */}
      <div className="financial-section">
        <h2>{t.allocation}</h2>
        <p className="financial-description">{t.allocationIntro}</p>

        <div className="expense-list">
          {allocationItems.map((item) => (
            <div className="expense-row" key={item.name}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
                <input
                  type="number"
                  name={item.name}
                  aria-label={item.title}
                  min="0"
                  max="100"
                  value={allocation[item.name]}
                  onChange={handleAllocationChange}
                />
                <span>{t.percent}</span>
              </div>
              <strong>₹{formatCurrency(item.amount)}</strong>
            </div>
          ))}
        </div>

        <div className="financial-card">
          <h3>{t.totalAllocation}: {allocationTotal}%</h3>

          {!validAllocation ? (
            <p style={{ color: "red" }}>{t.allocationError}</p>
          ) : (
            <p style={{ color: "green" }}>{t.allocationSuccess}</p>
          )}

          <strong>{t.fundingAmount}: ₹{formatCurrency(funding)}</strong>
        </div>
      </div>

      {/* LOAN SETTINGS */}
      <div className="financial-section">
        <h2>{t.loan}</h2>
        <p className="financial-description">{t.loanIntro}</p>

        <div className="financial-info-grid">
          <div>
            <label>{t.rate}</label>
            <input
              type="number"
              name="interestRate"
              min="0"
              max="100"
              step="0.1"
              value={loanSettings.interestRate}
              onChange={handleLoanChange}
            />
          </div>

          <div>
            <label>{t.tenure}</label>
            <input
              type="number"
              name="tenureYears"
              min="1"
              max="20"
              step="1"
              value={loanSettings.tenureYears}
              onChange={handleLoanChange}
            />
          </div>

          <div>
            <label>{t.moratorium}</label>
            <input
              type="number"
              name="moratoriumMonths"
              min="0"
              max="24"
              step="1"
              value={loanSettings.moratoriumMonths}
              onChange={handleLoanChange}
            />
          </div>
        </div>

        <p className="financial-description">
          {t.principal}: ₹{formatCurrency(funding)}
        </p>

        {!validLoanSettings && (
          <p style={{ color: "red" }}>{t.loanError}</p>
        )}

        {validLoanSettings && (
          <div className="financial-summary">
            <div className="financial-card">
              <span>{t.installment}</span>
              <h2>₹{formatCurrency(quarterlyPayment)}</h2>
            </div>

            <div className="financial-card">
              <span>{t.totalInterest}</span>
              <h2>₹{formatCurrency(totalInterest)}</h2>
            </div>

            <div className="financial-card">
              <span>{t.totalRepayment}</span>
              <h2>₹{formatCurrency(totalRepayment)}</h2>
            </div>
          </div>
        )}

        {validLoanSettings && funding > 0 && (
          <>
            <h3>{t.schedule}</h3>
            <p className="financial-description">{t.scheduleNote}</p>

            <div style={{ overflowX: "auto" }}>
              <table className="repayment-table">
                <thead>
                  <tr>
                    <th>{t.quarter}</th>
                    <th>{t.opening}</th>
                    <th>{t.principalCol}</th>
                    <th>{t.interest}</th>
                    <th>{t.installmentCol}</th>
                    <th>{t.closing}</th>
                  </tr>
                </thead>

                <tbody>
                  {quarterlySchedule.map((item) => (
                    <tr key={item.quarter}>
                      <td>{item.quarter}</td>
                      <td>₹{formatCurrency(item.openingBalance)}</td>
                      <td>₹{formatCurrency(item.principal)}</td>
                      <td>₹{formatCurrency(item.interest)}</td>
                      <td>₹{formatCurrency(item.installment)}</td>
                      <td>₹{formatCurrency(item.closingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="financial-card">
              <p>
                {t.moratoriumInterest}:{" "}
                <strong>₹{formatCurrency(moratoriumInterest)}</strong>
              </p>
              <p>{t.moratoriumNote}</p>
            </div>
          </>
        )}

        {funding <= 0 && <p>{t.fundingNote}</p>}
      </div>

      {/* MONTHLY PROJECTION */}
      <div className="financial-section">
        <h2>{t.monthly}</h2>

        <div className="projection-grid">
          <div className="projection-card">
            <span>{t.revenue}</span>
            <h3>₹{formatCurrency(estimatedRevenue)}</h3>
          </div>

          <div className="projection-card">
            <span>{t.expenses}</span>
            <h3>₹{formatCurrency(estimatedMonthlyExpense)}</h3>
          </div>

          <div className="projection-card">
            <span>{t.balance}</span>
            <h3>₹{formatCurrency(estimatedProfit)}</h3>
          </div>
        </div>

        <p className="financial-description">{t.projectionNote}</p>
      </div>

      {/* ACTIONS */}
      <div className="financial-actions">
        <Link to="/government-schemes" className="primary-button">
          {t.schemes}
        </Link>

        <Link to="/recommendation" className="back-dashboard">
          {t.back}
        </Link>
      </div>
    </div>
  );
}

export default FinancialPlan;