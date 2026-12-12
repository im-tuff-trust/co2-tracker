# Is our forecast any good?
> We tested it on the past. It beats simple guesses from two years ahead, and its range is now honest.

A forecast is only worth something if you know how wrong it tends to be. So we ran a test, called a **backtest**: pretend it's 2015, hide everything after, make a forecast, and compare it with what really happened. We did this for every year from 2011 to 2015, for 103 countries.

## How far off was it?
| Years ahead | Our forecast | Straight line | No change |
|---|---|---|---|
| 1 | 4.1% | 4.7% | 3.9% |
| 5 | 9.1% | 10.2% | 10.0% |
| 10 | 14.1% | 18.3% | 19.8% |

The numbers are the *typical* (median) error. For next year, the simplest guess, "the same as this year", is hard to beat: emissions rarely change much in one year. So our forecast starts close to "the same as this year" and slowly hands over to a blend of a damped trend (fitted since 1990) and a straight line. With that, it matches or beats both simple guesses from two years ahead, and is only a whisker behind "no change" for next year. (We tuned the blend on forecasts made from 2008 to 2010, so this test on 2011 to 2015 is a fair one.)

## An honest range
Each forecast comes with a "likely range" that is supposed to catch the real value 80% of the time. The model's own range was far too sure of itself: five years ahead it only caught **37%**. Why? The model learns from calm years, but the real world has recessions, a pandemic and new laws. So we now widen the range, more for years further ahead. We tuned how much on forecasts made from 2008 to 2015, and across those years it catches about **80%** at every distance: a bit less in years with a crisis, a bit more in calm ones.

## Why tell you this?
Because every forecast is wrong in some way, and the honest thing is to show how. You can check any country yourself on the **Accuracy** page: pick one and see what we would have said in 2015.
