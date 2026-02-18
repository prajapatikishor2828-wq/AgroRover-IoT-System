let menuOpen = false;
const ESP32_IP = "172.17.248.148"; // <-- replace with your ESP32 IP

// WhatsApp settings
let whatsappEnabled = false;
let whatsappNumber = "";

// Language settings
let currentLanguage = 'en';

// Valve management
let valveCounter = 2; // Starting with 2 valves as examples
let valves = [
  { id: 1, name: "Valve 1", status: false },
  { id: 2, name: "Valve 2", status: true }
];

const translations = {
  en: {
    // Header
    "header_title": "AgroSmart Dashboard",
    
    // Menu
    "menu_overview": "Overview",
    "menu_sensors": "Sensors",
    "menu_robot": "Robot Control",
    "menu_alerts": "Alerts",
    "menu_disease": "Disease Detector",
    "menu_crop_database": "Crop Database",
    "menu_settings": "Settings",
    
    // Overview
    "main_tank": "Main Tank Level",
    "robot_tank": "Robot Tank Level",
    "battery_level": "Battery Level",
    "last_updated": "Last updated: Just now",
    "capacity": "Capacity: 5 liters",
    "estimated_time": "Estimated time: 6h 45m",
    "refill_robot": "Refill Robot Tank",
    
    // Sensors
    "ambient_temp": "Ambient Temperature",
    "humidity": "Humidity",
    "temp_range": "Ideal range: 18-27°C",
    "humidity_range": "Ideal range: 40-70%",
    "updated": "Updated: 2 min ago",
    
    // Robot Control
    "robot_control": "Robot Control Center",
    "robot_camera": "Robot Camera View",
    "live_feed": "Live feed from robot camera",
    "manual_control": "Manual Control",
    "detect_soil": "Detect Soil Data",
    "soil_readings": "Soil Readings",
    "soil_moisture": "Soil Moisture:",
    "soil_temp": "Soil Temperature:",
    "field_mapping": "Field Mapping & Autonomous",
    "start_mapping": "Start Mapping",
    "stop_mapping": "Stop Mapping",
    "start_auto": "Start Autonomous",
    "stop_auto": "Stop Autonomous",
    "refill_tank": "Refill Tank",
    "mapping_info": "Teach the field once with Start Mapping, then use Autonomous mode.",
    
    // Alerts
    "system_alerts": "System Alerts",
    "no_alerts": "No active alerts",
    
    // Settings
    "settings": "Settings",
    "whatsapp_alerts": "WhatsApp Alerts",
    "whatsapp_desc": "Configure WhatsApp notifications for system alerts",
    "phone_number": "Phone Number (with country code):",
    "enable_alerts": "Enable WhatsApp Alerts:",
    "send_test": "Send Test Message",
    "whatsapp_note": "Note: You'll need to set up a WhatsApp Business API or use a service like Twilio to enable this feature.",
    "language_settings": "Language Settings",
    "language_desc": "Select your preferred language",
    
    // Footer
    "footer_text": "AgroSmart © 2025 | Powered by IoT & Smart Agriculture",
    
    // Notifications
    "mapping_started": "Mapping started! Drive the robot manually.",
    "mapping_stopped": "Mapping stopped! Path saved.",
    "auto_started": "Autonomous mode started!",
    "auto_stopped": "Autonomous mode stopped.",
    "refill_sent": "Refill command sent to robot.",
    "detecting_soil": "Detecting soil data...",
    "soil_detected": "Soil Data Detected! Moisture: {moisture} | Temp: {temp}",
    "whatsapp_enabled": "WhatsApp alerts enabled",
    "whatsapp_disabled": "WhatsApp alerts disabled",
    "whatsapp_test": "WhatsApp test message sent!",
    "number_required": "Please enter a phone number first",
    "esp32_error": "Failed to read from ESP32. Check IP, Wi-Fi, and that the ESP32 server is running.",
    
    // Crop Database
    "crop_database": "Crop Database",
    "crop_info": "Crop Information for Sikkim Region",
    "crop_desc": "Detailed information about suitable crops for Sikkim's climate and soil conditions",
    "crop_rice": "Rice",
    "crop_wheat": "Wheat",
    "crop_cardamom": "Cardamom",
    "season": "Season:",
    "temp": "Temperature:",
    "rainfall": "Rainfall:",
    "soil": "Soil:",
    "altitude": "Altitude:",
    "varieties": "Popular Varieties:",
    "rice_season": "Kharif (June-October)",
    "rice_temp": "20-35°C",
    "rice_rainfall": "150-300 cm",
    "rice_soil": "Clay loam, well-drained",
    "rice_altitude": "Up to 2000m",
    "rice_varieties": "Khumal-4, Khumal-9, Khumal-11",
    "wheat_season": "Rabi (October-March)",
    "wheat_temp": "10-25°C",
    "wheat_rainfall": "50-100 cm",
    "wheat_soil": "Well-drained loamy soil",
    "wheat_altitude": "Up to 1500m",
    "wheat_varieties": "Sonalika, HD-2967, PBW-343",
    "cardamom_season": "Year-round (Perennial)",
    "cardamom_temp": "10-35°C",
    "cardamom_rainfall": "150-400 cm",
    "cardamom_soil": "Rich, loamy, well-drained",
    "cardamom_altitude": "600-1500m",
    "cardamom_varieties": "Mysore, Malabar, Vazhukka"
  },
  hi: {
    // Header
    "header_title": "एग्रोस्मार्ट डैशबोर्ड",
    
    // Menu
    "menu_overview": "अवलोकन",
    "menu_sensors": "सेंसर",
    "menu_robot": "रोबोट नियंत्रण",
    "menu_alerts": "अलर्ट",
    "menu_disease": "रोग डिटेक्टर",
    "menu_crop_database": "फसल डेटाबेस",
    "menu_settings": "सेटिंग्स",
    
    // Overview
    "main_tank": "मुख्य टैंक स्तर",
    "robot_tank": "रोबोट टैंक स्तर",
    "battery_level": "बैटरी स्तर",
    "last_updated": "अंतिम अपडेट: अभी अभी",
    "capacity": "क्षमता: 5 लीटर",
    "estimated_time": "अनुमानित समय: 6h 45m",
    "refill_robot": "रोबोट टैंक भरें",
    
    // Sensors
    "ambient_temp": "अंबिएंट तापमान",
    "humidity": "नमी",
    "temp_range": "आदर्श सीमा: 18-27°C",
    "humidity_range": "आदर्श सीमा: 40-70%",
    "updated": "अपडेट किया गया: 2 मिनट पहले",
    
    // Robot Control
    "robot_control": "रोबोट कंट्रोल सेंटर",
    "robot_camera": "रोबोट कैमरा दृश्य",
    "live_feed": "रोबोट कैमरे से लाइव फीड",
    "manual_control": "मैनुअल नियंत्रण",
    "detect_soil": "मृदा डेटा का पता लगाएं",
    "soil_readings": "मृदा रीडिंग",
    "soil_moisture": "मृदा नमी:",
    "soil_temp": "मृदा तापमान:",
    "field_mapping": "फील्ड मैपिंग और स्वायत्त",
    "start_mapping": "मैपिंग शुरू करें",
    "stop_mapping": "मैपिंग रोकें",
    "start_auto": "स्वायत्त मोड शुरू करें",
    "stop_auto": "स्वायत्त मोड रोकें",
    "refill_tank": "टैंक भरें",
    "mapping_info": "पहले स्टार्ट मैपिंग के साथ फील्ड सिखाएं, फिर ऑटोनोमस मोड का उपयोग करें।",
    
    // Alerts
    "system_alerts": "सिस्टम अलर्ट",
    "no_alerts": "कोई सक्रिय अलर्ट नहीं",
    
    // Settings
    "settings": "सेटिंग्स",
    "whatsapp_alerts": "व्हाट्सएप अलर्ट",
    "whatsapp_desc": "सिस्टम अलर्ट के लिए व्हाट्सएप सूचनाएं कॉन्फ़िगर करें",
    "phone_number": "फोन नंबर (देश कोड के साथ):",
    "enable_alerts": "व्हाट्सएप अलर्ट सक्षम करें:",
    "send_test": "टेस्ट मैसेज भेजें",
    "whatsapp_note": "नोट: इस सुविधा को सक्षम करने के लिए आपको व्हाट्सएप बिजनेस API सेट अप करना होगा या ट्विलियो जैसी सेवा का उपयोग करना होगा।",
    "language_settings": "भाषा सेटिंग्स",
    "language_desc": "अपनी पसंदीदा भाषा चुनें",
    
    // Footer
    "footer_text": "एग्रोस्मार्ट © 2025 | IoT और स्मार्ट कृषि द्वारा संचालित",
    
    // Notifications
    "mapping_started": "मैपिंग शुरू हो गई! रोबोट को मैन्युअल रूप से चलाएं।",
    "mapping_stopped": "मैपिंग रुक गई! पथ सहेजा गया।",
    "auto_started": "स्वायत्त मोड शुरू हो गया!",
    "auto_stopped": "स्वायत्त मोड रुक गया।",
    "refill_sent": "रोबोट को रीफिल कमांड भेजी गई।",
    "detecting_soil": "मृदा डेटा का पता लगाया जा रहा है...",
    "soil_detected": "मृदा डेटा का पता चला! नमी: {moisture} | तापमान: {temp}",
    "whatsapp_enabled": "व्हाट्सएप अलर्ट सक्षम किए गए",
    "whatsapp_disabled": "व्हाट्सएप अलर्ट अक्षम किए गए",
    "whatsapp_test": "व्हाट्सएप टेस्ट मैसेज भेजा गया!",
    "number_required": "कृपया पहले एक फोन नंबर दर्ज करें",
    "esp32_error": "ESP32 से पढ़ने में विफल। IP, Wi-Fi और ESP32 सर्वर चल रहा है या नहीं, यह जांचें।",
    
    // Crop Database
    "crop_database": "फसल डेटाबेस",
    "crop_info": "सिक्किम क्षेत्र के लिए फसल जानकारी",
    "crop_desc": "सिक्किम की जलवायु और मिट्टी की स्थितियों के लिए उपयुक्त फसलों के बारे में विस्तृत जानकारी",
    "crop_rice": "चावल",
    "crop_wheat": "गेहूं",
    "crop_cardamom": "इलायची",
    "season": "मौसम:",
    "temp": "तापमान:",
    "rainfall": "वर्षा:",
    "soil": "मिट्टी:",
    "altitude": "ऊंचाई:",
    "varieties": "लोकप्रिय किस्में:",
    "rice_season": "खरीफ (जून-अक्टूबर)",
    "rice_temp": "20-35°C",
    "rice_rainfall": "150-300 सेमी",
    "rice_soil": "चिकनी दोमट, अच्छी जल निकासी",
    "rice_altitude": "2000 मीटर तक",
    "rice_varieties": "खुमल-4, खुमल-9, खुमल-11",
    "wheat_season": "रबी (अक्टूबर-मार्च)",
    "wheat_temp": "10-25°C",
    "wheat_rainfall": "50-100 सेमी",
    "wheat_soil": "अच्छी जल निकासी वाली दोमट मिट्टी",
    "wheat_altitude": "1500 मीटर तक",
    "wheat_varieties": "सोनालिका, HD-2967, PBW-343",
    "cardamom_season": "साल भर (बारहमासी)",
    "cardamom_temp": "10-35°C",
    "cardamom_rainfall": "150-400 सेमी",
    "cardamom_soil": "उपजाऊ, दोमट, अच्छी जल निकासी",
    "cardamom_altitude": "600-1500 मीटर",
    "cardamom_varieties": "मैसूर, मालाबार, वझुक्का"
  },
  ne: {
    // Header
    "header_title": "एग्रोस्मार्ट ड्यासबोर्ड",
    
    // Menu
    "menu_overview": "अवलोकन",
    "menu_sensors": "सेन्सरहरू",
    "menu_robot": "रोबोट नियन्त्रण",
    "menu_alerts": "अलर्टहरू",
    "menu_disease": "रोग पत्ता लगाउने",
    "menu_crop_database": "बाली डेटाबेस",
    "menu_settings": "सेटिङहरू",
    
    // Overview
    "main_tank": "मुख्य ट्याङ्की स्तर",
    "robot_tank": "रोबोट ट्याङ्की स्तर",
    "battery_level": "ब्याट्री स्तर",
    "last_updated": "अन्तिम अपडेट: अहिले नै",
    "capacity": "क्षमता: ५ लिटर",
    "estimated_time": "अनुमानित समय: ६ घण्टा ४५ मिनेट",
    "refill_robot": "रोबोट ट्याङ्की पुनः भर्नुहोस्",
    
    // Sensors
    "ambient_temp": "वातावरणको तापक्रम",
    "humidity": "आर्द्रता",
    "temp_range": "आदर्श सीमा: १८-२७°C",
    "humidity_range": "आदर्श सीमा: ४०-७०%",
    "updated": "अपडेट गरियो: २ मिनेट अघि",
    
    // Robot Control
    "robot_control": "रोबोट नियन्त्रण केन्द्र",
    "robot_camera": "रोबोट क्यामेरा दृश्य",
    "live_feed": "रोबोट क्यामेराबाट लाइव फिड",
    "manual_control": "म्यानुअल नियन्त्रण",
    "detect_soil": "माटो डाटा पत्ता लगाउनुहोस्",
    "soil_readings": "माटो रीडिङहरू",
    "soil_moisture": "माटोको आर्द्रता:",
    "soil_temp": "माटोको तापक्रम:",
    "field_mapping": "फिल्ड म्यापिङ र स्वायत्त",
    "start_mapping": "म्यापिङ सुरु गर्नुहोस्",
    "stop_mapping": "म्यापिङ रोक्नुहोस्",
    "start_auto": "स्वायत्त मोड सुरु गर्नुहोस्",
    "stop_auto": "स्वायत्त मोड रोक्नुहोस्",
    "refill_tank": "ट्याङ्की पुनः भर्नुहोस्",
    "mapping_info": "पहिले स्टार्ट म्यापिङसँग फिल्ड सिकाउनुहोस्, त्यसपछि स्वायत्त मोड प्रयोग गर्नुहोस्।",
    
    // Alerts
    "system_alerts": "सिस्टम अलर्टहरू",
    "no_alerts": "कुनै सक्रिय अलर्ट छैन",
    
    // Settings
    "settings": "सेटिङहरू",
    "whatsapp_alerts": "व्हाट्सएप अलर्टहरू",
    "whatsapp_desc": "सिस्टम अलर्टहरूको लागि व्हाट्सएप सूचनाहरू कन्फिगर गर्नुहोस्",
    "phone_number": "फोन नम्बर (देश कोडसहित):",
    "enable_alerts": "व्हाट्सएप अलर्टहरू सक्षम गर्नुहोस्:",
    "send_test": "परीक्षण सन्देश पठाउनुहोस्",
    "whatsapp_note": "नोट: यो सुविधा सक्षम गर्न तपाईंले व्हाट्सएप बिजनेस API सेट अप गर्नु पर्छ वा ट्विलियो जस्तो सेवा प्रयोग गर्नु पर्छ।",
    "language_settings": "भाषा सेटिङहरू",
    "language_desc": "आफ्नो मनपर्ने भाषा चयन गर्नुहोस्",
    
    // Footer
    "footer_text": "एग्रोस्मार्ट © २०२५ | IoT र स्मार्ट कृषिद्वारा संचालित",
    
    // Notifications
    "mapping_started": "म्यापिङ सुरु भयो! रोबोटलाई म्यानुअल रूपमा चलाउनुहोस्।",
    "mapping_stopped": "म्यापिङ रोकियो! मार्ग सुरक्षित गरियो।",
    "auto_started": "स्वायत्त मोड सुरु भयो!",
    "auto_stopped": "स्वायत्त मोड रोकियो।",
    "refill_sent": "रोबोटमा रिफिल आदेश पठाइयो।",
    "detecting_soil": "माटो डाटा पत्ता लगाइदै...",
    "soil_detected": "माटो डाटा पत्ता लाग्यो! आर्द्रता: {moisture} | तापक्रम: {temp}",
    "whatsapp_enabled": "व्हाट्सएप अलर्टहरू सक्षम गरियो",
    "whatsapp_disabled": "व्हाट्सएप अलर्टहरू अक्षम गरियो",
    "whatsapp_test": "व्हाट्सएप परीक्षण सन्देश पठाइयो!",
    "number_required": "कृपया पहिले फोन नम्बर प्रविष्ट गर्नुहोस्",
    "esp32_error": "ESP32 बाट पढ्न असफल। IP, Wi-Fi र ESP32 सर्भर चलिरहेको छ कि छैन जाँच गर्नुहोस्।",
    
    // Crop Database
    "crop_database": "बाली डेटाबेस",
    "crop_info": "सिक्किम क्षेत्रका लागि बाली जानकारी",
    "crop_desc": "सिक्किमको हावापानी र माटोको अवस्थाका लागि उपयुक्त बालीहरूको बारेमा विस्तृत जानकारी",
    "crop_rice": "चामल",
    "crop_wheat": "गहुँ",
    "crop_cardamom": "अलैंची",
    "season": "मौसम:",
    "temp": "तापक्रम:",
    "rainfall": "वर्षा:",
    "soil": "माटो:",
    "altitude": "उचाइ:",
    "varieties": "लोकप्रिय किसिमहरू:",
    "rice_season": "खरीफ (जुन-अक्टोबर)",
    "rice_temp": "२०-३५°C",
    "rice_rainfall": "१५०-३०० सेमी",
    "rice_soil": "माटोको मिश्रण, राम्रो जल निकासी",
    "rice_altitude": "२००० मीटर सम्म",
    "rice_varieties": "खुमल-४, खुमल-९, खुमल-११",
    "wheat_season": "रबी (अक्टोबर-मार्च)",
    "wheat_temp": "१०-२५°C",
    "wheat_rainfall": "५०-१०० सेमी",
    "wheat_soil": "राम्रो जल निकासी भएको माटोको मिश्रण",
    "wheat_altitude": "१५०० मीटर सम्म",
    "wheat_varieties": "सोनालिका, HD-२९६७, PBW-३४३",
    "cardamom_season": "वर्षभरि (बार्हमासी)",
    "cardamom_temp": "१०-३५°C",
    "cardamom_rainfall": "१५०-४०० सेमी",
    "cardamom_soil": "उर्वर, माटोको मिश्रण, राम्रो जल निकासी",
    "cardamom_altitude": "६००-१५०० मीटर",
    "cardamom_varieties": "मैसूर, मालाबार, वझुक्का"
  },
  as: {
    // Header
    "header_title": "এগ্ৰ'স্মাৰ্ট ডেশ্বব'ৰ্ড",
    
    // Menu
    "menu_overview": "অভাৰভিউ",
    "menu_sensors": "চেন্সৰসমূহ",
    "menu_robot": "ৰ'বট কণ্ট্ৰ'ল",
    "menu_alerts": "এলাৰ্টসমূহ",
    "menu_disease": "ৰোগ চিনাক্তকৰণ",
    "menu_crop_database": "শস্য ডাটাবেছ",
    "menu_settings": "ছেটিংছ",
    
    // Overview
    "main_tank": "প্ৰধান টেংকৰ স্তৰ",
    "robot_tank": "ৰ'বট টেংকৰ স্তৰ",
    "battery_level": "বেটাৰী স্তৰ",
    "last_updated": "শেষ আপডেট: এতিয়াই",
    "capacity": "ক্ষমতা: ৫ লিটাৰ",
    "estimated_time": "অনুমানিত সময়: ৬ ঘণ্টা ৪৫ মিনিট",
    "refill_robot": "ৰ'বট টেংক পুনৰ ভৰাওক",
    
    // Sensors
    "ambient_temp": "পৰিৱেশৰ উষ্ণতা",
    "humidity": "আৰ্দ্ৰতা",
    "temp_range": "আদৰ্শ পৰিসৰ: ১৮-২৭°C",
    "humidity_range": "আদৰ্শ পৰিসৰ: ৪০-৭০%",
    "updated": "আপডেট কৰা হ'ল: ২ মিনিট আগতে",
    
    // Robot Control
    "robot_control": "ৰ'বট কণ্ট্ৰ'ল কেন্দ্ৰ",
    "robot_camera": "ৰ'বট কেমেৰা দৃশ্য",
    "live_feed": "ৰ'বট কেমেৰাৰ পৰা লাইভ ফীড",
    "manual_control": "হাতেৰে কণ্ট্ৰ'ল",
    "detect_soil": "মাটিৰ তথ্য চিনাক্ত কৰক",
    "soil_readings": "মাটিৰ ৰিডিংসমূহ",
    "soil_moisture": "মাটিৰ আৰ্দ্ৰতা:",
    "soil_temp": "মাটিৰ উষ্ণতা:",
    "field_mapping": "ফিল্ড মেপিং আৰু স্বায়ত্তশাসিত",
    "start_mapping": "মেপিং আৰম্ভ কৰক",
    "stop_mapping": "মেপিং বন্ধ কৰক",
    "start_auto": "স্বায়ত্তশাসিত ম'ড আৰম্ভ কৰক",
    "stop_auto": "স্বায়ত্তশাসিত ম'ড বন্ধ কৰক",
    "refill_tank": "টেংক পুনৰ ভৰাওক",
    "mapping_info": "প্ৰথমে ষ্টাৰ্ট মেপিংৰ সৈতে ফিল্ড শিকাওক, তাৰ পিছত অ'ট'নমাছ ম'ড ব্যৱহাৰ কৰক।",
    
    // Alerts
    "system_alerts": "চিস্টেম এলাৰ্টসমূহ",
    "no_alerts": "কোনো সক্ৰিয় এলাৰ্ট নাই",
    
    // Settings
    "settings": "ছেটিংছ",
    "whatsapp_alerts": "ৱাটছএপ এলাৰ্টসমূহ",
    "whatsapp_desc": "চিস্টেম এলাৰ্টৰ বাবে ৱাটছএপ বিজ্ঞপ্তি কনফিগাৰ কৰক",
    "phone_number": "ফোন নম্বৰ (দেশৰ কোড সহ):",
    "enable_alerts": "ৱাটছএপ এলাৰ্টসমূহ সক্ষম কৰক:",
    "send_test": "টেষ্ট বাৰ্তা প্ৰেৰণ কৰক",
    "whatsapp_note": "টোকা: এই বৈশিষ্ট্যটি সক্ষম কৰিবলৈ আপুনি ৱাটছএপ বিজনেছ API ছেট আপ কৰিব লাগিব বা টুইলিঅ'ৰ দৰে সেৱা ব্যৱহাৰ কৰিব লাগিব।",
    "language_settings": "ভাষাৰ ছেটিংছ",
    "language_desc": "আপোনাৰ পছন্দৰ ভাষা নিৰ্বাচন কৰক",
    
    // Footer
    "footer_text": "এগ্ৰ'স্মাৰ্ট © ২০২৫ | IoT আৰু স্মাৰ্ট কৃষিৰ দ্বাৰা চালিত",
    
    // Notifications
    "mapping_started": "মেপিং আৰম্ভ হ'ল! ৰ'বটটো হাতেৰে চলাওক।",
    "mapping_stopped": "মেপিং বন্ধ হ'ল! পথ সঞ্চিত কৰা হ'ল।",
    "auto_started": "স্বায়ত্তশাসিত ম'ড আৰম্ভ হ'ল!",
    "auto_stopped": "স্বায়ত্তশাসিত ম'ড বন্ধ হ'ল।",
    "refill_sent": "ৰ'বটলৈ ৰিফিল কমান্ড প্ৰেৰণ কৰা হ'ল।",
    "detecting_soil": "মাটিৰ তথ্য চিনাক্ত কৰি থকা হৈছে...",
    "soil_detected": "মাটিৰ তথ্য চিনাক্ত কৰা হ'ল! আৰ্দ্ৰতা: {moisture} | উষ্ণতা: {temp}",
    "whatsapp_enabled": "ৱাটছএপ এলাৰ্টসমূহ সক্ষম কৰা হ'ল",
    "whatsapp_disabled": "ৱাটছএপ এলাৰ্টসমূহ অক্ষম কৰা হ'ল",
    "whatsapp_test": "ৱাটছএপ টেষ্ট বাৰ্তা প্ৰেৰণ কৰা হ'ল!",
    "number_required": "অনুগ্ৰহ কৰি প্ৰথমে এটা ফোন নম্বৰ দিয়ক",
    "esp32_error": "ESP32 ৰ পৰা পঢ়িবলৈ ব্যৰ্থ। IP, Wi-Fi আৰু ESP32 ছাৰ্ভাৰ চলি আছে নে নাই পৰীক্ষা কৰক।",
    
    // Crop Database
    "crop_database": "শস্য ডাটাবেছ",
    "crop_info": "সিক্কিম অঞ্চলৰ বাবে শস্যৰ তথ্য",
    "crop_desc": "সিক্কিমৰ জলবায়ু আৰু মাটিৰ অৱস্থাৰ বাবে উপযুক্ত শস্যৰ বিষয়ে বিস্তাৰিত তথ্য",
    "crop_rice": "ধান",
    "crop_wheat": "ঘেঁহু",
    "crop_cardamom": "এলাচ",
    "season": "ঋতু:",
    "temp": "উষ্ণতা:",
    "rainfall": "বৰ্ষাপাত:",
    "soil": "মাটি:",
    "altitude": "উচ্চতা:",
    "varieties": "জনপ্ৰিয় প্ৰজাতি:",
    "rice_season": "খাৰিফ (জুন-অক্টোবৰ)",
    "rice_temp": "২০-৩৫°C",
    "rice_rainfall": "১৫০-৩০০ ছেমি",
    "rice_soil": "প্ৰণালীযুক্ত বোকা মাটি",
    "rice_altitude": "২০০০ মিটাৰলৈ",
    "rice_varieties": "খুমল-৪, খুমল-৯, খুমল-১১",
    "wheat_season": "ৰবি (অক্টোবৰ-মাৰ্চ)",
    "wheat_temp": "১০-২৫°C",
    "wheat_rainfall": "৫০-১০০ ছেমি",
    "wheat_soil": "প্ৰণালীযুক্ত দোৱাঁশ মাটি",
    "wheat_altitude": "১৫০০ মিটাৰলৈ",
    "wheat_varieties": "চোনালিকা, HD-২৯৬৭, PBW-৩৪৩",
    "cardamom_season": "বছৰজুৰি (বহুবৰ্ষীয়)",
    "cardamom_temp": "১০-৩৫°C",
    "cardamom_rainfall": "১৫০-৪০০ ছেমি",
    "cardamom_soil": "সমৃদ্ধ, দোৱাঁশ, প্ৰণালীযুক্ত",
    "cardamom_altitude": "৬০০-১৫০০ মিটাৰ",
    "cardamom_varieties": "মাইচুৰ, মালাবাৰ, ভাজুক্কা"
  }
};

