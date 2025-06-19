"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, RotateCcw, Languages, MessageCircle, Sun, Moon } from "lucide-react"

interface Question {
  id: number
  gujarati: string
  english: string
  options: {
    id: string
    gujarati: string
    english: string
  }[]
  responses: {
    [key: string]: {
      gujarati: string
      english: string
    }
  }
}

interface ChatMessage {
  type: "question" | "response" | "user-selection"
  content: string
  timestamp: Date
}

const questions: Question[] = [
  {
    id: 1,
    gujarati: "તમે ક્યાંથી છો?",
    english: "Where are you from?",
    options: [
      { id: "A", gujarati: "અમદાવાદ", english: "Ahmedabad" },
      { id: "B", gujarati: "રાજકોટ", english: "Rajkot" },
      { id: "C", gujarati: "સુરત", english: "Surat" },
      { id: "D", gujarati: "વડોદરા", english: "Vadodara" },
    ],
    responses: {
      A: {
        gujarati: "અમદાવાદ - ગુજરાતની વ્યાપારિક રાજધાની! શું હું ત્યાંના લોકલ બિઝનેસ કે સેવાઓ બતાવું?",
        english: "Ahmedabad - The commercial capital of Gujarat! Should I show you local businesses or services there?",
      },
      B: {
        gujarati: "રાજકોટ - સૌરાષ્ટ્રનું હૃદય! શું તમને ત્યાંની સાંસ્કૃતિક માહિતી જોઈએ છે?",
        english: "Rajkot - The heart of Saurashtra! Would you like cultural information about the place?",
      },
      C: {
        gujarati: "સુરત - ટેક્સટાઇલ અને હીરાની ઉદ્યોગની ઓળખ ધરાવતું શહેર! શું હું ત્યાંના લોકલ બિઝનેસ કે સેવાઓ બતાવું?",
        english: "Surat - City known for textile and diamond industry! Should I show you local businesses or services?",
      },
      D: {
        gujarati: "વડોદરા - સંસ્કૃતિ અને શિક્ષણનું કેન્દ્ર! શું તમને શૈક્ષણિક સંસ્થાઓ વિશે જાણવું છે?",
        english: "Vadodara - Center of culture and education! Would you like to know about educational institutions?",
      },
    },
  },
  {
    id: 2,
    gujarati: "તમને કઈ ભાષા વધુ સમજાય છે?",
    english: "Which language do you understand better?",
    options: [
      { id: "A", gujarati: "ગુજરાતી", english: "Gujarati" },
      { id: "B", gujarati: "હિન્દી", english: "Hindi" },
      { id: "C", gujarati: "અંગ્રેજી", english: "English" },
    ],
    responses: {
      A: {
        gujarati: "ગુજરાતી - સરસ! હવે બધી વાતચીત ગુજરાતી ભાષામાં રહેશે.",
        english: "Gujarati - Great! Now all conversations will be in Gujarati.",
      },
      B: {
        gujarati: "હિન્દી - સમજાયું! હું હિન્દી અને ગુજરાતી બંનેમાં મદદ કરી શકું છું.",
        english: "Hindi - Understood! I can help in both Hindi and Gujarati.",
      },
      C: {
        gujarati: "અંગ્રેજી - ઠીક છે! હું અંગ્રેજી અને ગુજરાતી બંનેમાં જવાબ આપીશ.",
        english: "English - Okay! I will respond in both English and Gujarati.",
      },
    },
  },
  {
    id: 3,
    gujarati: "તમારું હાલનું વ્યવસાય શું છે?",
    english: "What is your current profession?",
    options: [
      { id: "A", gujarati: "વિદ્યાર્થી", english: "Student" },
      { id: "B", gujarati: "નોકરીદાર", english: "Employee" },
      { id: "C", gujarati: "વ્યવસાયિક", english: "Business Owner" },
      { id: "D", gujarati: "ઘરેણું બનાવવાનું કામ", english: "Jewelry Making" },
    ],
    responses: {
      A: {
        gujarati: "વિદ્યાર્થી - શાનદાર! શું તમને કોઈ ખાસ વિષયમાં મદદ જોઈએ છે? અથવા કેરિયર ગાઈડન્સ?",
        english: "Student - Great! Do you need help with any specific subject or career guidance?",
      },
      B: {
        gujarati: "નોકરીદાર - સરસ! શું તમે તમારી સ્કિલ્સ વધારવા માંગો છો અથવા સાઈડ બિઝનેસ શરૂ કરવા માંગો છો?",
        english: "Employee - Great! Do you want to enhance your skills or start a side business?",
      },
      C: {
        gujarati: "વ્યવસાયિક - શું તમે તમારા વ્યવસાયને ઓનલાઈન લાવવા ઈચ્છો છો? હું તમારા માટે કેટલીક ડિજિટલ માર્કેટિંગ ટિપ્સ આપી શકું.",
        english:
          "Business Owner - Do you want to bring your business online? I can give you some digital marketing tips.",
      },
      D: {
        gujarati: "ઘરેણું બનાવવાનું કામ - વાહ! આ તો ગુજરાતની પરંપરાગત કલા છે. શું તમે ઓનલાઈન સેલિંગ શરૂ કરવા માંગો છો?",
        english: "Jewelry Making - Wow! This is a traditional art of Gujarat. Do you want to start online selling?",
      },
    },
  },
  {
    id: 4,
    gujarati: "તમને શામાં રસ છે?",
    english: "What are you interested in?",
    options: [
      { id: "A", gujarati: "ભજન / લોકસંગીત", english: "Bhajan / Folk Music" },
      { id: "B", gujarati: "સામાજિક કાર્યક્રમો", english: "Social Programs" },
      { id: "C", gujarati: "તહેવારો અને સંસ્કૃતિ", english: "Festivals and Culture" },
      { id: "D", gujarati: "ખેડૂત સહાય / કૃષિ માહિતી", english: "Farmer Support / Agriculture Info" },
    ],
    responses: {
      A: {
        gujarati: "ભજન / લોકસંગીત - ગુજરાતના લોકસંગીતની સમૃદ્ધ પરંપરા છે! શું તમને ગરબા, ભજન કે લોકગીતો શીખવા છે?",
        english:
          "Bhajan / Folk Music - Gujarat has a rich tradition of folk music! Do you want to learn Garba, Bhajan or folk songs?",
      },
      B: {
        gujarati: "સામાજિક કાર્યક્રમો - સરસ! શું તમે કોઈ NGO સાથે કામ કરવા માંગો છો અથવા સમુદાયિક સેવા કરવા માંગો છો?",
        english: "Social Programs - Great! Do you want to work with an NGO or do community service?",
      },
      C: {
        gujarati: "તહેવારો અને સંસ્કૃતિ - ગુજરાતના તહેવારો જેમ કે નવરાત્રી, ઉત્તરાયણ અને જનમાષ્ટમીનું મહત્વ ઘણી ઊંડાઈ ધરાવે છે.",
        english:
          "Festivals and Culture - Gujarat's festivals like Navratri, Uttarayan and Janmashtami have deep significance.",
      },
      D: {
        gujarati: "ખેડૂત સહાય - ખેતી ગુજરાતની અર્થવ્યવસ્થાનો આધાર છે! શું તમને આધુનિક ખેતીની તકનીકો જાણવી છે?",
        english:
          "Farmer Support - Agriculture is the backbone of Gujarat's economy! Do you want to know modern farming techniques?",
      },
    },
  },
  {
    id: 5,
    gujarati: "શું તમે ઓનલાઈન ધંધો શરૂ કરવા માંગો છો?",
    english: "Do you want to start an online business?",
    options: [
      { id: "A", gujarati: "હા, શરૂઆત કરવા માંગું છું", english: "Yes, I want to start" },
      { id: "B", gujarati: "પહેલેથી છે, વધારવા માંગું છું", english: "Already have, want to expand" },
      { id: "C", gujarati: "માત્ર માહિતી જોઈએ છે", english: "Just want information" },
      { id: "D", gujarati: "રસ નથી", english: "Not interested" },
    ],
    responses: {
      A: {
        gujarati:
          "શાનદાર વિચાર! તમે WhatsApp Business, Instagram, અને Shopifyનો ઉપયોગ કરીને શરૂઆત કરી શકો છો. પહેલા તમારું પ્રોડક્ટ નક્કી કરો.",
        english:
          "Great idea! You can start using WhatsApp Business, Instagram, and Shopify. First decide your product.",
      },
      B: {
        gujarati: "વાહ! તમે પહેલેથી આગળ છો. હવે ડિજિટલ માર્કેટિંગ, SEO અને સોશિયલ મીડિયા એડ્સ પર ધ્યાન આપો.",
        english: "Wow! You're already ahead. Now focus on digital marketing, SEO and social media ads.",
      },
      C: {
        gujarati: "સમજાયું! ઓનલાઈન બિઝનેસ માટે તમારે વેબસાઈટ, પેમેન્ટ ગેટવે, અને કસ્ટમર સર્વિસની જરૂર પડશે.",
        english: "Understood! For online business you'll need website, payment gateway, and customer service.",
      },
      D: {
        gujarati: "કોઈ વાંધો નથી! શું તમને કોઈ અન્ય વિષયમાં મદદ જોઈએ છે?",
        english: "No problem! Do you need help with any other topic?",
      },
    },
  },
  {
    id: 6,
    gujarati: "તમારા કુળદેવી કોણ છે?",
    english: "Who is your Kul Devi (family deity)?",
    options: [
      { id: "A", gujarati: "આશાપુરા માતાજી", english: "Ashapura Mataji" },
      { id: "B", gujarati: "અંબા માતાજી", english: "Amba Mataji" },
      { id: "C", gujarati: "બહુચર માતાજી", english: "Bahuchar Mataji" },
      { id: "D", gujarati: "ચામુંડા માતાજી", english: "Chamunda Mataji" },
      { id: "E", gujarati: "અન્ય", english: "Other" },
    ],
    responses: {
      A: {
        gujarati:
          "આશાપુરા માતાજી - કચ્છ અને સૌરાષ્ટ્રની પ્રસિદ્ધ કુળદેવી! તેમનું મુખ્ય મંદિર નાડોલ અને માતા નો મઢ ખાતે છે. તેઓ શક્તિ અને સમૃદ્ધિની દેવી છે.",
        english:
          "Ashapura Mataji - Famous Kul Devi of Kutch and Saurashtra! Her main temples are at Nadol and Mata no Madh. She is the goddess of power and prosperity.",
      },
      B: {
        gujarati: "અંબા માતાજી - ગુજરાતની અતિ પ્રાચીન અને શક્તિશાળી દેવી! અંબાજી, ગબ્બર હિલ અને અન્ય સ્થળોએ તેમના પ્રસિદ્ધ મંદિરો છે.",
        english:
          "Amba Mataji - Very ancient and powerful goddess of Gujarat! Her famous temples are at Ambaji, Gabbar Hill and other places.",
      },
      C: {
        gujarati: "બહુચર માતાજી - બેચરાજી ખાતેના પ્રસિદ્ધ મંદિર માટે જાણીતી! તેઓ યાત્રાઓ અને મુસાફરીની રક્ષક દેવી છે.",
        english:
          "Bahuchar Mataji - Known for the famous temple at Becharaji! She is the protective goddess of journeys and travels.",
      },
      D: {
        gujarati: "ચામુંડા માતાજી - ચોટિલા અને પાવાગઢ ખાતે પ્રસિદ્ધ! તેઓ દુષ્ટ શક્તિઓનો નાશ કરનારી અને ભક્તોની રક્ષા કરનારી દેવી છે.",
        english:
          "Chamunda Mataji - Famous at Chotila and Pavagadh! She is the goddess who destroys evil forces and protects devotees.",
      },
      E: {
        gujarati: "અન્ય કુળદેવી પણ ગુજરાતમાં ઘણી પ્રસિદ્ધ છે જેમ કે મેલડી માતા, કોડિયા માતા, રંધેજા માતા વગેરે. દરેકની પોતાની મહિમા છે!",
        english:
          "Other Kul Devis are also famous in Gujarat like Meldi Mata, Kodiya Mata, Randheja Mata etc. Each has their own glory!",
      },
    },
  },
  {
    id: 7,
    gujarati: "તમે કયા પ્રસિદ્ધ કુળદેવી મંદિરે ગયા છો?",
    english: "Which famous Kul Devi temple have you visited?",
    options: [
      { id: "A", gujarati: "અંબાજી મંદિર", english: "Ambaji Temple" },
      { id: "B", gujarati: "પાવાગઢ મંદિર", english: "Pavagadh Temple" },
      { id: "C", gujarati: "બેચરાજી મંદિર", english: "Becharaji Temple" },
      { id: "D", gujarati: "ચોટિલા મંદિર", english: "Chotila Temple" },
      { id: "E", gujarati: "હજુ કોઈ નથી ગયો", english: "Haven't visited any yet" },
    ],
    responses: {
      A: {
        gujarati:
          "અંબાજી - ગુજરાતનું સૌથી પવિત્ર શક્તિપીઠ! અહીં માતાજીની કોઈ મૂર્તિ નથી, માત્ર 'વિશ્વ યંત્ર' છે. લાખો ભક્તો દર વર્ષે દર્શન કરવા આવે છે.",
        english:
          "Ambaji - Gujarat's most sacred Shakti Peeth! There's no idol here, only the 'Vishwa Yantra'. Millions of devotees visit for darshan every year.",
      },
      B: {
        gujarati: "પાવાગઢ - યુનેસ્કો વર્લ્ડ હેરિટેજ સાઈટ! અહીં કાલિકા માતાનું મંદિર છે. પહાડ પર ચઢીને દર્શન કરવાનો અનુભવ અદ્ભુત છે.",
        english:
          "Pavagadh - UNESCO World Heritage Site! Here is the temple of Kalika Mata. The experience of climbing the hill for darshan is amazing.",
      },
      C: {
        gujarati:
          "બેચરાજી - બહુચર માતાજીનું પ્રસિદ્ધ મંદિર! અહીં આવીને લોકો મનોકામના પૂર્ણ થવાની પ્રાર્થના કરે છે. ખાસ કરીને મુસાફરી પહેલાં આશીર્વાદ લેવા આવે છે.",
        english:
          "Becharaji - Famous temple of Bahuchar Mataji! People come here to pray for fulfillment of wishes. Especially come for blessings before traveling.",
      },
      D: {
        gujarati:
          "ચોટિલા - ચામુંડા માતાજીનું પહાડી મંદિર! અહીંથી સુંદર નજારો દેખાય છે. માતાજી અહીં અતિ જાગૃત છે અને ભક્તોની મુરાદો પૂરી કરે છે.",
        english:
          "Chotila - Hill temple of Chamunda Mataji! Beautiful view can be seen from here. Mataji is very awakened here and fulfills devotees' wishes.",
      },
      E: {
        gujarati: "કોઈ વાંધો નથી! ગુજરાતમાં ઘણા પ્રસિદ્ધ કુળદેવી મંદિરો છે. જ્યારે તક મળે ત્યારે જરૂર જજો, માતાજીના દર્શન મળશે!",
        english:
          "No problem! There are many famous Kul Devi temples in Gujarat. When you get a chance, definitely visit, you'll get Mataji's darshan!",
      },
    },
  },
  {
    id: 8,
    gujarati: "નવદુર્ગાના કેટલા રૂપ છે અને તમે કયા વિશે જાણવા માંગો છો?",
    english: "How many forms of Nav Durga are there and which one do you want to know about?",
    options: [
      { id: "A", gujarati: "નવદુર્ગાના ૯ રૂપ વિશે જાણવું છે", english: "Want to know about all 9 forms of Nav Durga" },
      { id: "B", gujarati: "શૈલપુત્રી અને બ્રહ્મચારિણી", english: "Shailputri and Brahmacharini" },
      { id: "C", gujarati: "ચંદ્રઘંટા અને કુષ્માંડા", english: "Chandraghanta and Kushmanda" },
      { id: "D", gujarati: "સ્કંદમાતા અને કાત્યાયની", english: "Skandmata and Katyayani" },
      { id: "E", gujarati: "કાલરાત્રિ, મહાગૌરી અને સિદ્ધિદાત્રી", english: "Kaalratri, Mahagauri and Siddhidatri" },
    ],
    responses: {
      A: {
        gujarati:
          "નવદુર્ગાના ૯ રૂપ છે: ૧)શૈલપુત્રી ૨)બ્રહ્મચારિણી ૩)ચંદ્રઘંટા ૪)કુષ્માંડા ૫)સ્કંદમાતા ૬)કાત્યાયની ૭)કાલરાત્રિ ૮)મહાગૌરી ૯)સિદ્ધિદાત્રી. નવરાત્રિમાં ૯ દિવસ આ ૯ દેવીઓની પૂજા કરવામાં આવે છે.",
        english:
          "Nav Durga has 9 forms: 1)Shailputri 2)Brahmacharini 3)Chandraghanta 4)Kushmanda 5)Skandmata 6)Katyayani 7)Kaalratri 8)Mahagauri 9)Siddhidatri. During Navratri, these 9 goddesses are worshipped for 9 days.",
      },
      B: {
        gujarati:
          "શૈલપુત્રી - પર્વતરાજ હિમાલયની પુત્રી, પાર્વતીનું પ્રથમ રૂપ. બ્રહ્મચારિણી - તપસ્યા અને ભક્તિની દેવી, જેમણે કઠોર તપ કર્યું હતું.",
        english:
          "Shailputri - Daughter of Himalaya, first form of Parvati. Brahmacharini - Goddess of penance and devotion, who performed severe austerities.",
      },
      C: {
        gujarati: "ચંદ્રઘંટા - માથે અર્ધચંદ્ર ધારણ કરનારી, યુદ્ધની દેવી. કુષ્માંડા - બ્રહ્માંડની સર્જક, સૂર્યની જેમ તેજસ્વી.",
        english:
          "Chandraghanta - Bearer of crescent moon on forehead, goddess of war. Kushmanda - Creator of universe, radiant like the sun.",
      },
      D: {
        gujarati: "સ્કંદમાતા - ભગવાન કાર્તિકેયની માતા, કમળ પર બિરાજમાન. કાત્યાયની - મહિષાસુરનો વધ કરનારી, અતિ શક્તિશાળી.",
        english:
          "Skandmata - Mother of Lord Kartikeya, seated on lotus. Katyayani - Slayer of Mahishasura, extremely powerful.",
      },
      E: {
        gujarati:
          "કાલરાત્રિ - કાળા રંગની, દુષ્ટોનો નાશ કરનારી. મહાગૌરી - ગોરા વર્ણની, પવિત્રતાની દેવી. સિદ્ધિદાત્રી - સર્વ સિદ્ધિઓ આપનારી, અંતિમ રૂપ.",
        english:
          "Kaalratri - Dark complexioned, destroyer of evil. Mahagauri - Fair complexioned, goddess of purity. Siddhidatri - Giver of all accomplishments, final form.",
      },
    },
  },
  {
    id: 9,
    gujarati: "નવરાત્રિમાં તમે કયા રંગના કપડાં પહેરવાનું પસંદ કરો છો?",
    english: "Which color clothes do you prefer to wear during Navratri?",
    options: [
      { id: "A", gujarati: "દરરોજ અલગ રંગ પ્રમાણે", english: "Different color each day as per tradition" },
      { id: "B", gujarati: "લાલ અને પીળો", english: "Red and Yellow" },
      { id: "C", gujarati: "લીલો અને નારંગી", english: "Green and Orange" },
      { id: "D", gujarati: "સફેદ અને ગુલાબી", english: "White and Pink" },
      { id: "E", gujarati: "કોઈ ખાસ પસંદગી નથી", english: "No specific preference" },
    ],
    responses: {
      A: {
        gujarati:
          "શાનદાર! નવરાત્રિના ૯ દિવસ માટે ૯ રંગો: ૧)પીળો ૨)લીલો ૩)ભૂખરો ૪)નારંગી ૫)સફેદ ૬)લાલ ૭)આસમાની ૮)ગુલાબી ૯)જાંબુડિયો. દરેક રંગનું પોતાનું મહત્વ છે!",
        english:
          "Excellent! 9 colors for 9 days of Navratri: 1)Yellow 2)Green 3)Grey 4)Orange 5)White 6)Red 7)Sky Blue 8)Pink 9)Purple. Each color has its own significance!",
      },
      B: {
        gujarati:
          "લાલ - શક્તિ અને શૌર્યનો રંગ, માતાજીનો પ્રિય રંગ. પીળો - જ્ઞાન અને પ્રકાશનો રંગ, શૈલપુત્રી માતાનો રંગ. બંને રંગો અતિ શુભ છે!",
        english:
          "Red - Color of power and valor, Mataji's favorite color. Yellow - Color of knowledge and light, color of Shailputri Mata. Both colors are very auspicious!",
      },
      C: {
        gujarati:
          "લીલો - પ્રકૃતિ અને નવી શરૂઆતનો રંગ, બ્રહ્મચારિણી માતાનો રંગ. નારંગી - ઉત્સાહ અને ઉર્જાનો રંગ, કુષ્માંડા માતાનો રંગ. બંને રંગો ખુશીઓ લાવે છે!",
        english:
          "Green - Color of nature and new beginnings, color of Brahmacharini Mata. Orange - Color of enthusiasm and energy, color of Kushmanda Mata. Both colors bring happiness!",
      },
      D: {
        gujarati:
          "સફેદ - શુદ્ધતા અને શાંતિનો રંગ, સ્કંદમાતાનો રંગ. ગુલાબી - પ્રેમ અને કરુણાનો રંગ, મહાગૌરી માતાનો રંગ. બંને રંગો મન શાંત કરે છે!",
        english:
          "White - Color of purity and peace, color of Skandmata. Pink - Color of love and compassion, color of Mahagauri Mata. Both colors bring peace to mind!",
      },
      E: {
        gujarati: "કોઈ વાંધો નથી! મુખ્ય વાત ભક્તિભાવ છે. માતાજી તો મનની શુદ્ધતા જુએ છે, કપડાંનો રંગ નહીં. ભક્તિથી કોઈ પણ રંગ પહેરો!",
        english:
          "No problem! The main thing is devotion. Mataji looks at purity of heart, not color of clothes. Wear any color with devotion!",
      },
    },
  },
  {
    id: 10,
    gujarati: "તમે કુળદેવી મંદિરે કયા પ્રકારની પૂજા કરવાનું પસંદ કરો છો?",
    english: "What type of worship do you prefer to do at Kul Devi temple?",
    options: [
      { id: "A", gujarati: "સાદી આરતી અને પ્રાર્થના", english: "Simple aarti and prayer" },
      { id: "B", gujarati: "નારિયેળ અને ચુનરી ચઢાવવી", english: "Offering coconut and chunari" },
      { id: "C", gujarati: "હવન અને યજ્ઞ", english: "Havan and Yagna" },
      { id: "D", gujarati: "મનોકામના પૂર્ણ થવા માટે માનતા", english: "Vows for fulfillment of wishes" },
      { id: "E", gujarati: "ભજન અને કીર્તન", english: "Bhajan and Kirtan" },
    ],
    responses: {
      A: {
        gujarati:
          "સાદી આરતી - સૌથી શુદ્ધ અને સરળ પૂજા! માતાજીને દીવો, ધૂપ, ફૂલ અને મનની શ્રદ્ધા જ પૂરતી છે. 'જય અંબે ગૌરી' આરતી ગાવાથી મન પવિત્ર થાય છે.",
        english:
          "Simple aarti - The purest and simplest worship! Mataji needs only lamp, incense, flowers and heart's devotion. Singing 'Jai Ambe Gauri' aarti purifies the mind.",
      },
      B: {
        gujarati:
          "નારિયેળ અને ચુનરી - પરંપરાગત અને શુભ અર્પણ! નારિયેળ સમર્પણનું પ્રતીક છે અને લાલ ચુનરી માતાજીને અતિ પ્રિય છે. આ અર્પણથી માતાજી પ્રસન્ન થાય છે.",
        english:
          "Coconut and chunari - Traditional and auspicious offering! Coconut is symbol of surrender and red chunari is very dear to Mataji. Mataji is pleased with this offering.",
      },
      C: {
        gujarati:
          "હવન અને યજ્ઞ - અતિ પવિત્ર અને શક્તિશાળી પૂજા! અગ્નિમાં આહુતિ આપવાથી વાતાવરણ શુદ્ધ થાય છે અને માતાજીની કૃપા મળે છે. મંત્રોચ્ચાર સાથે કરવાથી વધુ ફળ મળે છે.",
        english:
          "Havan and Yagna - Very sacred and powerful worship! Offering oblations in fire purifies the atmosphere and gets Mataji's grace. Doing with mantra chanting gives more benefits.",
      },
      D: {
        gujarati:
          "માનતા - ભક્તિની સાચી નિશાની! જ્યારે માતાજી મનોકામના પૂરી કરે છે ત્યારે કૃતજ્ઞતાથી માનતા ભરવી જોઈએ. આ પરંપરા સદીઓથી ચાલી આવે છે.",
        english:
          "Vows - True sign of devotion! When Mataji fulfills wishes, vows should be fulfilled with gratitude. This tradition has been going on for centuries.",
      },
      E: {
        gujarati:
          "ભજન અને કીર્તન - હૃદયથી ગાવાનું સૌથી મધુર પૂજન! માતાજીના ગુણગાન કરવાથી મન આનંદથી ભરાય છે. સામૂહિક ભજન કરવાથી વધુ શક્તિ મળે છે.",
        english:
          "Bhajan and Kirtan - The sweetest worship sung from heart! Singing Mataji's praises fills the mind with joy. Collective bhajan gives more power.",
      },
    },
  },
]

