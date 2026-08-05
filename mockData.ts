import { Appointment, TestResult, DiagnosticTestItem, Specialist } from '../types';

export const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuBOjZh-MSgmiRlPyknHrj5jUoN4TfLJKG7MoBHvIG3dwz-Tjp6qIfG0SN5o1a31VFfLC5BF5_syb1PkXxzplZkF9zXh0NnevorBG7cOlPYR4oFc1NHYEF_ihWpyFjkb6RHI5woTxK14b_EGrKx51QHRTG56uDfOIM7vS-HWS29aLVaUskewy9gkuiZfE6DxcQMSSTI_Skg2PoaalhEwuWCrQufRzbe1pNetWnGPvTZb_L2WtO1FExWP";

export const HERO_BG_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuD2iWvwGB_UJVjR5stUI3BXtEazAGO0o6zNdZY1ydEDXZfnjRtOiAwKadjsLTtmz_tVNNrrSQy1FNESjOVlbAhn5gnikmkKjoLyIDKqm3TG1e-WTw3TDlryQSbDNidVJh8vVtqgJt5ZHWVUiebyruCfGJcmyEXBHCaP3BjKwUr6Wx_EG9cpG4-Y3xnbgNHvh9HHL5jGE3ztfVtTSmN4WdR-hx7Mvlztm9FK_iPgFp8yFYHf1KE5q1LW";

export const BENTO_MRI_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuByJAvpDNGE-qh268xD4vHVELdrAAmzKGI2hHVb0n27qrxz9fVoN9ERgoxF3QMxW4eLwAKWIo95EZtB6KBwfm_pbqBEUkD5bJToY0-tskR_Bvf0SV_J4SAAEt93lYatkKBSRaHb9wsHks6mNusmsReBO_lTB_NGf-dRwMiHiFW5BGW-K91A3zSWO-5xurlAJNAbR_aLHDxztZzsfwcmT0ELdSdtNc2KvgJf_rPSvwbpdDi-0_LhioFp";

export const WELLNESS_IMG_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuAsevciLkGeLrnjNAANAQKEQNuwxYz4d_XJvwXJytT3QnvXGVBeST-gVLtrvVCBCoRxi7nLAH4I_GU5ibEFQBRfYT3uNCFHjqiTnU3FnmWTWAxAoQ5gk903HdKJ-4TGnYz_iN-OVbuooDlQTCE_BzIrZK35Us_hlzyOXqzMaOO6gaAW_u9TgFXt57QKeLSHTo1qXyuhLW16HMXKM5x0sWAq1dx2G7fssJULErSWYuZSljwaB-z6htJ4";

export const ABOUT_MRI_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuCAga7m6ZCg0SPBr1ePu4O7T6s12-j8GzJxGK3vIzrGFTyfp2YyaOdCJWpk-eJIIkWnfjcSxQng8dJuQZwNLriCtd6BmB5aJglJJFa0FRbEg3KTLOtQRujLrLmOTi0cANA_XpTu-Ycgxm4L1_4vOgAmu1TUPS9YHFn9EntNmIKHXe3cslG49c0PsEsHkVDGozGmTtmGdpoz7qbhr_ZHy6fe2JMeM0XmkyGkKzyzvnYYMwnVHS-4dtup";

export const ABOUT_RADIOLOGIST_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuB6o-3giqV2ji3WSPmEUPVEEsragw6X9rL0Xkm1BVRb5X4eSpt-GHoH1MlJ3hEwUcCyz7BUK5p5zjcjUyu8DxQLIN8o5mwKwmnyWeUiUFkVxx2NigT5fwEHRN-VLk-GeNChk-4m5aMg9Oh6cBVpuUFKqnPpyOH9kBH2Y0zCW1__4Ww1m7WbXBNFiY3LM_r3FtwXK9mfT1RDcR7KQIZKyvs8w31il3Sr9EsnTcqTIPAbUiHyCTmu7Twz";

export const TEST_LAB_DECORATIVE_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuAvSxTLuSJ11-VlgzN8UHotxGYe5ruJIIden1SbTl66z88KqjKVe56zNJ-_VYJLiGrdpNGONIyHVzoxOuYPjQ891oPjAEXx47t-W_h80U53PAqlBh_8RLIs2kBSUzPMg73IdU3On0QY-NocAy6ftjhCTGYw9wmYWceJiqtzjJEBcrl88_6K2sDvMsFUvvouwVjEwSytMZRTf37kuSZmG724l7QelvWaMDDIu-36c-2scqY2x6gIaW46";