// Login/Sign In functionality
function openLoginModal() {
  document.getElementById('loginModal').style.display = 'flex';
  document.getElementById("signupForm").style.display = "none"; 
}

function closeLoginModal() {
  document.getElementById('loginModal').style.display = 'none';
}

function closeSignupModal() {
  document.getElementById('signupForm').style.display = 'none';
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // Simple validation
  if (!email || !password) {
    showNotification('Please fill in all fields', 'error');
    return;
  }
  
  // Simulate login process
  showNotification('Login successful!', 'success');
  closeLoginModal();
  
  // Update login button to show user is logged in
  const loginBtn = document.querySelector('.login-btn');
  loginBtn.innerHTML = '<i class="fas fa-user-check"></i> <span>My Account</span>';
}

async function handleSignup(event) {
  event.preventDefault(); // stop form from refreshing the page

  const fullname = document.getElementById('name').value;
  const mobile_no = document.getElementById('mobile_no').value;
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const otp = document.getElementById('otp').value;

  // Simple validation
  if (!fullname || !mobile_no || !password || !confirmPassword || !otp) {
    showNotification('Please fill in all fields', 'error');
    return;
  }

  if (password !== confirmPassword) {
    showNotification('Passwords do not match', 'error');
    return;
  }

  try {
    const response = await fetch("http://127.0.0.1:5000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname, mobile_no, password })
    });

    const result = await response.json();

    if (response.ok) {
      showNotification(result.message || 'Signup successful!', 'success');
      closeSignupModal();
    } else {
      showNotification(result.error || 'Signup failed!', 'error');
    }
  } catch (err) {
    showNotification('Error connecting to server', 'error');
  }
}

