# 3-minute pitch / Prezentarea de 3 minute

Say it in your own words and practise with a timer. / Spune-o cu cuvintele tale și exersează cu cronometrul.

## English

**The problem.** Climate change feels far away, but the air in our own city is something we breathe today. Free air-quality maps are global and coarse, so they can miss what happens locally.

**The app.** ClimaWatch shows the air quality of a city and gives advice that fits your profile. It has an hour-by-hour planner, a city comparison and a research page, in English, Romanian and Russian.

**The question.** Can a small model correct the global map so it matches local sensors better? Before running any model, I wrote down two hypotheses: at least 22% less error, and at least 18% fewer missed unhealthy-air alerts.

**The test.** We used data from January to October 2026 for Chișinău and București: 576 city-days. Every day was tested once, by a model that did not train on it. We compared four methods.

**The results.** Boosted trees cut the error by 20.5%. That is just under my 22% target, so the first hypothesis is only partially supported. Missed alerts fell from 63% to 47%, but with only 49 unhealthy days this could be chance, so the second hypothesis is not supported. A simple linear model was as good as the trees and much cheaper.

**The cost.** In our cost model, caching cuts data requests by 80% for 10,000 users, which keeps them inside the free limit. The health savings we estimate are small, and I do not claim more.

**Limits and AI.** This tests a correction, not real forecasts, and the sensors are low-cost. An AI assistant, Claude Code, wrote much of the code and the drafts. The next step is to test real forecasts and more cities.

## Română

**Problema.** Schimbările climatice par departe, dar aerul din orașul nostru îl respirăm azi. Hărțile gratuite ale calității aerului sunt globale și puțin detaliate, așa că pot rata ce se întâmplă local.

**Aplicația.** ClimaWatch arată calitatea aerului dintr-un oraș și dă sfaturi potrivite profilului tău. Are un planificator oră cu oră, o comparație între orașe și o pagină de cercetare, în engleză, română și rusă.

**Întrebarea.** Poate un model mic să corecteze harta globală ca să se potrivească mai bine cu senzorii locali? Înainte de a rula vreun model, am scris două ipoteze: eroare cu cel puțin 22% mai mică și cu cel puțin 18% mai puține alerte ratate de aer nesănătos.

**Testul.** Am folosit date din ianuarie până în octombrie 2026 pentru Chișinău și București: 576 de zile-oraș. Fiecare zi a fost testată o dată, cu un model care nu a învățat din ea. Am comparat patru metode.

**Rezultatele.** Arborii cu boosting au redus eroarea cu 20,5%. E puțin sub ținta de 22%, deci prima ipoteză e confirmată doar parțial. Alertele ratate au scăzut de la 63% la 47%, dar cu doar 49 de zile nesănătoase poate fi întâmplare, deci a doua ipoteză nu e confirmată. Un model liniar simplu a fost la fel de bun ca arborii și mult mai ieftin.

**Costul.** În modelul nostru de cost, memorarea temporară reduce cererile de date cu 80% la 10.000 de utilizatori, așa că rămân în limita gratuită. Economiile pentru sănătate pe care le estimăm sunt mici și nu pretind mai mult.

**Limite și IA.** Testăm o corecție, nu prognoze reale, iar senzorii sunt ieftini. Un asistent de inteligență artificială, Claude Code, a scris mare parte din cod și din ciorne. Pasul următor e testarea pe prognoze reale și în mai multe orașe.

## If asked "what did you do yourself?" / „Ce ai făcut tu?”

Answer only with what is true. Write it here before the defense:

- __________
- __________

## Short answers for the 7-minute Q&A / Răspunsuri scurte

| Question / Întrebare | Answer / Răspuns |
|---|---|
| What is RMSE? / Ce este RMSE? | The typical size of the error; big errors count more. / Mărimea tipică a erorii; erorile mari contează mai mult. |
| Why is H1 only partial? / De ce H1 e doar parțială? | The gain is real but 1.5 points under the target. / Câștigul e real, dar cu 1,5 puncte sub țintă. |
| Why is H2 not supported? / De ce H2 nu e confirmată? | The 95% interval includes zero. / Intervalul de 95% include zero. |
| What is cross-validation? / Ce e validarea încrucișată? | Train on part of the days, test on the held-out block, then rotate. / Antrenezi pe o parte din zile, testezi pe blocul rămas și rotești. |
| Is it a forecast? / E o prognoză? | No, it tests the correction step. / Nu, testează pasul de corecție. |
