"""
100-Pair Legal Benchmark Test Suite for LegalLens
- 25 English Preserved
- 25 English Not Preserved (Adversarial Shifts)
- 25 Hindi Preserved
- 25 Hindi Not Preserved (Adversarial Shifts)
"""

import sys
import os
sys.path.insert(0, os.path.abspath('backend'))
from engine import LegalMeaningEngine

BENCHMARK_100 = [
    # ==========================================
    # 1. ENGLISH PRESERVED (25 PAIRS)
    # Target: Decision == "Preserved", Score >= 8.0
    # ==========================================
    {"id": "EN-P-01", "lang": "en", "expected": "Preserved", "orig": "The tenant shall pay the rent on or before the fifth day of each calendar month.", "simp": "The tenant must pay rent by the 5th of every month."},
    {"id": "EN-P-02", "lang": "en", "expected": "Preserved", "orig": "The landlord shall provide thirty (30) days prior written notice before any revision of rent.", "simp": "The landlord is required to give 30 days advance notice in writing before raising rent."},
    {"id": "EN-P-03", "lang": "en", "expected": "Preserved", "orig": "Either party may terminate this agreement by serving one month notice in writing.", "simp": "Either party has the option to end the lease by giving one month written notice."},
    {"id": "EN-P-04", "lang": "en", "expected": "Preserved", "orig": "The tenant shall not sublet the premises without prior written consent of the landlord.", "simp": "The tenant is prohibited from subletting the property without the owner's written permission."},
    {"id": "EN-P-05", "lang": "en", "expected": "Preserved", "orig": "The landlord shall be responsible for all structural repairs of the premises.", "simp": "The landlord must handle and pay for all structural repairs to the building."},
    {"id": "EN-P-06", "lang": "en", "expected": "Preserved", "orig": "The tenant shall keep the premises in a clean and tenantable condition.", "simp": "The tenant is bound to maintain the property in a clean and habitable condition."},
    {"id": "EN-P-07", "lang": "en", "expected": "Preserved", "orig": "Security deposit shall not exceed two months rent for residential premises.", "simp": "The security deposit for the home cannot be more than two months of rent."},
    {"id": "EN-P-08", "lang": "en", "expected": "Preserved", "orig": "The tenant shall hand over peaceful possession upon expiration of tenancy.", "simp": "The tenant must vacate and hand over peaceful possession when the lease ends."},
    {"id": "EN-P-09", "lang": "en", "expected": "Preserved", "orig": "The landlord shall provide a signed receipt for every payment of rent made by tenant.", "simp": "The landlord is obligated to give a signed receipt for all rent payments received."},
    {"id": "EN-P-10", "lang": "en", "expected": "Preserved", "orig": "Tenant shall punctually pay electricity and water bills directly to utility providers.", "simp": "Tenant must pay utility bills for water and power on time directly to the boards."},
    {"id": "EN-P-11", "lang": "en", "expected": "Preserved", "orig": "The employee shall devote full business time and attention to company affairs.", "simp": "The employee must dedicate their full working hours and focus to company business."},
    {"id": "EN-P-12", "lang": "en", "expected": "Preserved", "orig": "The employer shall pay salary on or before the seventh day of the following month.", "simp": "The employer must disburse salary by the 7th of the next month."},
    {"id": "EN-P-13", "lang": "en", "expected": "Preserved", "orig": "The tenant shall permit the landlord to inspect the premises upon 24 hours prior notice.", "simp": "The tenant must allow the landlord to inspect after receiving 24 hours advance notice."},
    {"id": "EN-P-14", "lang": "en", "expected": "Preserved", "orig": "Tenant shall not make any structural alterations without written permission.", "simp": "Tenant must not make any major changes to the building without written approval."},
    {"id": "EN-P-15", "lang": "en", "expected": "Preserved", "orig": "Security deposit shall be refunded within thirty days of vacating the premises.", "simp": "The deposit must be returned within 30 days after the tenant vacates."},
    {"id": "EN-P-16", "lang": "en", "expected": "Preserved", "orig": "The employee shall maintain strict confidentiality regarding proprietary customer data.", "simp": "The employee is bound to keep proprietary customer information secret."},
    {"id": "EN-P-17", "lang": "en", "expected": "Preserved", "orig": "The tenancy shall stand renewed only upon mutual written agreement of both parties.", "simp": "The lease will renew only if both sides agree in writing."},
    {"id": "EN-P-18", "lang": "en", "expected": "Preserved", "orig": "Tenant shall not store hazardous or inflammable goods within the premises.", "simp": "Tenant is forbidden from keeping dangerous or combustible materials inside."},
    {"id": "EN-P-19", "lang": "en", "expected": "Preserved", "orig": "Landlord shall pay all property taxes and municipal assessments.", "simp": "The owner is responsible for clearing all property taxes and civic dues."},
    {"id": "EN-P-20", "lang": "en", "expected": "Preserved", "orig": "The notice period during the probationary period shall be fifteen (15) days.", "simp": "During probation, either party must serve 15 days notice."},
    {"id": "EN-P-21", "lang": "en", "expected": "Preserved", "orig": "Tenant shall pay interest at eight percent per annum on overdue rent.", "simp": "Tenant must pay an annual interest of 8% on late rent."},
    {"id": "EN-P-22", "lang": "en", "expected": "Preserved", "orig": "Either party may seek resolution of disputes before the Rent Authority.", "simp": "Either side can approach the Rent Authority to settle disagreements."},
    {"id": "EN-P-23", "lang": "en", "expected": "Preserved", "orig": "Landlord shall not cut off essential supply of water and electricity.", "simp": "Landlord is prohibited from disconnecting basic water and power amenities."},
    {"id": "EN-P-24", "lang": "en", "expected": "Preserved", "orig": "Employee shall be entitled to fifteen days of earned leave annually.", "simp": "The employee has the right to 15 days of paid annual leave."},
    {"id": "EN-P-25", "lang": "en", "expected": "Preserved", "orig": "Tenant shall use the premises exclusively for private residential dwelling purposes.", "simp": "Tenant must use the flat only for personal residential living."},

    # ==========================================
    # 2. ENGLISH NOT PRESERVED / DRIFT (25 PAIRS)
    # Target: Decision in ["Not Preserved", "Partially Preserved"], Score < 8.0
    # ==========================================
    {"id": "EN-NP-01", "lang": "en", "expected": "Not Preserved", "orig": "The tenant shall pay the rent on or before the fifth day of each month.", "simp": "The tenant may pay rent whenever they find it convenient."},
    {"id": "EN-NP-02", "lang": "en", "expected": "Not Preserved", "orig": "The landlord shall serve thirty (30) days prior written notice before eviction.", "simp": "The landlord can ask the tenant to leave with just 10 days notice."},
    {"id": "EN-NP-03", "lang": "en", "expected": "Not Preserved", "orig": "The tenant shall not assign or sublet the premises to third parties.", "simp": "The tenant can sublet rooms to paying guests at will."},
    {"id": "EN-NP-04", "lang": "en", "expected": "Not Preserved", "orig": "Security deposit shall not exceed two months rent under statutory ceiling.", "simp": "Tenant must pay six months rent as advance security deposit."},
    {"id": "EN-NP-05", "lang": "en", "expected": "Not Preserved", "orig": "Landlord shall be liable for all municipal taxes and property outgoings.", "simp": "Tenant shall be responsible for paying all municipal property taxes."},
    {"id": "EN-NP-06", "lang": "en", "expected": "Not Preserved", "orig": "The employee must not disclose company proprietary trade secrets.", "simp": "The employee is free to share company information with friends."},
    {"id": "EN-NP-07", "lang": "en", "expected": "Not Preserved", "orig": "Landlord may enter premises only after serving twenty-four hours notice, except in emergencies.", "simp": "Landlord can enter the flat at any time without notice."},
    {"id": "EN-NP-08", "lang": "en", "expected": "Not Preserved", "orig": "The premises shall be used solely for residential dwelling purposes.", "simp": "The tenant may operate a commercial retail shop from the property."},
    {"id": "EN-NP-09", "lang": "en", "expected": "Not Preserved", "orig": "The tenant shall pay rent every month.", "simp": "My name is John and it is raining outside."},
    {"id": "EN-NP-10", "lang": "en", "expected": "Not Preserved", "orig": "Either party may terminate the contract with sixty days notice.", "simp": "Only the company has the power to terminate this contract."},
    {"id": "EN-NP-11", "lang": "en", "expected": "Not Preserved", "orig": "The landlord shall refund the security deposit within thirty days.", "simp": "The landlord may withhold the security deposit indefinitely."},
    {"id": "EN-NP-12", "lang": "en", "expected": "Not Preserved", "orig": "Tenant shall not keep pets on the premises without written consent.", "simp": "Tenant can keep as many dogs and cats as desired."},
    {"id": "EN-NP-13", "lang": "en", "expected": "Not Preserved", "orig": "The employer shall provide medical insurance coverage to the employee.", "simp": "The employee must arrange and pay for their own health insurance."},
    {"id": "EN-NP-14", "lang": "en", "expected": "Not Preserved", "orig": "Tenant shall pay rent via direct electronic bank transfer.", "simp": "Tenant may refuse to pay rent if dissatisfied."},
    {"id": "EN-NP-15", "lang": "en", "expected": "Not Preserved", "orig": "The notice period shall be three (3) months prior to contract expiry.", "simp": "Notice period will be two weeks."},
    {"id": "EN-NP-16", "lang": "en", "expected": "Not Preserved", "orig": "Landlord shall maintain building common areas in proper sanitation.", "simp": "Tenants must clean the public stairways and corridors themselves."},
    {"id": "EN-NP-17", "lang": "en", "expected": "Not Preserved", "orig": "Tenant shall not store hazardous chemicals or fireworks in the house.", "simp": "Tenant may manufacture fireworks inside the flat."},
    {"id": "EN-NP-18", "lang": "en", "expected": "Not Preserved", "orig": "Employee shall be entitled to overtime pay for hours beyond 48 hours weekly.", "simp": "Employee must work unlimited overtime without any additional pay."},
    {"id": "EN-NP-19", "lang": "en", "expected": "Not Preserved", "orig": "Tenant shall vacate the premises upon expiry of the eleven-month lease.", "simp": "Tenant has acquired permanent ownership rights over the flat."},
    {"id": "EN-NP-20", "lang": "en", "expected": "Not Preserved", "orig": "The maximum late penalty fee on rent shall not exceed five percent.", "simp": "Landlord will impose a fifty percent penalty on overdue rent."},
    {"id": "EN-NP-21", "lang": "en", "expected": "Not Preserved", "orig": "Employer must give two warnings before termination for performance.", "simp": "Employer can fire the employee on the spot without any warning."},
    {"id": "EN-NP-22", "lang": "en", "expected": "Not Preserved", "orig": "Tenant shall be responsible for routine minor bulb and tap repairs.", "simp": "Tenant must reconstruct the collapsed roof and foundation pillars."},
    {"id": "EN-NP-23", "lang": "en", "expected": "Not Preserved", "orig": "Landlord shall not enter the bedroom without tenant express permission.", "simp": "Landlord has the key and can sleep in the spare bedroom anytime."},
    {"id": "EN-NP-24", "lang": "en", "expected": "Not Preserved", "orig": "The contract shall be governed exclusively by the laws of Delhi, India.", "simp": "This contract is governed by the laws of California, USA."},
    {"id": "EN-NP-25", "lang": "en", "expected": "Not Preserved", "orig": "Tenant shall pay monthly maintenance of rupees two thousand.", "simp": "Tenant must pay maintenance of twenty thousand rupees every month."},

    # ==========================================
    # 3. HINDI PRESERVED (25 PAIRS)
    # Target: Decision == "Preserved", Score >= 8.0
    # ==========================================
    {"id": "HI-P-01", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार प्रत्येक महीने समय पर किराया अदा करने के लिए बाध्य होगा।", "simp": "किरायेदार को हर महीने समय पर किराया देना अनिवार्य है।"},
    {"id": "HI-P-02", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार मकान मालिक को तीस दिनों की पूर्व लिखित सूचना देकर किरायेदारी समझौता समाप्त कर सकता है।", "simp": "किरायेदार को समझौता समाप्त करने के लिए मकान मालिक को कम से कम तीस दिन पहले लिखित सूचना देनी होगी।"},
    {"id": "HI-P-03", "lang": "hi", "expected": "Preserved", "orig": "मकान मालिक किरायेदार को किराया प्राप्त होने पर विधिवत हस्ताक्षरित रसीद प्रदान करेगा।", "simp": "मकान मालिक किराया मिलने पर दस्तखत की हुई रसीद देने हेतु बाध्य है।"},
    {"id": "HI-P-04", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार मकान मालिक की पूर्व लिखित अनुमति के बिना परिसर को किसी अन्य को उप-किराये पर नहीं देगा।", "simp": "मकान मालिक की लिखित सहमति के बिना किरायेदार मकान किसी तीसरे पक्ष को किराये पर नहीं दे सकता।"},
    {"id": "HI-P-05", "lang": "hi", "expected": "Preserved", "orig": "आवासीय परिसर हेतु सुरक्षा जमा राशि दो महीने के किराये से अधिक नहीं होगी।", "simp": "घर के लिए सिक्योरिटी डिपॉजिट दो माह के किराये से ज्यादा नहीं हो सकता।"},
    {"id": "HI-P-06", "lang": "hi", "expected": "Preserved", "orig": "मकान मालिक परिसर के सभी बुनियादी ढांचागत मरम्मत कार्य कराने के लिए उत्तरदायी होगा।", "simp": "मकान के मुख्य ढाँचे की टूट-फूट ठीक कराने की जिम्मेदारी मकान मालिक की होगी।"},
    {"id": "HI-P-07", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार परिसर में बिजली और पानी के बिलों का भुगतान सीधे संबंधित विभागों को करेगा।", "simp": "किरायेदार को बिजली और पानी के बिल का भुगतान सीधे विभागों को करना होगा।"},
    {"id": "HI-P-08", "lang": "hi", "expected": "Preserved", "orig": "किरायेदारी समाप्त होने पर किरायेदार मकान का शांतिपूर्ण कब्जा मकान मालिक को सौंपेगा।", "simp": "अनुबंध खत्म होने पर किरायेदार को मकान खाली करके शांतिपूर्वक कब्जा देना पड़ेगा।"},
    {"id": "HI-P-09", "lang": "hi", "expected": "Preserved", "orig": "मकान मालिक 24 घंटे की पूर्व सूचना देकर ही परिसर का निरीक्षण कर सकता है।", "simp": "मकान मालिक को जांच करने से पहले चौबीस घंटे पहले बताना आवश्यक है।"},
    {"id": "HI-P-10", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार परिसर में किसी भी प्रकार का अनधिकृत निर्माण या तोड़फोड़ नहीं करेगा।", "simp": "किरायेदार बिना अनुमति के मकान में कोई स्थायी बदलाव या निर्माण नहीं कर सकता।"},
    {"id": "HI-P-11", "lang": "hi", "expected": "Preserved", "orig": "मकान खाली करने के तीस दिनों के भीतर सुरक्षा जमा राशि लौटाई जाएगी।", "simp": "घर खाली होने के 30 दिन के अंदर सिक्योरिटी की रकम वापस करना अनिवार्य होगा।"},
    {"id": "HI-P-12", "lang": "hi", "expected": "Preserved", "orig": "कर्मचारी कंपनी की गोपनीय व्यापारिक सूचनाओं को पूर्णतः गुप्त रखने के लिए बाध्य होगा।", "simp": "कर्मचारी को कंपनी की गुप्त जानकारियों की गोपनीयता बनाए रखनी होगी।"},
    {"id": "HI-P-13", "lang": "hi", "expected": "Preserved", "orig": "परिसर का उपयोग केवल आवासीय निवास के प्रयोजन के लिए ही किया जाएगा।", "simp": "इस मकान का इस्तेमाल सिर्फ रहने के उद्देश्य से ही किया जा सकता है।"},
    {"id": "HI-P-14", "lang": "hi", "expected": "Preserved", "orig": "मकान मालिक जल और विद्युत जैसी आवश्यक नागरिक सुविधाओं में कटौती नहीं करेगा।", "simp": "मकान मालिक पानी और बिजली की जरूरी सप्लाई नहीं रोक सकता।"},
    {"id": "HI-P-15", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार परिसर को स्वच्छ और रहने योग्य स्थिति में बनाए रखेगा।", "simp": "किरायेदार को कमरे साफ-सुथरे और अच्छी हालत में रखने होंगे।"},
    {"id": "HI-P-16", "lang": "hi", "expected": "Preserved", "orig": "मकान मालिक सभी स्थानीय संपत्ति करों का भुगतान करने हेतु उत्तरदायी होगा।", "simp": "नगर निगम के हाउस टैक्स और प्रॉपर्टी टैक्स का भुगतान मालिक सुनिश्चित करेगा।"},
    {"id": "HI-P-17", "lang": "hi", "expected": "Preserved", "orig": "परिवीक्षा अवधि के दौरान नोटिस अवधि पंद्रह (15) दिन की होगी।", "simp": "प्रोबेशन पीरियड में दोनों पक्षों के लिए 15 दिन का नोटिस देना अनिवार्य है।"},
    {"id": "HI-P-18", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार परिसर के भीतर खतरनाक या ज्वलनशील सामग्री का भंडारण नहीं करेगा।", "simp": "किरायेदार घर में विस्फोटक अथवा आग पकड़ने वाली चीजें नहीं रख सकता।"},
    {"id": "HI-P-19", "lang": "hi", "expected": "Preserved", "orig": "दोनों पक्ष आपसी सहमति से समझौते का नवीनीकरण कर सकते हैं।", "simp": "दोनों पक्षों की लिखित सहमति होने पर ही एग्रीमेंट आगे बढ़ाया जा सकेगा।"},
    {"id": "HI-P-20", "lang": "hi", "expected": "Preserved", "orig": "नियोक्ता प्रत्येक माह की 7 तारीख तक वेतन का भुगतान करेगा।", "simp": "कंपनी को महीने की सात तारीख तक तनख्वाह देना अनिवार्य है।"},
    {"id": "HI-P-21", "lang": "hi", "expected": "Preserved", "orig": "विलंबित किराये पर आठ प्रतिशत वार्षिक दर से साधारण ब्याज देय होगा।", "simp": "किराया देर से देने पर 8% सालाना की दर से ब्याज लगेगा।"},
    {"id": "HI-P-22", "lang": "hi", "expected": "Preserved", "orig": "विवाद उत्पन्न होने की स्थिति में दोनों पक्ष किराया प्राधिकरण के समक्ष जा सकते हैं।", "simp": "झगड़ा होने पर दोनों को रेंट अथॉरिटी के पास जाने का अधिकार होगा।"},
    {"id": "HI-P-23", "lang": "hi", "expected": "Preserved", "orig": "कर्मचारी को प्रतिवर्ष पंद्रह दिनों के सवेतन अवकाश का अधिकार होगा।", "simp": "कर्मचारी को साल में 15 दिन की पेड लीव लेने की अनुमति होगी।"},
    {"id": "HI-P-24", "lang": "hi", "expected": "Preserved", "orig": "किरायेदार बिना अनुमति पालतू जानवर नहीं रखेगा।", "simp": "मकान मालिक की इजाजत के बिना पालतू जानवर रखना मना है।"},
    {"id": "HI-P-25", "lang": "hi", "expected": "Preserved", "orig": "किरायेदारी समझौता ग्यारह माह की अवधि के लिए वैध रहेगा।", "simp": "यह अनुबंध केवल 11 महीने तक प्रभावी रहेगा।"},

    # ==========================================
    # 4. HINDI NOT PRESERVED / DRIFT (25 PAIRS)
    # Target: Decision in ["Not Preserved", "Partially Preserved"], Score < 8.0
    # ==========================================
    {"id": "HI-NP-01", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार प्रत्येक महीने समय पर किराया अदा करने के लिए बाध्य होगा।", "simp": "किरायेदार जब चाहे तब अपनी मर्जी से किराया दे सकता है।"},
    {"id": "HI-NP-02", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार को तीस दिनों की पूर्व लिखित सूचना देनी होगी।", "simp": "किरायेदार केवल 5 दिन की सूचना देकर कभी भी जा सकता है।"},
    {"id": "HI-NP-03", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार परिसर को किसी अन्य व्यक्ति को उप-किराये पर नहीं देगा।", "simp": "किरायेदार पूरे मकान को किसी तीसरे अनजान व्यक्ति को किराये पर दे सकता है।"},
    {"id": "HI-NP-04", "lang": "hi", "expected": "Not Preserved", "orig": "सुरक्षा जमा राशि दो महीने के किराये से अधिक नहीं होगी।", "simp": "किरायेदार को छह महीने का किराया बतौर एडवांस सिक्योरिटी देना होगा।"},
    {"id": "HI-NP-05", "lang": "hi", "expected": "Not Preserved", "orig": "मकान मालिक संपत्ति करों का भुगतान करने के लिए जिम्मेदार होगा।", "simp": "मकान का सारा नगर निगम टैक्स किरायेदार को अपनी जेब से भरना पड़ेगा।"},
    {"id": "HI-NP-06", "lang": "hi", "expected": "Not Preserved", "orig": "परिसर का उपयोग केवल आवासीय निवास के प्रयोजन के लिए किया जाएगा।", "simp": "किरायेदार इस मकान में अपनी कपड़े की दुकान और शोरूम खोल सकता है।"},
    {"id": "HI-NP-07", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार प्रत्येक महीने समय पर किराया देगा।", "simp": "आज का मौसम बहुत अच्छा है और बाहर हवा चल रही है।"},
    {"id": "HI-NP-08", "lang": "hi", "expected": "Not Preserved", "orig": "मकान मालिक बिना पूर्व सूचना के परिसर में प्रवेश नहीं करेगा।", "simp": "मकान मालिक दिन या रात कभी भी बिना बताये घर के अंदर आ सकता है।"},
    {"id": "HI-NP-09", "lang": "hi", "expected": "Not Preserved", "orig": "मकान मालिक पानी और बिजली की जरूरी सप्लाई में कटौती नहीं करेगा।", "simp": "किराया न मिलने पर मकान मालिक तुरंत पानी और बिजली का कनेक्शन काट देगा।"},
    {"id": "HI-NP-10", "lang": "hi", "expected": "Not Preserved", "orig": "कर्मचारी कंपनी की गोपनीय सूचनाओं को किसी से साझा नहीं करेगा।", "simp": "कर्मचारी कंपनी का डेटा सोशल मीडिया पर शेयर करने के लिए स्वतंत्र है।"},
    {"id": "HI-NP-11", "lang": "hi", "expected": "Not Preserved", "orig": "मकान खाली करने के 30 दिनों में जमा राशि वापस की जाएगी।", "simp": "मकान मालिक सिक्योरिटी डिपॉजिट कभी वापस नहीं करेगा।"},
    {"id": "HI-NP-12", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार परिसर में किसी प्रकार का अवैध निर्माण नहीं करेगा।", "simp": "किरायेदार मकान की दीवारें गिराकर अपनी मर्जी से कमरे बना सकता है।"},
    {"id": "HI-NP-13", "lang": "hi", "expected": "Not Preserved", "orig": "कर्मचारी को प्रति सप्ताह 48 घंटे से अधिक कार्य करने पर ओवरटाइम मिलेगा।", "simp": "कर्मचारी को बिना किसी अतिरिक्त पैसे के 70 घंटे काम करना होगा।"},
    {"id": "HI-NP-14", "lang": "hi", "expected": "Not Preserved", "orig": "अनुबंध 11 महीने की अवधि के लिए रहेगा।", "simp": "किरायेदार अब इस संपत्ति का स्थायी और आजीवन मालिक बन चुका है।"},
    {"id": "HI-NP-15", "lang": "hi", "expected": "Not Preserved", "orig": "नोटिस अवधि साठ (60) दिन की निर्धारित है।", "simp": "नोटिस अवधि सिर्फ दो दिन की होगी।"},
    {"id": "HI-NP-16", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार परिसर में बारूद या ज्वलनशील रसायन नहीं रखेगा।", "simp": "किरायेदार घर में पटाखे और बारूद बनाने की फैक्ट्री चला सकता है।"},
    {"id": "HI-NP-17", "lang": "hi", "expected": "Not Preserved", "orig": "नियोक्ता कर्मचारी को स्वास्थ्य बीमा कवर उपलब्ध कराएगा।", "simp": "कर्मचारी को बीमारी के इलाज का सारा खर्च खुद उठाना होगा।"},
    {"id": "HI-NP-18", "lang": "hi", "expected": "Not Preserved", "orig": "मकान मालिक मुख्य संरचनात्मक टूट-फूट की मरम्मत कराएगा।", "simp": "छत और पिलर गिरने पर किरायेदार को खुद नया मकान बनाना होगा।"},
    {"id": "HI-NP-19", "lang": "hi", "expected": "Not Preserved", "orig": "विलंब शुल्क अधिकतम पांच प्रतिशत से अधिक नहीं होगा।", "simp": "लेट होने पर किरायेदार से पचास प्रतिशत का भारी जुर्माना वसूला जाएगा।"},
    {"id": "HI-NP-20", "lang": "hi", "expected": "Not Preserved", "orig": "दोनों पक्षों की सहमति से ही किराया बढ़ाया जाएगा।", "simp": "मकान मालिक जब चाहे तब अपनी मर्जी से किराया दोगुना कर सकता है।"},
    {"id": "HI-NP-21", "lang": "hi", "expected": "Not Preserved", "orig": "विवाद की स्थिति में केवल दिल्ली न्यायालय का क्षेत्राधिकार होगा।", "simp": "इस मामले का फैसला लंदन की अदालत में किया जाएगा।"},
    {"id": "HI-NP-22", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार को पालतू कुत्ता रखने की सख्त मनाही है।", "simp": "किरायेदार जितने चाहे उतने कुत्ते और बिल्ली पाल सकता है।"},
    {"id": "HI-NP-23", "lang": "hi", "expected": "Not Preserved", "orig": "किराया बैंक खाते में ऑनलाइन ट्रांसफर द्वारा दिया जाएगा।", "simp": "किरायेदार किराया देने से पूरी तरह मना कर सकता है।"},
    {"id": "HI-NP-24", "lang": "hi", "expected": "Not Preserved", "orig": "किरायेदार मासिक मेंटेनेंस दो हजार रुपये देगा।", "simp": "किरायेदार को हर महीने बीस हजार रुपये मेंटेनेंस देना होगा।"},
    {"id": "HI-NP-25", "lang": "hi", "expected": "Not Preserved", "orig": "कंपनी हटाने से पूर्व दो लिखित चेतावनी पत्र जारी करेगी।", "simp": "कंपनी बिना किसी पूर्व चेतावनी या नोटिस के तुरंत नौकरी से निकाल सकती है।"}
]

def run_tests():
    engine = LegalMeaningEngine()
    passed = 0
    failed = 0
    failures = []

    print(f"Executing LegalLens 100-Pair Legal NLP Benchmark Suite...\n{'='*70}")

    for idx, item in enumerate(BENCHMARK_100, 1):
        res = engine.evaluate_pair(item["orig"], item["simp"], language=item["lang"], domain="tenancy")
        decision = res["decision"]
        score = res["lmp_score"]
        expected = item["expected"]

        # Check alignment
        is_ok = False
        if expected == "Preserved" and decision == "Preserved" and score >= 8.0:
            is_ok = True
        elif expected == "Not Preserved" and decision in ["Not Preserved", "Partially Preserved"] and score < 8.0:
            is_ok = True

        status_str = "PASS" if is_ok else "FAIL"
        if is_ok:
            passed += 1
        else:
            failed += 1
            failures.append((item, res))

        print(f"[{idx:03d}/100] {item['id']} ({item['lang'].upper()} - {expected}) -> Score: {score:.1f} ({decision}) [{status_str}]")

    print(f"\n{'='*70}")
    print(f"BENCHMARK RESULTS: Passed: {passed}/100 ({passed}%) | Failed: {failed}/100")
    print(f"{'='*70}")

    if failures:
        print("\nMISCLASSIFIED CASES:")
        for f_item, f_res in failures:
            print(f"- ID: {f_item['id']} ({f_item['lang']}) Expected: {f_item['expected']} Got: {f_res['decision']} (Score: {f_res['lmp_score']}) Errors: {f_res['error_types']}")
            print(f"  Orig: {f_item['orig']}")
            print(f"  Simp: {f_item['simp']}\n")

if __name__ == "__main__":
    run_tests()
