# Is our forecast any good?
> We tested it on the past. It beats simple guesses after a few years, but it's too sure of itself.

A forecast is only worth something if you know how wrong it tends to be. So we ran a test, called a **backtest**: pretend it's 2015, hide everything after, make a forecast, and compare it with what really happened. We did this for every year from 2011 to 2015, for 103 countries.

## How far off was it?
| Years ahead | Our forecast | Straight line | No change |
|---|---|---|---|
| 1 | 5.0% | 4.7% | 3.9% |
| 5 | 8.9% | 10.2% | 10.0% |
| 10 | 16.0% | 18.3% | 19.8% |

The numbers are the *typical* (median) error. For next year, the simplest guess, "the same as this year", is hard to beat: emissions rarely change much in one year. But from about four years ahead, our blend of a damped trend and a straight line wins.

## Too sure of itself
Each forecast comes with a "likely range" that is supposed to catch the real value 80% of the time. In the test, five years ahead it only caught **36%**. Why? The model learns from calm years, but the real world has recessions, a pandemic and new laws. So treat the range as *the least the future could vary*, not a promise.

## Why tell you this?
Because every forecast is wrong in some way, and the honest thing is to show how. You can check any country yourself on the **Accuracy** page: pick one and see what we would have said in 2015.
