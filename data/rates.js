/* ==========================================================================
   SINGLE SOURCE OF TRUTH FOR ALL CLINIC RATES
   --------------------------------------------------------------------------
   - Keep EVERY service price in the single `price` field below so English,
     Marathi, and Hindi ALWAYS display the exact same amount.
   - All values below are realistic SAMPLE rates for the demo preview.
     Replace them with actual clinic rates before publishing.
   - Update `lastUpdated` (YYYY-MM-DD) whenever you edit any charge.
   ========================================================================== */

window.CLINIC_RATES = {
  lastUpdated: "2026-12-26",

  categories: [
    {
      id: "consultation",
      title: {
        en: "Consultation",
        mr: "सल्लामसलत (तपासणी)",
        hi: "परामर्श (जाँच)"
      },
      items: [
        {
          id: "consult-first",
          price: 500,
          name: {
            en: "First OPD Consultation",
            mr: "प्रथम बाह्यरुग्ण तपासणी व सल्ला",
            hi: "प्रथम ओपीडी परामर्श एवं जाँच"
          },
          notes: {
            en: "Includes: history taking, vitals (BP, pulse, temperature, SpO2) & clinical examination. Excludes: medicines, procedures, and lab tests.",
            mr: "समाविष्ट: लक्षणांची नोंद, प्राथमिक मोजमाप (रक्तदाब, नाडी, तापमान, SpO2) व वैद्यकीय तपासणी. वगळलेले: औषधे, उपचार प्रक्रिया व प्रयोगशाळा चाचण्या.",
            hi: "शामिल: बीमारी का विवरण, वाइटल्स (बीपी, पल्स, तापमान, SpO2) व नैदानिक जाँच। शामिल नहीं: दवाइयाँ, प्रक्रियाएँ और लैब जाँच।"
          }
        },
        {
          id: "consult-followup",
          price: 300,
          name: {
            en: "Follow-up Consultation (within 7 days)",
            mr: "पुढील तपासणी (७ दिवसांच्या आत)",
            hi: "फ़ॉलो-अप परामर्श (7 दिनों के भीतर)"
          },
          notes: {
            en: "Includes: review of prescribed treatment and report check for the same illness. Excludes: new unrelated complaints and fresh tests.",
            mr: "समाविष्ट: त्याच आजारासाठी दिलेल्या उपचारांचा व अहवालांचा आढावा. वगळलेले: नवीन वेगळ्या तक्रारी आणि नवीन चाचण्या.",
            hi: "शामिल: उसी बीमारी के लिए दिए गए उपचार और रिपोर्ट की समीक्षा। शामिल नहीं: नई अलग समस्याएँ और नई जाँच।"
          }
        },
        {
          id: "consult-senior",
          price: 400,
          name: {
            en: "Senior Citizen Consultation (60+ years)",
            mr: "ज्येष्ठ नागरिक तपासणी (६०+ वर्षे)",
            hi: "वरिष्ठ नागरिक परामर्श (60+ वर्ष)"
          },
          notes: {
            en: "Includes: extended general review, BP & medication list reconciliation. Excludes: medicines, procedures, and lab tests.",
            mr: "समाविष्ट: सविस्तर सामान्य तपासणी, रक्तदाब व सुरू असलेल्या औषधांची पडताळणी. वगळलेले: औषधे, उपचार प्रक्रिया व चाचण्या.",
            hi: "शामिल: विस्तृत सामान्य समीक्षा, बीपी और चल रही दवाइयों का मिलान। शामिल नहीं: दवाइयाँ, प्रक्रियाएँ और लैब जाँच।"
          }
        },
        {
          id: "consult-chronic",
          price: 600,
          name: {
            en: "Diabetes / Blood Pressure Review",
            mr: "मधुमेह / रक्तदाब आढावा तपासणी",
            hi: "मधुमेह / रक्तचाप समीक्षा परामर्श"
          },
          notes: {
            en: "Includes: clinical evaluation, diet & lifestyle guidance, prescription adjustment. Excludes: HbA1c/blood tests and medicines.",
            mr: "समाविष्ट: वैद्यकीय मूल्यमापन, आहार व जीवनशैली मार्गदर्शन, औषध समायोजन. वगळलेले: HbA1c/रक्तचाचण्या आणि औषधे.",
            hi: "शामिल: नैदानिक मूल्यांकन, आहार व जीवनशैली मार्गदर्शन, दवा समायोजन। शामिल नहीं: HbA1c/रक्त जाँच और दवाइयाँ।"
          }
        }
      ]
    },
    {
      id: "procedures",
      title: {
        en: "Procedures",
        mr: "उपचार प्रक्रिया",
        hi: "प्रक्रियाएँ (उपचार)"
      },
      items: [
        {
          id: "proc-dressing-small",
          price: 250,
          name: {
            en: "Minor Wound Dressing",
            mr: "साधी जखम ड्रेसिंग",
            hi: "छोटे घाव की ड्रेसिंग"
          },
          notes: {
            en: "Includes: antiseptic cleaning and basic sterile dressing material. Excludes: tetanus/other injections and oral medicines.",
            mr: "समाविष्ट: जंतुनाशक स्वच्छता व प्राथमिक निर्जंतुक ड्रेसिंग साहित्य. वगळलेले: धनुर्वात/इतर इंजेक्शने आणि गोळ्या.",
            hi: "शामिल: एंटीसेप्टिक सफ़ाई और सामान्य स्टेराइल ड्रेसिंग सामग्री। शामिल नहीं: टेटनस/अन्य इंजेक्शन और दवाइयाँ।"
          }
        },
        {
          id: "proc-dressing-large",
          price: 450,
          name: {
            en: "Large / Surgical Wound Dressing",
            mr: "मोठी / शस्त्रक्रियेनंतरची ड्रेसिंग",
            hi: "बड़े / सर्जिकल घाव की ड्रेसिंग"
          },
          notes: {
            en: "Includes: sterile dressing, bandage, and wound assessment. Excludes: special medicated pads and antibiotics.",
            mr: "समाविष्ट: निर्जंतुक ड्रेसिंग, पट्टी आणि जखमेची तपासणी. वगळलेले: विशेष औषधी पॅड्स व अँटीबायोटिक्स.",
            hi: "शामिल: स्टेराइल ड्रेसिंग, पट्टी और घाव का निरीक्षण। शामिल नहीं: विशेष मेडिकेटेड पैड और एंटीबायोटिक्स।"
          }
        },
        {
          id: "proc-nebulisation",
          price: 180,
          name: {
            en: "Nebulisation (Single Session)",
            mr: "नेब्युलायझेशन (एक वेळ)",
            hi: "नेबुलाइज़ेशन (एक सत्र)"
          },
          notes: {
            en: "Includes: clinic nebuliser machine and observation (15 min). Excludes: disposable mask kit (if new) and respule medicines.",
            mr: "समाविष्ट: क्लिनिकचे नेब्युलायझर यंत्र व १५ मिनिटे निरीक्षण. वगळलेले: नवीन डिस्पोजेबल मास्क किट आणि औषधी रेस्प्युल.",
            hi: "शामिल: क्लिनिक नेबुलाइज़र मशीन और 15 मिनट अवलोकन। शामिल नहीं: नया डिस्पोजेबल मास्क किट और रेस्प्यूल दवा।"
          }
        },
        {
          id: "proc-injection",
          price: 120,
          name: {
            en: "Injection Administration (IM / SC)",
            mr: "इंजेक्शन देणे (स्नायू / त्वचेखालील)",
            hi: "इंजेक्शन लगाना (IM / SC)"
          },
          notes: {
            en: "Includes: sterile syringe/needle, swab, and nurse/doctor administration. Excludes: cost of vaccine or prescribed injection ampoule.",
            mr: "समाविष्ट: निर्जंतुक सिरिंज/सुई, स्वॅब व इंजेक्शन देण्याची सेवा. वगळलेले: लस किंवा लिहून दिलेल्या इंजेक्शनची किंमत.",
            hi: "शामिल: स्टेराइल सिरिंज/सुई, स्वैब और इंजेक्शन लगाने की सेवा। शामिल नहीं: वैक्सीन या निर्धारित इंजेक्शन की कीमत।"
          }
        },
        {
          id: "proc-ear-syringing",
          price: 350,
          name: {
            en: "Ear Wax Removal (Single Ear)",
            mr: "कानातील मळ काढणे (एक कान)",
            hi: "कान का मैल निकालना (एक कान)"
          },
          notes: {
            en: "Includes: otoscopic check and gentle cleaning. Excludes: ear drops prescribed prior to or after the procedure.",
            mr: "समाविष्ट: ओटोस्कोप तपासणी व सुरक्षित स्वच्छता. वगळलेले: प्रक्रियेपूर्वी किंवा नंतरचे कानाचे थेंब.",
            hi: "शामिल: ओटोस्कोप जाँच और सुरक्षित सफ़ाई। शामिल नहीं: प्रक्रिया से पहले या बाद की ईयर ड्रॉप्स।"
          }
        }
      ]
    },
    {
      id: "investigations",
      title: {
        en: "Investigations",
        mr: "चाचण्या व तपासण्या",
        hi: "जाँच एवं परीक्षण"
      },
      items: [
        {
          id: "inv-ecg",
          price: 350,
          name: {
            en: "12-Lead ECG (with Printout)",
            mr: "१२-लीड ईसीजी (छापील अहवालासह)",
            hi: "12-लीड ईसीजी (प्रिंटआउट सहित)"
          },
          notes: {
            en: "Includes: in-clinic 12-lead ECG recording and printed strip. Excludes: consultation charge for interpretation if new visit.",
            mr: "समाविष्ट: क्लिनिकमधील १२-लीड ईसीजी व छापील पट्टी. वगळलेले: नवीन भेटीसाठी अहवाल तपासणीचे सल्ला शुल्क.",
            hi: "शामिल: क्लिनिक में 12-लीड ईसीजी रिकॉर्डिंग और प्रिंटेड स्ट्रिप। शामिल नहीं: नई विज़िट पर व्याख्या हेतु परामर्श शुल्क।"
          }
        },
        {
          id: "inv-rbs",
          price: 100,
          name: {
            en: "Random Blood Sugar (Glucometer)",
            mr: "रँडम ब्लड शुगर (ग्लुकोमीटर)",
            hi: "रैंडम ब्लड शुगर (ग्लूकोमीटर)"
          },
          notes: {
            en: "Includes: disposable lancet, test strip, and immediate reading. Excludes: lab venous glucose test.",
            mr: "समाविष्ट: डिस्पोजेबल लॅन्सेट, टेस्ट स्ट्रिप आणि तात्काळ वाचन. वगळलेले: प्रयोगशाळेतील रक्तनमुना चाचणी.",
            hi: "शामिल: डिस्पोजेबल लैंसेट, टेस्ट स्ट्रिप और तुरंत रीडिंग। शामिल नहीं: लैब वेनस ग्लूकोज़ जाँच।"
          }
        },
        {
          id: "inv-bp-spo2",
          price: 80,
          name: {
            en: "BP, Pulse & SpO2 Check (Walk-in)",
            mr: "रक्तदाब, नाडी व SpO2 तपासणी (थेट)",
            hi: "बीपी, पल्स और SpO2 जाँच (वॉक-इन)"
          },
          notes: {
            en: "Includes: seated blood pressure, pulse rate, and oxygen saturation reading. Already included free inside OPD consultation.",
            mr: "समाविष्ट: रक्तदाब, नाडी आणि ऑक्सिजन पातळी नोंद. बाह्यरुग्ण तपासणीच्या शुल्कात हे आधीच समाविष्ट आहे.",
            hi: "शामिल: रक्तचाप, पल्स दर और ऑक्सीजन स्तर रीडिंग। ओपीडी परामर्श शुल्क में यह पहले से शामिल है।"
          }
        },
        {
          id: "inv-urine-dip",
          price: 150,
          name: {
            en: "Urine Dipstick Screening",
            mr: "लघवी प्राथमिक चाचणी (डिपस्टिक)",
            hi: "यूरिन डिपस्टिक स्क्रीनिंग"
          },
          notes: {
            en: "Includes: rapid clinic screening for sugar/protein/infection markers. Excludes: full lab microscopy and culture.",
            mr: "समाविष्ट: साखर/प्रथिने/संसर्ग यांसाठी तात्काळ प्राथमिक चाचणी. वगळलेले: पूर्ण लॅब मायक्रोस्कोपी व कल्चर चाचणी.",
            hi: "शामिल: शुगर/प्रोटीन/संक्रमण संकेतों की त्वरित जाँच। शामिल नहीं: पूर्ण लैब माइक्रोस्कोपी और कल्चर।"
          }
        }
      ]
    },
    {
      id: "facilities",
      title: {
        en: "Facilities",
        mr: "सुविधा",
        hi: "सुविधाएँ"
      },
      items: [
        {
          id: "fac-observation",
          price: 300,
          name: {
            en: "Day Observation Bed (per hour)",
            mr: "दिवसा निरीक्षण बेड (प्रति तास)",
            hi: "डे ऑब्ज़र्वेशन बेड (प्रति घंटा)"
          },
          notes: {
            en: "Includes: resting bed, vital sign monitoring, and basic nursing check. Excludes: IV fluids, medicines, and consumables.",
            mr: "समाविष्ट: विश्रांती बेड, प्राथमिक मोजमाप व नर्सिंग निरीक्षण. वगळलेले: सलाईन, औषधे आणि इतर साहित्य.",
            hi: "शामिल: विश्राम बेड, वाइटल मॉनिटरिंग और सामान्य नर्सिंग जाँच। शामिल नहीं: आईवी फ्लूइड्स, दवाइयाँ और अन्य सामग्री।"
          }
        },
        {
          id: "fac-iv-drip",
          price: 400,
          name: {
            en: "IV Fluid Administration (Service Charge)",
            mr: "सलाईन लावणे (सेवा शुल्क)",
            hi: "आईवी ड्रिप लगाना (सेवा शुल्क)"
          },
          notes: {
            en: "Includes: cannula insertion, monitoring, and removal. Excludes: IV bottle, drip set, and added injections.",
            mr: "समाविष्ट: कॅन्युला बसवणे, निरीक्षण आणि काढणे. वगळलेले: सलाईन बाटली, ड्रिप सेट व इंजेक्शने.",
            hi: "शामिल: कैनुला लगाना, निगरानी और हटाना। शामिल नहीं: आईवी बोतल, ड्रिप सेट और अतिरिक्त इंजेक्शन।"
          }
        },
        {
          id: "fac-certificate",
          price: 200,
          name: {
            en: "Medical / Fitness Certificate (after check-up)",
            mr: "वैद्यकीय / फिटनेस प्रमाणपत्र (तपासणीनंतर)",
            hi: "चिकित्सा / फ़िटनेस प्रमाणपत्र (जाँच के बाद)"
          },
          notes: {
            en: "Includes: signed clinic certificate following clinical examination. Excludes: OPD consultation charge and any required tests.",
            mr: "समाविष्ट: वैद्यकीय तपासणीनंतर स्वाक्षरीकृत प्रमाणपत्र. वगळलेले: तपासणी शुल्क आणि आवश्यक चाचण्या.",
            hi: "शामिल: नैदानिक जाँच के बाद हस्ताक्षरित प्रमाणपत्र। शामिल नहीं: ओपीडी परामर्श शुल्क और आवश्यक जाँच।"
          }
        }
      ]
    }
  ]
};
