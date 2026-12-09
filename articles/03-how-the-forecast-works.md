# How our 10-year forecast works
> Two simple models, averaged, and tested on years they had never seen.

Every forecast in this app comes from one function, `forecast()`, in the project's `final_project.py`.

## Two models, averaged
1. **A damped trend.** This model follows the recent direction of a country's emissions, but assumes the trend slowly **flattens out** over time instead of rising or falling forever. It's fitted to emissions since 2000, on a log scale, so it works with percentage changes rather than raw tonnes.
2. **A straight line** drawn through the last 10 years.

The forecast you see is the **average of the two**. Averaging is an old forecasting trick: when two methods make different mistakes, the average is often better than either one.

## How we know it works: backtesting
You can't check a forecast for 2035 yet. So instead, we **pretended it was an earlier year**: we hid the later data, made a forecast from what was left, and then compared the forecast with what really happened. Doing this for many countries and starting years showed which method made the smallest errors. Fancier methods (like ARIMA models) were tested too, and they didn't win.

## The shaded range
The shaded band on each chart is an **80% range**: if the future behaves like the past, the real value should land inside it about 8 times out of 10. It gets wider further ahead, because the further you look, the less certain you can be.

## What it can't know
A forecast based on past trends can't see new policies, wars, recessions or a pandemic coming. Treat it as "where things are heading if nothing changes", and use **What if?** to explore what *could* change.