function showSignUp() {
  document.getElementById("loginModal").style.display = "none";   // hide login
  document.getElementById("signupForm").style.display = "flex"; // show signup
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
  const loginModal = document.getElementById('loginModal');
  const signupModal = document.getElementById('signupForm');
  const valveModal = document.getElementById('valveModal');
  
  if (event.target === loginModal) {
    closeLoginModal();
  }
  if (event.target === signupModal) {
    closeSignupModal();
  }
  if (event.target === valveModal) {
    closeValveModal();
  }
});

// Load saved settings
function loadSettings() {
  const savedSettings = localStorage.getItem('agrosmart_whatsapp_settings');
  if (savedSettings) {
    const settings = JSON.parse(savedSettings);
    whatsappEnabled = settings.enabled || false;
    whatsappNumber = settings.number || "";
    
    document.getElementById('smsToggle').checked = whatsappEnabled;
    document.getElementById('smsNumber').value = whatsappNumber;
  }
  
  // Load language preference
  const savedLanguage = localStorage.getItem('agrosmart_language');
  if (savedLanguage && translations[savedLanguage]) {
    changeLanguage(savedLanguage, false);
  }
}

// Save settings
function saveSettings() {
  const settings = {
    enabled: whatsappEnabled,
    number: whatsappNumber
  };
  localStorage.setItem('agrosmart_whatsapp_settings', JSON.stringify(settings));
}