export default function GujaratiChatbot() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([])
  const [isGujaratiMode, setIsGujaratiMode] = useState(true)
  const [conversationStarted, setConversationStarted] = useState(false)
  const [showLanding, setShowLanding] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]

  useEffect(() => {
    // Auto transition from landing to chatbot after 4 seconds
    const timer = setTimeout(() => {
      setShowLanding(false)
    }, 4000)

    return () => clearTimeout(timer)
  }, [])

  const startConversation = () => {
    setConversationStarted(true)
    const welcomeMessage: ChatMessage = {
      type: "question",
      content: isGujaratiMode
        ? "નમસ્કાર! હું તમારી ગુજરાતી સહાયક છું. ચાલો શરૂ કરીએ!"
        : "Namaste! I am your Gujarati assistant. Let's get started!",
      timestamp: new Date(),
    }
    setChatHistory([welcomeMessage])
  }

  const handleOptionSelect = (optionId: string) => {
    const selectedOption = currentQuestion.options.find((opt) => opt.id === optionId)
    const response = currentQuestion.responses[optionId]

    if (selectedOption && response) {
      const userMessage: ChatMessage = {
        type: "user-selection",
        content: isGujaratiMode ? selectedOption.gujarati : selectedOption.english,
        timestamp: new Date(),
      }

      const botResponse: ChatMessage = {
        type: "response",
        content: isGujaratiMode ? response.gujarati : response.english,
        timestamp: new Date(),
      }

      setChatHistory((prev) => [...prev, userMessage, botResponse])

      // Move to next question if available
      if (currentQuestionIndex < questions.length - 1) {
        setTimeout(() => {
          setCurrentQuestionIndex((prev) => prev + 1)
        }, 1500)
      }
    }
  }

  const goBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
      // Remove last two messages (user selection and bot response)
      setChatHistory((prev) => prev.slice(0, -2))
    }
  }

  const restart = () => {
    setCurrentQuestionIndex(0)
    setChatHistory([])
    setConversationStarted(false)
  }

  const toggleLanguage = () => {
    setIsGujaratiMode((prev) => !prev)
  }

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev)
  }

  const skipLanding = () => {
    setShowLanding(false)
  }

  // Landing Page with Umiya Ma
  if (showLanding) {
    return (  
      <div
        className={`min-h-screen relative overflow-hidden ${isDarkMode ? "bg-gray-900" : "bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50"}`}
      >
        {/* Dark Mode Toggle */}
        <Button
          onClick={toggleDarkMode}
          variant="outline"
          size="sm"
          className="absolute top-4 right-4 z-20 bg-white/80 backdrop-blur-sm hover:bg-white/90"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>

        {/* Skip Button */}
        <Button
          onClick={skipLanding}
          variant="outline"
          size="sm"
          className="absolute top-4 left-4 z-20 bg-white/80 backdrop-blur-sm hover:bg-white/90"
        >
          {isGujaratiMode ? "છોડો" : "Skip"}
        </Button>

        {/* Umiya Ma Image with Zoom Effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl animate-slow-zoom">
            <img
              src="/um.jpg?height=400&width=400"
              alt="Umiya Ma"
              className="w-full h-full object-cover"
              style={{
                background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 to-transparent"></div>
          </div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 ${isDarkMode ? "bg-yellow-400" : "bg-orange-300"} rounded-full animate-float opacity-60`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Welcome Text */}
        <div className="absolute bottom-20 left-0 right-0 text-center px-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mx-auto max-w-md shadow-xl">
            <h1 className={`text-3xl font-bold mb-2 ${isDarkMode ? "text-gray-800" : "text-orange-800"}`}>
              {isGujaratiMode ? "ઉમિયા માં" : "Umiya Ma"}
            </h1>
            <p className={`text-lg ${isDarkMode ? "text-gray-600" : "text-orange-600"} mb-4`}>
              {isGujaratiMode ? "આપનું સ્વાગત છે" : "Welcome"}
            </p>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <div
                className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"
                style={{ animationDelay: "0.2s" }}
              ></div>
              <div
                className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Custom CSS for animations */}
        <style jsx>{`
          @keyframes slow-zoom {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
          
          .animate-slow-zoom {
            animation: slow-zoom 6s ease-in-out infinite;
          }
          
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
        `}</style>
      </div>
    )
  }

  // Main Chatbot Interface
  if (!conversationStarted) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center p-4 ${isDarkMode ? "bg-gray-900" : "bg-gradient-to-br from-orange-50 to-red-50"}`}
      >
        {/* Dark Mode Toggle */}
        <Button onClick={toggleDarkMode} variant="outline" size="sm" className="absolute top-4 right-4 z-20">
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>

        <Card className={`w-full max-w-md ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="text-center">
            <div
              className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ${isDarkMode ? "bg-orange-900" : "bg-orange-100"}`}
            >
              <MessageCircle className={`w-8 h-8 ${isDarkMode ? "text-orange-400" : "text-orange-600"}`} />
            </div>
            <CardTitle className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}>
              {isGujaratiMode ? "ગુજરાતી ચેટબોટ" : "Gujarati Chatbot"}
            </CardTitle>
            <p className={`mt-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
              {isGujaratiMode
                ? "ગુજરાતી સમુદાય માટે ખાસ ડિઝાઇન કરેલ સહાયક"
                : "Assistant designed specifically for Gujarati community"}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={startConversation} className="w-full bg-orange-600 hover:bg-orange-700">
              {isGujaratiMode ? "વાતચીત શરૂ કરો" : "Start Conversation"}
            </Button>
            <Button onClick={toggleLanguage} variant="outline" className="w-full">
              <Languages className="w-4 h-4 mr-2" />
              {isGujaratiMode ? "Switch to English" : "ગુજરાતીમાં બદલો"}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? "bg-gray-900" : "bg-gradient-to-br from-orange-50 to-red-50"}`}>
      <div className="container mx-auto p-4 max-w-4xl">
        {/* Header */}
        <div
          className={`rounded-lg shadow-sm p-4 mb-4 flex items-center justify-between ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="flex items-center space-x-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${isDarkMode ? "bg-orange-900" : "bg-orange-100"}`}
            >
              <MessageCircle className={`w-5 h-5 ${isDarkMode ? "text-orange-400" : "text-orange-600"}`} />
            </div>
            <div>
              <h1 className={`font-bold text-lg ${isDarkMode ? "text-white" : "text-gray-800"}`}>
                {isGujaratiMode ? "ગુજરાતી સહાયક" : "Gujarati Assistant"}
              </h1>
              <p className={`text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                {isGujaratiMode ? "તમારી મદદ માટે હાજર" : "Here to help you"}
              </p>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button onClick={toggleDarkMode} variant="outline" size="sm">
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button onClick={toggleLanguage} variant="outline" size="sm">
              <Languages className="w-4 h-4" />
            </Button>
            <Button onClick={goBack} variant="outline" size="sm" disabled={currentQuestionIndex === 0}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Button onClick={restart} variant="outline" size="sm">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-120px)]">
          {/* Left Side - Chat History */}
          <Card className={`shadow-sm flex flex-col ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
            <CardHeader className="pb-3">
              <CardTitle className={`text-lg flex items-center ${isDarkMode ? "text-white" : "text-gray-800"}`}>
                <MessageCircle className={`w-5 h-5 mr-2 ${isDarkMode ? "text-orange-400" : "text-orange-600"}`} />
                {isGujaratiMode ? "વાતચીત" : "Conversation"}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto">
              <div className="space-y-4">
                {chatHistory.length === 0 ? (
                  <div className={`text-center py-8 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                    <MessageCircle
                      className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? "text-gray-600" : "text-gray-300"}`}
                    />
                    <p>{isGujaratiMode ? "વાતચીત અહીં દેખાશે" : "Conversation will appear here"}</p>
                  </div>
                ) : (
                  chatHistory.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.type === "user-selection" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] px-4 py-3 rounded-lg ${
                          message.type === "user-selection"
                            ? "bg-orange-600 text-white rounded-br-sm"
                            : message.type === "question"
                              ? isDarkMode
                                ? "bg-blue-900 text-blue-200 rounded-bl-sm"
                                : "bg-blue-100 text-blue-800 rounded-bl-sm"
                              : isDarkMode
                                ? "bg-gray-700 text-gray-200 rounded-bl-sm"
                                : "bg-gray-100 text-gray-800 rounded-bl-sm"
                        }`}
                      >
                        <p className="text-sm font-medium leading-relaxed">{message.content}</p>
                        <p className="text-xs opacity-70 mt-2">{message.timestamp.toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Right Side - Current Question */}
          <Card className={`shadow-sm flex flex-col ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
            <CardHeader className="pb-3">
              <CardTitle
                className={`text-lg flex items-center justify-between ${isDarkMode ? "text-white" : "text-gray-800"}`}
              >
                <span className="flex items-center">
                  <span className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-2">
                    {currentQuestionIndex + 1}
                  </span>
                  {isGujaratiMode ? "પ્રશ્ન" : "Question"}
                </span>
                <span className={`text-sm font-normal ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                  {currentQuestionIndex + 1} / {questions.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              {currentQuestionIndex < questions.length ? (
                <>
                  {/* Question */}
                  <div
                    className={`mb-6 p-4 rounded-lg border-l-4 border-orange-500 ${isDarkMode ? "bg-gradient-to-r from-orange-900/20 to-red-900/20" : "bg-gradient-to-r from-orange-50 to-red-50"}`}
                  >
                    <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
                      {isGujaratiMode ? currentQuestion.gujarati : currentQuestion.english}
                    </h3>
                    {isGujaratiMode && (
                      <p className={`text-sm italic ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        {currentQuestion.english}
                      </p>
                    )}
                  </div>

                  {/* Answer Options */}
                  <div className="flex-1">
                    <h4
                      className={`text-sm font-semibold mb-4 uppercase tracking-wide ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                    >
                      {isGujaratiMode ? "વિકલ્પો પસંદ કરો:" : "Choose an option:"}
                    </h4>
                    <div className="grid gap-3">
                      {currentQuestion.options.map((option) => (
                        <Button
                          key={option.id}
                          onClick={() => handleOptionSelect(option.id)}
                          variant="outline"
                          className={`justify-start text-left h-auto p-4 transition-all duration-200 group ${
                            isDarkMode
                              ? "hover:bg-orange-900/20 hover:border-orange-400 border-gray-600"
                              : "hover:bg-orange-50 hover:border-orange-300"
                          }`}
                        >
                          <div className="flex items-start space-x-3 w-full">
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5 ${
                                isDarkMode
                                  ? "bg-orange-900 text-orange-300 group-hover:bg-orange-800"
                                  : "bg-orange-100 text-orange-600 group-hover:bg-orange-200"
                              }`}
                            >
                              {option.id}
                            </span>
                            <div className="flex-1">
                              <div className={`font-medium ${isDarkMode ? "text-white" : "text-gray-800"}`}>
                                {isGujaratiMode ? option.gujarati : option.english}
                              </div>
                              {isGujaratiMode && (
                                <div className={`text-sm mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                                  {option.english}
                                </div>
                              )}
                            </div>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* End of Questions */
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className={`text-xl font-bold mb-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
                      {isGujaratiMode ? "આભાર! વાતચીત પૂર્ણ થઈ." : "Thank you! Conversation completed."}
                    </h3>
                    <p className={`mb-6 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      {isGujaratiMode ? "શું તમે ફરીથી શરૂ કરવા માંગો છો?" : "Would you like to start again?"}
                    </p>
                    <Button onClick={restart} className="bg-orange-600 hover:bg-orange-700">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      {isGujaratiMode ? "ફરીથી શરૂ કરો" : "Start Again"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
