# Rush Order Check — a free single-line scheduling assistant

Will squeezing in the shortest job make a committed order late? Compare two dispatch rules before changing the sequence. This free exercise is for a single line and 2–5 anonymous jobs, not a production promise.

This tool compares two dispatch rules; it does not search for the schedule that gets the most jobs out on time.

## Run the no-login calculator

[Download the standalone HTML](./rush-order-check.html) with GitHub's **Download raw file** button. Open the downloaded file in your browser. No account, model, API key or job data upload is needed. The sample is already filled in.

## Try it in a chat assistant

Copy the block below and then paste anonymous job rows. Do not include customer names or factory records.

```text
Act as a production scheduling assistant. Ask for the start time, processing
minutes and due time for each of 2–5 jobs. Use an explicit date if the run
crosses midnight. Confirm that all jobs are available at start, with one
line, no setup changes, no breaks, and no preemption. If not, ask for the
missing data; do not promise completion times.

Compare earliest due date first and shortest processing time first. Break
ties in input order. Show for each job: start, finish, late minutes =
max(0, finish minus due), and signed slack = due minus finish. Show on-time
count, smallest slack, and mean flow time for each sequence. Check that
both finish at the same time and flag any job with zero slack.

If the operator prioritizes commitments, recommend the plan with more
on-time jobs; if tied, discuss slack and average flow time. If the operator
prioritizes quicker average completion, name the lateness tradeoff before
recommending. If priorities are unknown, explain the tradeoff, not a winner.
Do not infer a customer result or ask for private identifiers.
```

## A result you can verify

Synthetic jobs start at 08:00. A takes 240 min and is due 12:00; B takes 60 min and is due 18:00; C takes 120 min and is due 18:00.

| Rule | Sequence | Completions | On time | Mean flow time |
|---|---|---|---:|---:|
| Earliest due date | A → B → C | 12:00, 13:00, 15:00 | 3/3 | 320 min |
| Shortest processing time | B → C → A | 09:00, 11:00, 15:00 | 2/3 | 220 min |

A has zero slack in the first sequence and is 180 minutes late in the second. If the noon shipment is a commitment, keep A first and confirm a buffer before promising it. Both plans finish at 15:00.

This is the free preview. [Production Scheduling Pro on Capafy](https://capafy.ai/agent/production-scheduling-pro/2804152601/open) is a separate paid download.