// Send WhatsApp message
async function sendWhatsAppMessage(message) {
  if (!whatsappEnabled || !whatsappNumber) return;
  
  try {
    // In a real implementation, you would call your backend API here
    console.log(`Sending WhatsApp to ${whatsappNumber}: ${message}`);
    showNotification(translateMessage("whatsapp_test"), "success");
  } catch (error) {
    console.error("Error sending WhatsApp message:", error);
    showNotification("Failed to send WhatsApp message", "error");
  }
}

// Test WhatsApp functionality
function testSMS() {
  const s = JSON.parse(localStorage.getItem('smsSettings') || '{}');
  if (!s.phone) {
    showNotification(translateMessage("number_required"), "error");
    return;
  }

  showNotification("Test SMS sent!", "success");
}

function toggleMenu(){
  const menu = document.getElementById('slideMenu');
  const main = document.getElementById('mainContent');
  if(!menuOpen){
    menu.style.left = '0';
    main.style.marginLeft = '280px';
  } else {
    menu.style.left = '-280px';
    main.style.marginLeft = '0';
  }
  menuOpen = !menuOpen;
} 

function showSection(id){
  document.querySelectorAll('.section').forEach(sec => {
    sec.style.opacity = '0';
    sec.style.display = 'none';
  });
  
  setTimeout(() => {
    document.getElementById(id).style.display = 'flex';
    setTimeout(() => {
      document.getElementById(id).style.opacity = '1';
    }, 50);
  }, 300);
  
  // Load settings when settings section is shown
  if (id === 'settings') {
    loadSettings();
  }
  
  toggleMenu();
}

