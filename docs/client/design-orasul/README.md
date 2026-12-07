# Cerințe de design: „Orașul în construcție”

Schițele primite de la doamna profesoară (decembrie 2026) și deciziile luate pe baza lor.

| Schiță             | Ce arată                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| ![](schita-1.webp) | ecranul de start: orașul, cu un șantier pentru fiecare joc, progresul săptămânii și butonul „Continuă” |
| ![](schita-2.webp) | un joc (Umbre): bara de sus, instrucțiunea, carduri mari, butonul „Verifică”                           |
| ![](schita-3.webp) | clădirea bonus câștigată: „Ai câștigat o clădire nouă!” → „Pune în oraș”                               |
| ![](schita-4.webp) | un joc (Numără și alege): alegerea se evidențiază, apoi „Verifică”                                     |

## Ce am stabilit

| Întrebare                                       | Răspuns                                                       |
| ----------------------------------------------- | ------------------------------------------------------------- |
| Răspuns imediat sau buton „Verifică”?           | **„Verifică”**, la toate jocurile în care se alege un răspuns |
| Textul de pe ecran, pentru copii care nu citesc | text + pictogramă; instrucțiunea are 🔊, care o citește       |
| Progresul orașului                              | crește pe parcursul săptămânii și **se resetează luni**       |
| Jocurile existente                              | **toate rămân**, doar primesc tema nouă                       |
| Rotița de setări                                | duce la zona învățătoarei, **protejată cu PIN**               |

## Ce s-a implementat (PR „Tema Orașul în construcție”)

- ecranul de start ca hartă-oraș, cu clădiri care se ridică după fiecare joc terminat și cufărul cu bonus;
- castorul constructor ca mascotă;
- rama nouă a jocurilor (bara de sus, banda cu instrucțiunea, decorul);
- componenta `CheckButton` și clasele `ui-card`, folosite deja în „Găsește intrusul”;
- resetarea orașului din panoul învățătoarei.

Celelalte jocuri trec la „Verifică” fiecare în PR-ul autorului lui.
