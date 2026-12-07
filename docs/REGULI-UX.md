# Reguli de design pentru copii (5–6 ani)

Se aplică fiecărui joc. Sunt verificate la review, pe checklist-ul din pull request.

## 1. Textul are mereu și imagine sau voce

Copiii din pregătitoare nu citesc. Orice informație pentru copil se transmite prin **imagine, culoare, animație sau sunet**.
Textele cerute de învățătoare (instrucțiunea, „Verifică”, „Continuă”, numele clădirilor) apar mereu lângă o pictogramă, iar instrucțiunea are butonul 🔊 care o citește.

## 2. Merge și fără sunet

Într-o clasă sunt 20+ tablete; dacă toate vorbesc deodată, e haos. De aceea:

- instrucțiunea se **arată**: mânuța `TapHint`, o demonstrație, ținta evidențiată;
- sunetul doar **completează**; învățătoarea îl poate opri sau pune pe „Mod clasă”;
- feedback-ul are mereu și o parte vizuală (`ui-pop`, `ui-shake`, culori) și vibrație.

**Test:** puneți sunetul pe „Oprit” și dați tableta cuiva care nu știe jocul. Dacă nu înțelege ce are de făcut în 10 secunde, instrucțiunea vizuală nu e suficientă.

## 3. Ținte mari, gesturi simple

- butoane și obiecte de cel puțin **120px** (cam 2 cm pe tabletă);
- spațiu între ținte (minim 20px), ca să nu atingă din greșeală vecinul;
- doar **atingere simplă**; fără dublu-tap, apăsare lungă, pinch;
- tragerea (drag) doar la jocurile unde e esențială, cu ținte foarte mari.

## 4. Nu se pierde niciodată

- fără timer, fără vieți, fără „Game over”;
- greșeala: sunet blând (`oops`) + tremurat (`ui-shake`), apoi copilul încearcă din nou;
- la final primește mereu cel puțin o stea;
- după câteva secunde fără nicio atingere, apare un ajutor (mânuța pe răspuns).

## 5. Feedback imediat, răspuns confirmat cu „Verifică”

Orice atingere produce ceva vizibil în mai puțin de 0,1 s: o animație, o schimbare de culoare, un sunet.

În jocurile în care copilul alege un răspuns, atingerea doar **selectează** (cardul se mărește și primește margine galbenă), iar butonul mare **Verifică** confirmă. Așa o atingere din greșeală nu contează ca greșeală (decizia doamnei profesoare, decembrie 2026). Nu se aplică jocurilor în care fiecare atingere e o mutare (Perechi, Repetă după mine).

## 6. Scurt și previzibil

- 4–8 runde, 2–4 minute;
- progresul rundelor se vede (`ProgressDots`), iar progresul săptămânii în bara de sus;
- săgeata ⬅ (înapoi la oraș) e mereu în colțul stânga-sus, rotița ⚙️ (setări, cu PIN) în dreapta-sus.

## 6b. Orașul în construcție

- ecranul de start e un oraș: fiecare joc e un șantier care devine clădire după ce copilul îl termină;
- butonul **Continuă** duce la următorul joc neterminat;
- după toate jocurile se deschide cufărul cu o clădire bonus;
- orașul pornește de la zero în fiecare luni; învățătoarea îl poate reseta din setări.

## 7. Conținut potrivit vârstei

- numere doar până la **31**; matematică doar **par/impar**;
- litere: doar **recunoaștere**, litere mari de tipar (fontul Andika);
- imagini familiare: animale, fructe, jucării, obiecte de acasă și de la școală;
- nu ne bazăm doar pe culoare (unii copii sunt daltoniști): adăugăm și formă sau simbol.

## 8. Tableta stă orizontal

Proiectăm pentru **landscape, 1280×800**. În portret, aplicația cere rotirea tabletei.