async function commandRobot(command) {
  console.log("Sending command:", command);
  
  // Map commands to endpoints
  const endpoints = {
    'forward': '/forward',
    'backward': '/backward', 
    'left': '/left',
    'right': '/right',
    'stop': '/stop',
    'startMapping': '/mapping/start',
    'stopMapping': '/mapping/stop',
    'startAutonomous': '/autonomous/start',
    'stopAutonomous': '/autonomous/stop'
  };
  
  if (endpoints[command]) {
    try {
      // Send command to ESP32 with timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(`http://${ESP32_IP}${endpoints[command]}`, {
        method: 'GET',
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      console.log("Robot response:", data);
      showNotification(`Robot: ${data.message}`, "success");
      
    } catch (error) {
      console.error("Error sending command:", error);
      if (error.name === 'AbortError') {
        showNotification("Command timeout - check ESP32 connection", "error");
      } else {
        showNotification("Failed to send command to robot", "error");
      }
    }
  }
  
  // Handle other commands like mapping, autonomous mode, etc.
  switch(command) {
    case 'startMapping': 
      showNotification(translateMessage("mapping_started"), "info");
      break;
    case 'stopMapping': 
      showNotification(translateMessage("mapping_stopped"), "success");
      break;
    case 'startAutonomous': 
      showNotification(translateMessage("auto_started"), "success");
      break;
    case 'stopAutonomous': 
      showNotification(translateMessage("auto_stopped"), "info");
      break;
    case 'refill':
      showNotification("Refill command sent", "info");
      break;
    default: 
      if (!endpoints[command]) {
        showNotification("Command: " + command, "info");
      }
  }
}

