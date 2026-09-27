// Common blood panel test types with typical adult reference ranges.
// These are general-population defaults for convenience only, not medical
// advice - actual reference ranges vary by lab, sex, age, and units.
export const defaultTestTypes = [
  // Lipid Panel
  { key: "total_cholesterol", name: "Total Cholesterol", unit: "mg/dL", category: "Lipid Panel", refLow: null, refHigh: "200" },
  { key: "ldl_cholesterol", name: "LDL Cholesterol", unit: "mg/dL", category: "Lipid Panel", refLow: null, refHigh: "100" },
  { key: "hdl_cholesterol", name: "HDL Cholesterol", unit: "mg/dL", category: "Lipid Panel", refLow: "40", refHigh: null },
  { key: "triglycerides", name: "Triglycerides", unit: "mg/dL", category: "Lipid Panel", refLow: null, refHigh: "150" },

  // Metabolic Panel
  { key: "glucose", name: "Glucose (Fasting)", unit: "mg/dL", category: "Metabolic Panel", refLow: "70", refHigh: "99" },
  { key: "hba1c", name: "Hemoglobin A1c", unit: "%", category: "Metabolic Panel", refLow: null, refHigh: "5.7" },
  { key: "creatinine", name: "Creatinine", unit: "mg/dL", category: "Metabolic Panel", refLow: "0.6", refHigh: "1.3" },
  { key: "egfr", name: "eGFR", unit: "mL/min/1.73m²", category: "Metabolic Panel", refLow: "90", refHigh: null },
  { key: "sodium", name: "Sodium", unit: "mmol/L", category: "Metabolic Panel", refLow: "135", refHigh: "145" },
  { key: "potassium", name: "Potassium", unit: "mmol/L", category: "Metabolic Panel", refLow: "3.5", refHigh: "5.0" },

  // Complete Blood Count
  { key: "wbc", name: "White Blood Cell Count", unit: "10^3/µL", category: "Complete Blood Count", refLow: "4.0", refHigh: "11.0" },
  { key: "rbc", name: "Red Blood Cell Count", unit: "10^6/µL", category: "Complete Blood Count", refLow: "4.2", refHigh: "5.9" },
  { key: "hemoglobin", name: "Hemoglobin", unit: "g/dL", category: "Complete Blood Count", refLow: "13.0", refHigh: "17.0" },
  { key: "hematocrit", name: "Hematocrit", unit: "%", category: "Complete Blood Count", refLow: "38.0", refHigh: "50.0" },
  { key: "platelets", name: "Platelet Count", unit: "10^3/µL", category: "Complete Blood Count", refLow: "150", refHigh: "450" },

  // Thyroid Panel
  { key: "tsh", name: "TSH", unit: "mIU/L", category: "Thyroid Panel", refLow: "0.4", refHigh: "4.0" },
  { key: "free_t4", name: "Free T4", unit: "ng/dL", category: "Thyroid Panel", refLow: "0.8", refHigh: "1.8" },

  // Vitamins & Minerals
  { key: "vitamin_d", name: "Vitamin D, 25-Hydroxy", unit: "ng/mL", category: "Vitamins & Minerals", refLow: "30", refHigh: "100" },
  { key: "vitamin_b12", name: "Vitamin B12", unit: "pg/mL", category: "Vitamins & Minerals", refLow: "200", refHigh: "900" },
  { key: "ferritin", name: "Ferritin", unit: "ng/mL", category: "Vitamins & Minerals", refLow: "20", refHigh: "250" },
] as const;
