# ClimaWatch: locally calibrating a global PM2.5 grid in Chișinău and București

**Mihai CHIRCU**, Grade 12, Liceul Teoretic „Orizont”, filiala Durlești · Supervisor: Azamat Jauysh · III. Information Technology

## Summary

We tested whether a small model can correct a free global PM2.5 grid toward local sensor measurements. On 576 city-days, gradient-boosted trees cut hourly error (RMSE) from 6.28 to 4.99 µg/m³, a 20.5% reduction. This misses the 22% target, so H1 is partially supported. Missed unhealthy-air alerts fell from 63% to 47%, but the interval includes zero, so H2 is not supported. A linear (ridge) model was as accurate as the trees.

## 1. Introduction

ClimaWatch is a web app that shows live air quality for a city with advice for the user's profile. Its data come from a coarse global grid. The research asks how well that grid matches local sensors and whether a light correction helps.

## 2. Background

The World Health Organization 2021 guideline for the daily mean of PM2.5 is 15 µg/m³. Meta-analyses link higher PM2.5 to more emergency visits for asthma [1, 2]. Studies of air-quality alerts report that some people reduce outdoor activity when warned [3, 4].

## 3. Question and hypotheses

- **H1.** Gradient-boosted trees (GBT) reduce hourly RMSE by at least 22% against the raw grid.
- **H2.** GBT reduces the miss rate of daily alerts at 15 µg/m³ by at least 18%.

A hypothesis is supported only if the estimate reaches the target and the 95% interval excludes zero. These rules were written before any model was run (`research/PREREGISTRATION.md`).

## 4. Materials and methods

### 4.1 Data

Chișinău and București, 1 January to 31 October 2026, hourly. Ground truth is the median of Sensor.Community sensors within 12 km of the center (5 and 10 sensors) after a plausibility filter. The baseline is the OpenWeatherMap air-pollution history. Weather comes from the ERA5 reanalysis. Sixteen days are missing from the OpenWeatherMap history in both cities.

### 4.2 Methods

Raw grid; scale and offset; ridge regression; GBT with 250 trees of depth 4. Ridge and GBT were written from scratch in TypeScript. The 20 features are grid pollutants, weather, hour and weekday; no sensor value is an input.

### 4.3 Design and statistics

Blocked 6-fold cross-validation per city with 2-day gaps, so each of 576 city-days (13,791 hours) is tested once. Intervals come from a 2,000-resample day-block bootstrap.

### 4.4 Software architecture

The browser calls serverless functions behind a content-delivery cache; the functions keep the API key and call the data providers. The research scripts run separately in Node and write `benchmark.json`, which the Research page reads. The diagram is in the repository README and in the visual annex.

## 5. Results

### 5.1 Hourly error

| Method | RMSE | Change | MAE | r | µs per prediction |
|---|---|---|---|---|---|
| Raw grid | 6.28 | — | 3.97 | 0.49 | 0.015 |
| Scale and offset | 5.52 | −12.0% | 3.76 | 0.49 | 0.029 |
| Ridge | 5.00 | −20.3% | 3.24 | 0.61 | 0.035 |
| GBT | 4.99 | −20.5% | 3.15 | 0.65 | 10.7 |

GBT: 95% interval of the reduction 14.5–26.4%. **H1 is partially supported.**

### 5.2 Confusion matrices for daily alerts (≥ 15 µg/m³; 576 days, 49 unhealthy)

| Method | True alerts | False alerts | Missed | Correct quiet days | Precision | Recall | F1 |
|---|---|---|---|---|---|---|---|
| Raw grid | 18 | 25 | 31 | 502 | 0.42 | 0.37 | 0.39 |
| Scale and offset | 13 | 9 | 36 | 518 | 0.59 | 0.27 | 0.37 |
| Ridge | 16 | 11 | 33 | 516 | 0.59 | 0.33 | 0.42 |
| GBT | 26 | 25 | 23 | 502 | 0.51 | 0.53 | 0.52 |

The miss rate of GBT is 25.8% lower than that of the raw grid, with an interval of 0–48.6%. **H2 is not supported.** At 35.5 µg/m³ there were only 3 alert days, too few to compare.

### 5.3 Robustness