function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  
  let icon = 'fa-info-circle';
  if (type === "success") icon = 'fa-check-circle';
  if (type === "error") icon = 'fa-exclamation-circle';
  
  notification.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // Animate out after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 500);
  }, 3000);
}

// Camera loading handler
function cameraLoaded() {
  document.getElementById('cameraLoading').style.display = 'none';
  document.getElementById('robotCamera').style.display = 'block';
}

// ---- Detect Soil Data from ESP32 ----
async function detectSoilData(){
  showNotification(translateMessage("detecting_soil"), "info");
  try {
    const url = `http://${ESP32_IP}/sensor`;
    const res = await fetch(url, { method: 'GET' });
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const moisture = (data && typeof data.moisture === 'number') ? data.moisture + '%' : '--%';
    const temp     = (data && typeof data.temperature === 'number') ? data.temperature.toFixed(2) + '°C' : '--°C';

    document.getElementById('manualSoilMoisture').innerText = moisture;
    document.getElementById('manualSoilTemp').innerText     = temp;

    // Add animation to updated values
    document.getElementById('manualSoilMoisture').classList.add('updated');
    document.getElementById('manualSoilTemp').classList.add('updated');
    setTimeout(() => {
      document.getElementById('manualSoilMoisture').classList.remove('updated');
      document.getElementById('manualSoilTemp').classList.remove('updated');
    }, 500);

    const message = translateMessage("soil_detected")
      .replace("{moisture}", moisture)
      .replace("{temp}", temp);
    showNotification(message, "success");
  } catch(err){
    console.error(err);
    showNotification(translateMessage("esp32_error"), "error");
  }
}

// Language functions
function toggleLanguageDropdown() {
  const dropdown = document.getElementById('languageDropdown');
  dropdown.classList.toggle('show');
}

function changeLanguage(lang, showNotification = true) {
  if (!translations[lang]) return;
  
  currentLanguage = lang;
  localStorage.setItem('agrosmart_language', lang);
  
  // Update UI text
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });
  
  // Update current language display
  document.getElementById('current-language').textContent = 
    lang === 'en' ? 'English' : 
    lang === 'hi' ? 'हिन्दी' : 
    lang === 'ne' ? 'नेपाली' : 
    'অসমীয়া';
  
  // Update header title
  document.getElementById('header-title').textContent = translations[lang]['header_title'];
  
  // Close dropdown
  document.getElementById('languageDropdown').classList.remove('show');
  
  // Show notification if requested
  if (showNotification) {
    const langName = 
      lang === 'en' ? 'English' : 
      lang === 'hi' ? 'Hindi' : 
      lang === 'ne' ? 'Nepali' : 
      'Assamese';
    showNotification(`Language changed to ${langName}`, "success");
  }
}

function translateMessage(key) {
  return translations[currentLanguage][key] || key;
}

// Close language dropdown when clicking outside
document.addEventListener('click', function(event) {
  const languageSelectors = document.querySelectorAll('.language-selector');
  let isLanguageElement = false;
  
  languageSelectors.forEach(selector => {
    if (selector.contains(event.target)) {
      isLanguageElement = true;
    }
  });
  
  if (!isLanguageElement) {
    document.getElementById('languageDropdown').classList.remove('show');
  }
});

// Valve management functions
function openValveModal() {
  document.getElementById('valveModal').style.display = 'flex';
}

function closeValveModal() {
  document.getElementById('valveModal').style.display = 'none';
  document.getElementById('valveName').value = '';
}

function addNewValve(event) {
  event.preventDefault();
  const valveName = document.getElementById('valveName').value.trim();
  
  if (!valveName) {
    showNotification('Please enter a valve name', 'error');
    return;
  }
  
  valveCounter++;
  const newValve = {
    id: valveCounter,
    name: valveName,
    status: false
  };
  
  valves.push(newValve);
  renderValves();
  closeValveModal();
  showNotification(`Valve "${valveName}" added successfully`, 'success');
}