export const SPECIALISTS: Specialist[] = [
  {
    id: 'spec-1',
    name: 'Dr. Aris Vance',
    title: 'Neuroradiology Specialist',
    qualification: 'MD, DABR (Neuroradiology Fellowship, Johns Hopkins)',
    experience: '14+ Years Clinical Experience',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBj2114UBJYmeXWU0M--JtM12cNcGaNDQkda5V-iPtpdJrqTxBYFP07RsUeMaauq60L6r6O55FBFY3v2CWLMp3l-upeA_--XOjLhiGdTFUxLOmEeGsfYNBu83uLvEMJibWQ6enxz27_0azWiGSPLurG5eYgPXJ7RTxfW0upUE0lqxstdsqcIZR89KWMnqwbri9-MItRfoIvkxtxkkqR2TYuirlrgqKpQpCVJh5nrw2RaZVoXs3f-JkM',
    specialties: ['3.0T MRI Interpretation', 'Brain Tumor Staging', 'Spinal Cord Mapping']
  },
  {
    id: 'spec-2',
    name: 'Dr. Elena Rostova',
    title: 'Chief Pathologist',
    qualification: 'MD, FCAP (Molecular Diagnostics, Mayo Clinic)',
    experience: '18+ Years Clinical Experience',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLahvfe_9D8H9VGAsG_ijNRW559Jjrsd1Ygls6xdfeahig9Pjd8P0_oyfbhuRC7Fo_MUp7WdJQWAGHo7i9o7DRQ_qINHGv9Ayw98p9fbcl6YWwtbza0dagwkQWt1XznIS5vrkRfZauZj1U7-ep85BwHl58yRM_USnlujX7mCdfxMwcAnXfRBqAtWft9kZ9cTO56EP4_BkuWzpG94M3s7typyTvOjPk57kk8r9cETQ105HIX-rEpJjn',
    specialties: ['Histopathology', 'Biomarker Panel Assay', 'Oncology Profiling']
  },
  {
    id: 'spec-3',
    name: 'Dr. Marcus Chen',
    title: 'Cardiovascular Imaging Director',
    qualification: 'MD, FACC, FSCCT (Cleveland Clinic)',
    experience: '12+ Years Clinical Experience',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyvezq_tO5mib7LVKkDmugLb3kXe5mx6da-DR4Dm06dNAzk62-XobNIHS1OHsXVK7wouKKigqX7F5YqPpSCOpSZaBCxwnCrLYV7uVXcWsl2Nh1WcQGMKVYNiORvZ0V9S0aA6kUK1IeyY6ejJXWK_ONhl-Xfy-a7JceLkQjoJhDkT9LPE8ODHjHF0OBppvkgmLUl2_dHohoikLKpfhhtGb3rkd5NPupKO-q-Q1-4eRx5GqgkR6jm2Po',
    specialties: ['Coronary CT Angiography', 'Echocardiography', 'Cardiac MRI']
  }
];

export const DIAGNOSTIC_TESTS: DiagnosticTestItem[] = [
  {
    id: 'test-mri-brain',
    title: '3.0T MRI - Brain & Cervical Spine',
    category: 'Radiology',
    price: 450,
    originalPrice: 550,
    turnAroundTime: '24 Hours',
    fastingRequired: false,
    preparation: 'Remove all metal jewelry, wear comfortable non-metallic clothing. Fasting 4 hours prior if contrast is required.',
    description: 'High-field magnetic resonance imaging delivering sub-millimeter anatomical detail of the brain parenchyma, cranial nerves, and cervical spinal cord.'
  },
  {
    id: 'test-ct-chest',
    title: 'Ultra-Low Dose HRCT Chest Scan',
    category: 'Radiology',
    price: 320,
    turnAroundTime: '12 Hours',
    fastingRequired: false,
    preparation: 'No specialized prep needed. Wear clothing without metal fasteners or zippers.',
    description: 'Advanced 128-slice CT scan providing high-definition 3D imaging of pulmonary structures with minimal radiation dose exposure.'
  },
  {
    id: 'test-cbc',
    title: 'Complete Blood Count (CBC) with Differential',
    category: 'Pathology',
    price: 45,
    turnAroundTime: '4 Hours',
    sampleType: 'Venous Blood Sample',
    fastingRequired: false,
    preparation: 'Stay hydrated before sample collection. No mandatory fasting.',
    description: 'Evaluates overall health and detects a wide range of disorders, including anemia, infection, inflammation, and leukemia.'
  },
  {
    id: 'test-lipid-panel',
    title: 'Comprehensive Lipid & Metabolic Panel',
    category: 'Pathology',
    price: 85,
    originalPrice: 110,
    turnAroundTime: '8 Hours',
    sampleType: 'Blood (Serum)',
    fastingRequired: true,
    preparation: 'Strict 10 to 12-hour overnight fasting required. Water intake permitted.',
    description: 'Measures total cholesterol, HDL, LDL, triglycerides, fasting glucose, kidney and liver enzymes for cardiovascular risk assessment.'
  },
  {
    id: 'test-echo-doppler',
    title: 'Color Doppler Echocardiogram',
    category: 'Cardiology',
    price: 280,
    turnAroundTime: 'Same Day (Immediate Physician Sign-off)',
    fastingRequired: false,
    preparation: 'Wear a two-piece shirt or gown. No medications need to be withheld unless instructed.',
    description: 'Non-invasive ultrasound examination evaluating cardiac chamber dimensions, valvular regurgitation, ejection fraction, and hemodynamics.'
  },
  {
    id: 'test-executive-wellness',
    title: 'Executive Full-Body Diagnostics Package',
    category: 'Health Packages',
    price: 650,
    originalPrice: 890,
    turnAroundTime: '36 Hours',
    sampleType: 'Blood, Urine, ECG & MRI',
    fastingRequired: true,
    preparation: '10-hour overnight fasting required. Complete intake questionnaire sent via email prior to arrival.',
    description: 'All-inclusive preventive screening covering 85 blood parameters, Whole-Body MRI screening, ECG, Cardiac Doppler, and Vitamin profile.',
    includedTestsCount: 85
  },
  {
    id: 'test-thyroid-profile',
    title: 'Thyroid Super Panel (TSH, Free T3, Free T4, Anti-TPO)',
    category: 'Pathology',
    price: 95,
    turnAroundTime: '6 Hours',
    sampleType: 'Venous Blood',
    fastingRequired: false,
    preparation: 'Morning blood sample recommended. Avoid biotin supplements 48 hours before testing.',
    description: 'Comprehensive thyroid function screening to diagnose hypothyroidism, hyperthyroidism, and autoimmune thyroiditis.'
  },
  {
    id: 'test-ct-angiography',
    title: 'Coronary CT Angiography (CCTA)',
    category: 'Cardiology',
    price: 520,
    originalPrice: 650,
    turnAroundTime: '24 Hours',
    fastingRequired: true,
    preparation: 'Avoid caffeine and strenuous exercise 12 hours prior. Fasting 4 hours before procedure.',
    description: '3D non-invasive visualization of coronary arteries to detect plaque buildup and stenosis with highest diagnostic accuracy.'
  }
];

