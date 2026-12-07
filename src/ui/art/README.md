# Ilustrațiile aplicației

Pune aici imaginile pictate în stilul schițelor doamnei profesoare (`docs/client/design-orasul/`).
**Nu trebuie schimbat niciun cod**: dacă un fișier cu numele de mai jos există, aplicația îl folosește automat; dacă lipsește, rămâne desenul simplu din cod.

## Reguli pentru toate imaginile

- format **PNG** (sau WebP), cu **fundal transparent** (în afară de `fundal`);
- stilul schiței: desen animat pentru copii, culori pastel vii, umbre moi, forme rotunjite, fără contururi negre groase;
- **fără text** în imagine (numele le pune aplicația);
- obiectul **centrat**, privit ușor de sus (ca în schiță), cu puțin spațiu gol pe margini;
- toate imaginile trebuie să arate ca făcute de același ilustrator; generați-le în aceeași conversație și dați schița ca referință.

Fundalul transparent: dacă generatorul nu îl face direct, scoateți-l cu Canva („Background Remover”) sau remove.bg.

## Lista

| Fișier                     | Dimensiune  | Ce reprezintă                                                                                                                                                                                                                                                                                                   |
| -------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fundal.png`               | 1920 × 1200 | peisajul: cer cu nori și soare în dreapta sus, dealuri verzi cu căsuțe în depărtare, copaci, tufe, flori, un gard în stânga, un iaz cu nuferi în dreapta jos. **Mijlocul rămâne o pajiște liberă** (fără drumuri, parc sau clădiri: le desenează aplicația). Banda de sus (cerul) liberă pentru bara cu titlul. |
| `santier.png`              | 880 × 680   | un teren de construcție gol: schele de lemn, cărămizi, saci de ciment, gard mic de lemn și o barieră roșu-alb, pe un pătrat de pământ. **Fără panou** (panoul cu semnul jocului îl pune aplicația).                                                                                                             |
| `cladire-1-scoala.png`     | 880 × 680   | școală cu acoperiș roșu, steag, o carte deschisă deasupra ușii                                                                                                                                                                                                                                                  |
| `cladire-2-cofetarie.png`  | 880 × 680   | cofetărie / gelaterie cu copertină în dungi roșu-alb și o înghețată pe acoperiș                                                                                                                                                                                                                                 |
| `cladire-3-biblioteca.png` | 880 × 680   | bibliotecă cu coloane albe și fronton mov                                                                                                                                                                                                                                                                       |
| `cladire-4-brutarie.png`   | 880 × 680   | brutărie cu o pâine mare pe firmă                                                                                                                                                                                                                                                                               |
| `cladire-5-pompieri.png`   | 880 × 680   | remiză de pompieri roșie, cu ușă de garaj                                                                                                                                                                                                                                                                       |
| `cladire-6-jucarii.png`    | 880 × 680   | magazin de jucării albastru, cu baloane                                                                                                                                                                                                                                                                         |
| `cladire-7-florarie.png`   | 880 × 680   | florărie cu copertină verde și ghivece cu flori                                                                                                                                                                                                                                                                 |
| `cladire-8-casa.png`       | 880 × 680   | casă cu acoperiș roșu și coș de fum                                                                                                                                                                                                                                                                             |
| `bonus-loc-de-joaca.png`   | 880 × 680   | loc de joacă: tobogan galben, leagăn, căsuță cu acoperiș roșu                                                                                                                                                                                                                                                   |
| `bonus-carusel.png`        | 880 × 680   | carusel colorat cu căluți                                                                                                                                                                                                                                                                                       |
| `cufar.png`                | 880 × 680   | cufăr de comori mov cu o stea aurie și margini aurii, puțin strălucitor                                                                                                                                                                                                                                         |
| `castor-happy.png`         | 640 × 700   | castorul constructor (cască galbenă, salopetă albastră, dinți mari) zâmbind, cu degetul mare ridicat                                                                                                                                                                                                            |
| `castor-cheer.png`         | 640 × 700   | același castor, bucuros, cu ambele brațe ridicate                                                                                                                                                                                                                                                               |
| `castor-think.png`         | 640 × 700   | același castor, gânditor, cu mâna la bărbie                                                                                                                                                                                                                                                                     |
| `castor-oops.png`          | 640 × 700   | același castor, surprins, cu mâinile la obraji                                                                                                                                                                                                                                                                  |

Clădirile primesc jocurile în ordinea alfabetică a folderelor din `src/games/` (primul joc → `cladire-1`, al doilea → `cladire-2` etc.).

## Prompt de pornire (în engleză, merge mai bine)

> Use the attached image as the exact style reference: a soft, colorful cartoon city map for a children's tablet game, with pastel colors, gentle shading and rounded shapes. Draw ONLY [descrierea din tabel], centered, seen slightly from above, on a transparent background. No text, no labels, no UI, no characters unless asked. Same illustration style for every image in this conversation.

## Verificare

După ce adaugi imaginile, rulează `npm run dev` și uită-te pe harta-oraș: clădirile terminate, șantierele, cufărul și castorul trebuie să aibă aceeași mărime aparentă. Dacă o clădire pare prea mare sau prea mică, ajustează spațiul gol din jurul ei în imagine, nu codul.
