# Research plan — ClimaWatch

**Author:** Mihai CHIRCU, Grade 12 · **Institution:** Liceul Teoretic „Orizont”, filiala Durlești · **Supervisor:** Azamat Jauysh · **Category:** III. Information Technology

> This document was written on 2026-11-27 to present the plan in the competition folder. The binding plan, fixed before any model was evaluated on 2026-11-05, is `research/PREREGISTRATION.md`; nothing here changes it.

## 1. Problem and research question

Free global air-quality grids are easy to use in an app but coarse, so they can miss local urban PM2.5 behaviour. Can a small model, using only information available at forecast time, correct the OpenWeatherMap grid toward what local sensors measure?

## 2. Hypotheses

- **H1.** Gradient-boosted trees reduce hourly PM2.5 RMSE by at least 22% against the raw grid over N ≥ 100 held-out 24-hour windows.
- **H2.** The same model reduces the miss rate of unhealthy-air alerts (daily mean ≥ 15 µg/m³) by at least 18%.

**Decision rule:** supported if the estimate reaches the target and the 95% bootstrap interval is above zero; partially supported if only the interval is above zero; otherwise not supported. The targets were proposed by the supervisor and were not changed after the results.

## 3. Variables

| Type | Variables |
|---|---|
| Independent | Method: raw grid, scale and offset, ridge regression, gradient-boosted trees |
| Dependent | RMSE, MAE, r, missed alerts, precision, F1, prediction time |
| Controlled | Same data, features, folds, bootstrap seed and hyper-parameters |

## 4. Materials

Sensor.Community low-cost sensor archive (ground truth); OpenWeatherMap air-pollution history (baseline); Open-Meteo ERA5 weather; TypeScript and Node 24; a desktop PC with an Intel i7-9700K. No special hardware.

## 5. Procedure

1. Write the pre-registration.
2. Download and filter the data for Chișinău and București, January to October 2026.
3. Run blocked 6-fold cross-validation per city with 2-day gaps.
4. Run the planned robustness checks: dry hours, forward in time, cross-city, seasons.
5. Report both verdicts as computed.

## 6. Data analysis

2,000-resample day-block bootstrap (seed 11) with 95% percentile intervals; confusion matrices for the daily alerts.

## 7. Risks, ethics and limitations

The sensors are low-cost and read high in humid air. The grid value of the target hour stands in for a forecast. Few unhealthy days may leave H2 undecided. No personal data is collected for the research. The app gives general advice, not medical advice.

## 8. Timeline

| Date | Step |
|---|---|
| 2026-09-12 to 2026-10-14 | Web application built |
| 2026-11-05 | Pre-registration, data, benchmark, cost model, first competition documents |
| 2026-11-27 | Documents adapted to the track templates |
| Next | Real forecast logging, more cities, reference stations |

## 9. Bibliography

1. Lim H. et al. J Prev Med Public Health 2016;49:205–219.
2. Fan J. et al. Environ Sci Pollut Res 2016;23:843–850.
3. Saberian S., Heyes A., Rivers N. Resour Energy Econ 2017;49:165–185.
4. Ward B., Beatty T. Environ Resour Econ 2016;65:487–511.
5. Pugliese F.R. et al. Eur Rev Med Pharmacol Sci 2020;24:11729–11739.
6. Bavbek S., Mungan D., Türktaş H. Respir Med 2011;105:541–548.