function deleteValve(id) {
  const valveIndex = valves.findIndex(valve => valve.id === id);
  if (valveIndex === -1) return;
  
  const valveName = valves[valveIndex].name;
  valves.splice(valveIndex, 1);
  renderValves();
  showNotification(`Valve "${valveName}" deleted`, 'info');
}

function toggleValve(id, open) {
  const valve = valves.find(valve => valve.id === id);
  if (!valve) return;
  
  valve.status = open;
  
  // Update UI
  const statusElement = document.getElementById(`valve${id}-status`);
  const indicatorElement = document.getElementById(`valve${id}-indicator`);
  
  if (statusElement && indicatorElement) {
    statusElement.textContent = open ? 'Open' : 'Closed';
    indicatorElement.className = `status-indicator ${open ? 'status-on' : 'status-off'}`;
  }
  
  // Send command to ESP32
  const command = open ? 'open' : 'close';
  sendValveCommand(id, command);
  
  showNotification(`Valve ${id} ${open ? 'opened' : 'closed'}`, 'success');
}

function sendValveCommand(valveId, command) {
  // In a real implementation, this would send a command to the ESP32
  console.log(`Sending command to valve ${valveId}: ${command}`);
  
  // Example: fetch(`http://${ESP32_IP}/valve/${valveId}/${command}`, { method: 'GET' })
  //   .then(response => response.json())
  //   .then(data => console.log(data))
  //   .catch(error => console.error('Error:', error));
}

function renderValves() {
  const overviewSection = document.getElementById('overview');
  
  // Remove existing valve cards
  const existingValveCards = overviewSection.querySelectorAll('.valve-card, .add-valve-btn');
  existingValveCards.forEach(card => card.remove());
  
  // Add valve cards
  valves.forEach(valve => {
    const valveCard = document.createElement('div');
    valveCard.className = 'valve-card';
    valveCard.innerHTML = `
      <div class="valve-header">
        <div class="valve-title">
          <i class="fas fa-faucet"></i> <span>${valve.name}</span>
        </div>
        <button class="delete-valve" onclick="deleteValve(${valve.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
      <div class="valve-status">
        <span>Status: <strong id="valve${valve.id}-status">${valve.status ? 'Open' : 'Closed'}</strong></span>
        <span class="status-indicator ${valve.status ? 'status-on' : 'status-off'}" id="valve${valve.id}-indicator"></span>
      </div>
      <div class="valve-controls">
        <button class="valve-btn open-btn" onclick="toggleValve(${valve.id}, true)">
          <i class="fas fa-faucet"></i> Open
        </button>
        <button class="valve-btn close-btn" onclick="toggleValve(${valve.id}, false)">
          <i class="fas fa-faucet-drip"></i> Close
        </button>
      </div>
    `;
    
    // Insert before the add valve button
    overviewSection.appendChild(valveCard);
  });
  
  // Add the "Add New Valve" button at the end
  const addValveBtn = document.createElement('div');
  addValveBtn.className = 'add-valve-btn';
  addValveBtn.onclick = openValveModal;
  addValveBtn.innerHTML = `
    <i class="fas fa-plus-circle"></i>
    <span>Add New Valve</span>
  `;
  overviewSection.appendChild(addValveBtn);
}

// Initialize valves on page load
document.addEventListener('DOMContentLoaded', function() {
  renderValves();
});

// Demo updates for other cards
setInterval(() => {
  const mainTank = Math.floor(Math.random() * 100);
  const robotTank = Math.floor(Math.random() * 100);
  const battery = Math.floor(Math.random() * 100);
  const ambientTemp = 20 + Math.floor(Math.random() * 15);
  const humidity = Math.floor(Math.random() * 100);
  
  // Update with animation
  document.getElementById('mainTank').innerText = mainTank + '%';
  document.getElementById('robotTank').innerText = robotTank + '%';
  document.getElementById('battery').innerText = battery + '%';
  document.getElementById('ambientTemp').innerText = ambientTemp + '°C';
  document.getElementById('humidity').innerText = humidity + '%';
  
  // Update progress bars
  document.getElementById('mainTankProgress').style.width = mainTank + '%';
  document.getElementById('robotTankProgress').style.width = robotTank + '%';
  document.getElementById('batteryProgress').style.width = battery + '%';
  
  // Add animation to updated values
  document.getElementById('mainTank').classList.add('updated');
  document.getElementById('robotTank').classList.add('updated');
  document.getElementById('battery').classList.add('updated');
  document.getElementById('ambientTemp').classList.add('updated');
  document.getElementById('humidity').classList.add('updated');
  
  setTimeout(() => {
    document.getElementById('mainTank').classList.remove('updated');
    document.getElementById('robotTank').classList.remove('updated');
    document.getElementById('battery').classList.remove('updated');
    document.getElementById('ambientTemp').classList.remove('updated');
    document.getElementById('humidity').classList.remove('updated');
  }, 500);
}, 5000);

// Alert system with WhatsApp integration
setInterval(() => {
  const alertBox = document.getElementById('alertBox');
  const alerts = [
    {msg: "Soil Moisture Low in Section B!", type: "warning"},
    {msg: "Robot Tank Empty! Please refill.", type: "error"},
    {msg: "Main Tank at 20% - Consider refilling soon", type: "warning"},
    {msg: ""}
  ];
  const alert = alerts[Math.floor(Math.random() * alerts.length)];
  
  if(alert.msg){ 
    alertBox.innerText = alert.msg; 
    alertBox.style.display = 'block';
    
    // Update alert style based on type
    if (alert.type === "error") {
      alertBox.style.background = "rgba(253, 232, 232, 0.9)";
      alertBox.style.color = "#c53030";
      alertBox.style.borderLeft = "4px solid #f56565";
    } else if (alert.type === "warning") {
      alertBox.style.background = "rgba(255, 243, 205, 0.9)";
      alertBox.style.color = "#856404";
      alertBox.style.borderLeft = "4px solid #ffc107";
    }
    
    // Send WhatsApp alert if enabled
    if (whatsappEnabled && whatsappNumber) {
      const whatsappMessage = ` 🔔 AgroSmart Alert: ${alert.msg}`;
      sendWhatsAppMessage(whatsappMessage);
    }
  } else {
    alertBox.style.display = 'none';
  }
}, 7000);

