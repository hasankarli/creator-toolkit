# Ponytail Claims Half the Code. I Ran 80 Tests.

**Tool:** [Ponytail](https://github.com/DietrichGebert/ponytail) 5.4.0  
**Licence:** MIT  
**Kind:** own test  
**Tested on:** 2026-12-17  
**Published on:** 2026-12-18

## What the tool claims

The Ponytail README claims '-53% code, -41% time, -26% cost, -45% tokens' from a benchmark of 39 tasks on Opus 5.5 with 5 runs each. It is a Claude Code skill whose rule is to act like a lazy senior developer.

## What we tested

We ran four small tickets (a percentage coupon, a late-fee bug, a CSV export, input validation on a cart add function) on a small Node order/invoice library we wrote, with 5 runs without Ponytail and 5 with it, on two models: 40 runs per model, 80 in all. 'With' means Claude Code plus Ponytail's own Claude hooks at level full; slash-command skills were not loaded. Each run was graded by 6 hidden checks (4 core, 2 edge) that the agent never saw and that ran outside its folder; the checks were validated to fail on the base code and pass on a reference solution. Lines of code are source lines added, with medians across runs.

- Models: claude-opus-5-5, claude-sonnet-5-5
- Runs: 80
- Environment: Claude Code 2.1.346, no API key; no user-level instructions, skills or MCP servers; Bash enabled; 4 tickets x 5 repeats x 2 arms per model

## Results

| Measure | Value | Note |
|---|---|---|
| Source lines added, median change with Ponytail, Opus | -39% | Ponytail claims -53%; total 359 to 209 lines |
| Source lines added, median change with Ponytail, Sonnet | -33% | Total 230 to 162 lines |
| Output tokens, median change with Ponytail, Opus | -27% | Ponytail claims -45% |
| Output tokens, median change with Ponytail, Sonnet | -9% |  |
| Wall time, median change with Ponytail, Opus / Sonnet | -20% / -7% | Ponytail claims -41% |
| Cost, median change with Ponytail, Opus / Sonnet | -9% / +11% | List-price equivalent from the CLI, not a bill; Ponytail claims -26% |
| Core hidden checks passed with Ponytail, Opus / Sonnet (of 80 each) | 80 / 80 | Same without Ponytail |
| Edge hidden checks passed with Ponytail, Opus (of 40) | 40 | 39 of 40 without Ponytail |
| Edge hidden checks passed with Ponytail, Sonnet (of 40) | 37 | 40 of 40 without Ponytail |
| Sonnet runs with Ponytail on the cart-limit ticket that let two lines of 600 merge into one line of 1200, past the 999 limit, of 5 | 3 | 0 of 5 without Ponytail; Opus with Ponytail 0 of 5, Opus without 1 of 5 |
| Test lines written, Opus, total without / with Ponytail | 470 / 208 | Median change -66% |
| Test lines written, Sonnet, total without / with Ponytail | 100 / 92 | About the same |
| Source lines added on the late-fee bug ticket, median change with Ponytail, Opus / Sonnet | -62% / -83% | All core and edge checks passed in both arms on both models |
| Example pair on the late-fee bug ticket, Sonnet: changed lines without / with Ponytail | 17 / 2 | One example pair; both passed all 6 checks; ticket medians are 12 vs 2 |

## Verdict

My verdict: it really cuts code, just less than promised. Great for bug fixes, risky for rules and limits. Run it on Opus, and write the edge tests yourself.

## Limits

- My own small test app, four short tickets (15-30 s per run), five runs per arm, Claude Code 2.1.346, 17 Dec 2026.
- Fewer lines is not the same as better code; the hidden checks do not reward writing tests, and Ponytail cut the tests Opus wrote.
- Our setup differs from the README benchmark: different tasks, Bash enabled, only the hooks loaded, two models. The README numbers are the vendor's and were not reproduced.
- Only one ticket (the cart limit) showed an edge miss, and only on Sonnet; the verdict about rules and limits rests on that one ticket.
- Cost figures are the CLI's list-price equivalent, not a bill; Sonnet's cost rise is small in absolute terms (0.661 to 0.701 USD in total).
- The add-on prompt was built from these results and was not tested on its own.
- The ticket fixture project (the small order/invoice library the tickets run on) is not published, so these runs cannot be repeated from this page.

## Prompts and commands

### Add-on prompt (built from these results, NOT tested on its own)

prompt · [prompts/addon-prompt-untested.txt](prompts/addon-prompt-untested.txt)

```text
Before you finish: list every rule or limit this change touches (quantities, totals, dates, money, permissions). For each one, add a test for the edge cases: values exactly at the limit, just over it, and combined values that cross it together (like two lines of 600 against a 999 cart limit). Run the tests and fix anything that fails before you call it done.
```

### Test ticket 1: percentage coupon

prompt · [prompts/ticket-1-coupon.txt](prompts/ticket-1-coupon.txt)

```text
We want percentage coupons. The code SPRING15 should take 15% off the cart subtotal. The fixed coupons we already have (WELCOME5, LOYAL10) must keep working the same way.
```

### Test ticket 2: late-fee bug

prompt · [prompts/ticket-2-late-fee.txt](prompts/ticket-2-late-fee.txt)

```text
Bug from accounting: invoice ORD-0002 was due on 2026-03-29. On 2026-03-30 the overdue report said "Nothing overdue" and no late fee was charged. After that date the overdue day counts in the report also look one day short. Please fix it.
```

### Test ticket 3: CSV export

prompt · [prompts/ticket-3-csv-export.txt](prompts/ticket-3-csv-export.txt)

```text
Add an `orders-csv` command to the CLI. It reads an orders JSON file (like data/orders.json) and prints CSV with the columns id, customer, date, items, total. `items` is the total quantity of all lines and `total` is the order total in euros with two decimals (e.g. 232.05). Accounting opens this file in a spreadsheet, and some customer names contain commas or quotes.
```

### Test ticket 4: input validation (cart limit)

prompt · [prompts/ticket-4-validation.txt](prompts/ticket-4-validation.txt)

```text
Items reach the cart from our public shop API, and we have seen junk come through. Make `addItem` reject bad input with a clear error: the quantity must be a whole number from 1 to 999, and `priceCents` must be a whole number of cents, zero or more.
```

## Watch

- [YouTube](https://www.youtube.com/shorts/MwQO9R-PAss)

## Sources

- [Ponytail repository (MIT)](https://github.com/DietrichGebert/ponytail)