export const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    referenceNo: 'CP-984210',
    patientName: 'Sarah Jenkins',
    patientPhone: '+1 (555) 234-5678',
    patientEmail: 'sarah.jenkins@example.com',
    serviceName: '3.0T High-Resolution MRI - Brain & Cervical Spine',
    category: 'radiology',
    date: 'Thursday, October 24, 2024',
    timeSlot: '09:30 AM',
    location: 'ClinicPrecise Main Pavilion - Suite 400',
    status: 'Confirmed',
    prepInstructions: [
      'Fast for 4 hours prior to the scan if intravenous contrast is ordered.',
      'Wear comfortable, loose-fitting clothing without metal zippers, snaps, or underwires.',
      'Remove all jewelry, body piercings, metal hair pins, and hearing aids before entering the magnet room.',
      'Arrive 15 minutes prior to your scheduled time slot for initial intake and safety clearance screening.'
    ]
  }
];

export const DEFAULT_TEST_RESULTS: TestResult[] = [
  {
    id: 'res-cbc-01',
    testName: 'Complete Blood Count (CBC) with Automated Differential',
    category: 'Pathology Laboratory',
    date: 'October 18, 2024',
    patientName: 'Sarah Jenkins',
    patientAge: '34 Yrs',
    patientGender: 'Female',
    referenceNo: 'CP-984210',
    doctorName: 'Dr. Robert Vance, MD',
    labRefNo: 'LAB-8849-2024',
    status: 'Ready',
    metrics: [
      { parameter: 'Hemoglobin (Hb)', result: '11.2', unit: 'g/dL', normalRange: '12.0 - 15.5', status: 'Low' },
      { parameter: 'Red Blood Cells (RBC)', result: '4.10', unit: 'M/uL', normalRange: '3.90 - 5.20', status: 'Normal' },
      { parameter: 'White Blood Cells (WBC)', result: '6.80', unit: 'K/uL', normalRange: '4.50 - 11.00', status: 'Normal' },
      { parameter: 'Hematocrit (HCT)', result: '34.5', unit: '%', normalRange: '37.0 - 48.0', status: 'Low' },
      { parameter: 'Platelets Count', result: '245', unit: 'K/uL', normalRange: '150 - 450', status: 'Normal' },
      { parameter: 'Mean Corpuscular Volume (MCV)', result: '84.2', unit: 'fL', normalRange: '80.0 - 100.0', status: 'Normal' },
      { parameter: 'Mean Corpuscular Hemoglobin (MCH)', result: '27.3', unit: 'pg', normalRange: '27.0 - 33.0', status: 'Normal' },
      { parameter: 'Neutrophils %', result: '62.0', unit: '%', normalRange: '40.0 - 75.0', status: 'Normal' },
      { parameter: 'Lymphocytes %', result: '29.5', unit: '%', normalRange: '20.0 - 45.0', status: 'Normal' }
    ],
    pathologistNotes: 'Mild microcytic pattern noted with slightly diminished Hemoglobin and Hematocrit values. Clinical correlation with serum ferritin, total iron binding capacity (TIBC), and dietary history is recommended. Leukocyte and platelet counts remain within optimal reference parameters.'
  }
];