- By season: GBT reduced RMSE by 24.2% in January–March, 26.3% in April–May and 29.5% in June–August, but only 2.4% in September–October.
- Hours with humidity below 75%: 27.2%.
- Training before July and testing after: GBT 2.7%, ridge 16.2%.
- By city: Chișinău about 39%, București about 11%.

The trees did not beat the linear model overall and were less stable on unseen months. Ridge is the better candidate to deploy.

## 6. Economic analysis

### 6.0 Cost to build the prototype

| Item | Cost |
|---|---|
| AI assistant: Claude Pro, paid by the author (as reported) | US$24 |
| Hosting (Vercel) and code storage (GitHub): nothing paid | US$0 |
| Data (OpenWeatherMap free tier, Sensor.Community, ERA5 through Open-Meteo) | no fee paid |
| Software libraries | open source |
| Working hours (not priced) | About 17 hours (estimate) |

The working hours are an estimate reported on 28 November 2026; they were not timed. This is not a full economic cost.

### 6.1 Running cost

For 10,000 users with 4 visits a month, the model gives 1.2 million upstream calls without a cache and 238,952 with it (80.1% fewer). The free quota supports 8,333 users a month without the cache and 119,706 with it. These are model results, not measured traffic. The free hosting plan used for a school prototype is not meant for commercial use.

### 6.2 Alternatives

Displays for 100 sites would cost €31,900 (IQAir AirVisual Pro, list price) or US$20,900–28,900 (PurpleAir). They measure a spot directly, which ClimaWatch does not, so this compares only the cost of showing air-quality advice.

### 6.3 Health effect

An order-of-magnitude model gives 0.001–0.63 avoided emergency asthma episodes a year per 10,000 users, worth €0.22–655 (base about €6) [1–6]. The baseline episode rate is an assumption without a source. The effect is small.

## 7. The platform

A React app in English, Romanian and Russian: live air quality, profile-based advice, an hour-by-hour planner, a city comparison, a globe and a Research page.

## 8. Limitations

No archive of past forecasts, so this tests calibration and not forecast skill. Low-cost sensors, not regulatory stations. Two cities, ten months, few unhealthy days. No formal user test or field test has been done. Effect sizes and costs from the cited studies came from abstracts and still need checking in the full texts.

**Informal peer check.** As reported by the team on 28 November 2026, the site was opened, tried and analysed by four other students of Liceul Teoretic „Orizont”, filiala Durlești, who are authors of the other projects in the group. The date, tasks, notes and measurements were not recorded, so no results are claimed. This is not a formal usability test. A protocol with blank record sheets for such a test is prepared in docs/USABILITY_TEST.md; it has not been run.

## 9. Responsible AI and privacy

Claude Code (Anthropic) wrote code, tests, the research pipeline and the drafts of these documents at the author's direction. The decision rule was fixed before the run and the verdicts are computed by code. Prompts and use are described in the README. The research uses public environmental data only. The checks the author still has to do are listed in the logbook.

## 10. Conclusions

- A local correction of the global grid cut PM2.5 error by about one fifth, narrowly under the target.
- The alert benefit is unproven; more unhealthy days are needed.
- A simple linear model is as good as trees and much cheaper.

## References

1. Lim H. et al. Short-term effect of fine particulate matter on children's hospital admissions and emergency department visits for asthma: a systematic review and meta-analysis. J Prev Med Public Health 2016;49:205–219.
2. Fan J. et al. The impact of PM2.5 on asthma emergency department visits: a systematic review and meta-analysis. Environ Sci Pollut Res 2016;23:843–850.
3. Saberian S., Heyes A., Rivers N. Alerts work! Air quality warnings and cycling. Resour Energy Econ 2017;49:165–185.
4. Ward B., Beatty T. Who responds to air quality alerts? Environ Resour Econ 2016;65:487–511.
5. Pugliese F.R. et al. Pharmacoeconomic management of patient with severe asthma in the Emergency Department. Eur Rev Med Pharmacol Sci 2020;24:11729–11739.
6. Bavbek S., Mungan D., Türktaş H. A cost-of-illness study estimating the direct cost per asthma exacerbation in Turkey. Respir Med 2011;105:541–548.