// Initial update
setTimeout(() => {
  document.getElementById('mainTank').innerText = '85%';
  document.getElementById('robotTank').innerText = '45%';
  document.getElementById('battery').innerText = '92%';
  document.getElementById('ambientTemp').innerText = '24°C';
  document.getElementById('humidity').innerText = '65%';
  
  document.getElementById('mainTankProgress').style.width = '85%';
  document.getElementById('robotTankProgress').style.width = '45%';
  document.getElementById('batteryProgress').style.width = '92%';
}, 100);

// Event listeners for settings
document.getElementById('smsToggle').addEventListener('change', function() {
  whatsappEnabled = this.checked;
  saveSettings();
  showNotification(translateMessage(whatsappEnabled ? "whatsapp_enabled" : "whatsapp_disabled"), "info");
});

document.getElementById('smsNumber').addEventListener('change', function() {
  whatsappNumber = this.value;
  saveSettings();
});

// Load settings on page load
window.addEventListener('load', function() {
  loadSettings();
});

async function uploadLeaf(){
  const input = document.getElementById("leafInput");
  if(!input.files.length){
    showNotification("Please select an image", "error");
    return;
  }
  
  const file = input.files[0];
  const preview = document.getElementById("leafPreview");
  const result = document.getElementById("leafResult");

  // Show preview
  const reader = new FileReader();
  reader.onload = e => {
    preview.innerHTML = `<img src="${e.target.result}" style="max-width:100%; border-radius:12px;">`;
  };
  reader.readAsDataURL(file);

  // Upload to backend
  const formData = new FormData();
  formData.append("file", file);
  result.innerHTML = "⏳ Detecting...";

  try {
    const res = await fetch("http://127.0.0.1:5000/predict", { method:"POST", body: formData });
    if(!res.ok) throw new Error("Server error");
    const data = await res.json();
    result.innerHTML = `🌱 Detected: <strong>${data.disease}</strong><br>Confidence: ${(data.confidence*100).toFixed(2)}%`;
  } catch(err){
    console.error(err);
    result.innerHTML = "❌ Detection failed";
  }
}

// ================== FIXED THRESHOLDS ==================
const ALERT_THRESHOLDS = {
  robotTank: 20,     // %
  battery: 15,       // %
  tempHigh: 28,      // °C
  tempLow: 17,       // °C
  humHigh: 75,       // %
  humLow: 35         // %
};

// ✅ Your backend URL (Flask)
const API_BASE = "http://127.0.0.1:5000";

// ================== SETTINGS ==================
function loadSMSSettings() {
  const s = JSON.parse(localStorage.getItem('smsSettings') || '{}');
  document.getElementById('smsNumber').value = s.phone || '';
  document.getElementById('smsToggle').checked = !!s.enabled;
}

function saveSMSSettings() {
  const s = {
    phone: document.getElementById('smsNumber').value.trim(),
    enabled: document.getElementById('smsToggle').checked,
  };
  localStorage.setItem('smsSettings', JSON.stringify(s));
}

document.querySelectorAll('#settings input').forEach(el => {
  el.addEventListener('change', saveSMSSettings);
});
loadSMSSettings();

// ================== SMS REQUEST ==================
async function sendSmsRequest(to, body, metric=null) {
  try {
    const resp = await fetch(`http://127.0.0.1:5000/api/send-sms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, body, metric })
    });
    return await resp.json();
  } catch (err) {
    console.error("Error sending SMS:", err);
  }
}

async function testSMS() {
  saveSMSSettings();
  const s = JSON.parse(localStorage.getItem('smsSettings') || '{}');
  if (!s.phone) return alert("Enter phone number first");

  try {
    const resp = await fetch(`http://127.0.0.1:5000/api/test-sms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: s.phone })
    });
    const j = await resp.json();
    alert(j.ok ? "Test SMS sent" : "Failed: " + j.error);
  } catch (err) {
    alert("Error sending test SMS");
    console.error(err);
  }
}

// ================== SENSOR UPDATES ==================
function updateSensorValues({ robotTank, battery, ambientTemp, humidity }) {
  if (robotTank !== undefined) {
    document.getElementById('robotTank').innerText = robotTank + "%";
    document.getElementById('robotTankProgress').style.width = robotTank + "%";
    checkAlert("robotTank", robotTank);
  }
  if (battery !== undefined) {
    document.getElementById('battery').innerText = battery + "%";
    document.getElementById('batteryProgress').style.width = battery + "%";
    checkAlert("battery", battery);
  }
  if (ambientTemp !== undefined) {
    document.getElementById('ambientTemp').innerText = ambientTemp + "°C";
    checkAlert("ambientTemp", ambientTemp);
  }
  if (humidity !== undefined) {
    document.getElementById('humidity').innerText = humidity + "%";
    checkAlert("humidity", humidity);
  }
}

// ================== ALERT CHECK ==================
function checkAlert(metric, value) {
  const s = JSON.parse(localStorage.getItem('smsSettings') || '{}');
  if (!s.enabled || !s.phone) return;

  let send = false;
  let msg = "";

  if (metric === "robotTank" && value <= ALERT_THRESHOLDS.robotTank) {
    send = true; msg = `ALERT: Robot Tank low (${value}%)`;
  }
  if (metric === "battery" && value <= ALERT_THRESHOLDS.battery) {
    send = true; msg = `ALERT: Battery low (${value}%)`;
  }
  if (metric === "ambientTemp") {
    if (value >= ALERT_THRESHOLDS.tempHigh) {
      send = true; msg = `ALERT: Temp high (${value}°C)`;
    } else if (value <= ALERT_THRESHOLDS.tempLow) {
      send = true; msg = `ALERT: Temp low (${value}°C)`;
    }
  }
  if (metric === "humidity") {
    if (value >= ALERT_THRESHOLDS.humHigh) {
      send = true; msg = `ALERT: Humidity high (${value}%)`;
    } else if (value <= ALERT_THRESHOLDS.humLow) {
      send = true; msg = `ALERT: Humidity low (${value}%)`;
    }
  }

  if (send) {
    sendSmsRequest(s.phone, msg, metric);
  }
}

// ================== DEMO (random values every 15s) ==================
setInterval(() => {
  updateSensorValues({
    robotTank: Math.floor(Math.random()*100),
    battery: Math.floor(Math.random()*100),
    ambientTemp: (Math.random()*15 + 15).toFixed(1),
    humidity: Math.floor(Math.random()*100)
  });
}, 15000);