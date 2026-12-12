# Is our forecast any good?
> We tested it on the past. It now matches or beats simple guesses at every distance, but it's too sure of itself.

A forecast is only worth something if you know how wrong it tends to be. So we ran a test, called a **backtest**: pretend it's 2015, hide everything after, make a forecast, and compare it with what really happened. We did this for every year from 2011 to 2015, for 103 countries.

## How far off was it?
| Years ahead | Our forecast | Straight line | No change |
|---|---|---|---|
| 1 | 3.8% | 4.7% | 3.9% |
| 5 | 9.6% | 10.2% | 10.0% |
| 10 | 14.4% | 18.3% | 19.8% |

The numbers are the *typical* (median) error. For next year, the simplest guess, "the same as this year", is hard to beat: emissions rarely change much in one year. So our forecast starts close to "the same as this year" and slowly hands over to a blend of a damped trend and a straight line. With that, it matches or beats both simple guesses at every distance from 1 to 10 years. (We tuned the blend on forecasts made from 2008 to 2010, so this test on 2011 to 2015 is a fair one.)

## Too sure of itself
Each forecast comes with a "likely range" that is supposed to catch the real value 80% of the time. In the test, five years ahead it only caught **37%**. Why? The model learns from calm years, but the real world has recessions, a pandemic and new laws. So treat the range as *the least the future could vary*, not a promise.

## Why tell you this?
Because every forecast is wrong in some way, and the honest thing is to show how. You can check any country yourself on the **Accuracy** page: pick one and see what we would have said in 2015.
