import { BlogArticle } from './articleTypes';

export const ARTICLES_PART_1: BlogArticle[] = [
  {
    slug: 'how-to-calculate-time-duration',
    title: 'How to Calculate Time Duration Between Two Times',
    metaTitle: 'How to Calculate Time Duration Between Two Times | Guide',
    metaDescription:
      'Learn step-by-step how to calculate elapsed time between two clock times, handle borrowing minutes, overnight shifts past midnight, and multi-day date spans.',
    category: 'Fundamentals',
    readTime: '5 min read',
    publishedDate: 'December 28, 2026',
    excerpt:
      'A straightforward method for subtracting a start time from an end time, handling base-60 borrowing, crossing midnight, and converting the answer to decimal hours.',
    recommendedMode: 'duration',
    ctaLabel: 'Open Duration Calculator',
    sections: [
      {
        heading: 'Why Time Subtraction Feels Tricky',
        paragraphs: [
          'Most everyday arithmetic happens in base 10, where one hundred equals ten tens and borrowing moves a neat value of 10 from the column to the left. Clock arithmetic runs in base 60 for minutes and seconds, and base 24 for hours. When you subtract 9:45 from 14:15 on paper, treating the times like decimals (14.15 minus 9.45) produces the wrong answer of 4.70 instead of 4 hours and 30 minutes.',
          'The reliable approach is to convert both times to 24-hour format, align hours and minutes separately, and borrow 60 minutes whenever the ending minutes are smaller than the starting minutes. Once you practice that pattern a couple of times, calculating durations mentally takes only a few seconds.',
        ],
      },
      {
        heading: 'Step-by-Step Method Using 24-Hour Time',
        paragraphs: [
          'Begin by converting both start and end timestamps into the 24-hour clock. For any afternoon time from 1:00 PM through 11:59 PM, add 12 to the hour. Midnight becomes 00:00 and noon stays 12:00. With both times on a single continuous scale, you no longer have to worry about AM and PM confusion.',
          'Next, compare the end minutes with the start minutes. If the end minutes are greater than or equal to the start minutes, subtract directly. If they are smaller, subtract 1 from the end hour and add 60 to the end minutes before subtracting.',
        ],
        example: {
          title: 'Worked Example 1: Standard Workday (09:00 to 17:30)',
          lines: [
            'Start time: 09:00 (9 hours, 0 minutes)',
            'End time: 17:30 (17 hours, 30 minutes)',
            'Minutes: 30 − 0 = 30 minutes',
            'Hours: 17 − 9 = 8 hours',
            'Decimal conversion: 8 + (30 ÷ 60) = 8.5 hours',
          ],
          result: '8 hours 30 minutes (8.5 decimal hours)',
        },
      },
      {
        heading: 'Borrowing 60 Minutes When Ending Minutes Are Smaller',
        paragraphs: [
          'Borrowing is the most common spot for manual errors. Suppose a study session runs from 10:45 AM to 1:20 PM. In 24-hour format, those are 10:45 and 13:20. Because 20 is smaller than 45, rewrite 13:20 as 12 hours and 80 minutes (borrowing 1 hour = 60 minutes).',
          'Now subtract straight down: 80 minus 45 gives 35 minutes, and 12 minus 10 gives 2 hours. The elapsed duration is 2 hours and 35 minutes. You can double-check by adding 2:35 back onto 10:45: adding 15 minutes reaches 11:00, adding 2 hours reaches 13:00, and the remaining 20 minutes bring you to 13:20.',
        ],
        example: {
          title: 'Worked Example 2: Crossing the Hour Boundary',
          lines: [
            'Rewrite 13:20 as 12:80 (borrow 1 hour as 60 minutes)',
            'Subtract minutes: 80 − 45 = 35 minutes',
            'Subtract hours: 12 − 10 = 2 hours',
            'Check by converting to minutes: 800 − 645 = 155 minutes = 2 hr 35 min',
          ],
          result: '2 hours 35 minutes (2.5833 decimal hours)',
        },
      },
      {
        heading: 'Handling Overnight Shifts Past Midnight',
        paragraphs: [
          'Night shifts, red-eye flights, and server maintenance windows frequently start on one calendar day and end on the next. When the end time appears earlier than the start time, add 24 hours to the end time before subtracting. For example, a shift from 22:00 to 06:00 becomes 30:00 minus 22:00, which equals exactly 8 hours.',
          'Another intuitive trick is to split the shift at midnight. From 22:15 to 24:00 is 1 hour and 45 minutes. From 00:00 to 06:30 is 6 hours and 30 minutes. Add those two blocks together to get 7 hours and 75 minutes, then carry 60 minutes into hours to finish with 8 hours and 15 minutes.',
        ],
      },
      {
        heading: 'Multi-Day Durations and Exact Seconds',
        paragraphs: [
          'When an event spans more than 24 hours, always attach calendar dates to both start and end values. Convert full intervening days into 24-hour blocks (or 86,400 seconds per day) and add the partial duration on the first and last days. Remember that in regions observing Daylight Saving Time, a local calendar day can occasionally be 23 or 25 hours long, so UTC day math works best for pure calendar spans while local clock offsets matter for shift scheduling.',
          'If you need precision down to the second—for example in audio editing, lab logs, or sports timing—apply the exact same borrowing rule to seconds first, then minutes, then hours. Converting everything to total integer seconds eliminates rounding drift completely.',
        ],
      },
      {
        heading: 'Common Mistakes to Avoid',
        bullets: [
          'Forgetting to convert PM hours before subtracting morning start times.',
          'Borrowing 100 minutes instead of 60 minutes when crossing an hour boundary.',
          'Using 8.30 as a decimal multiplier for 8 hours and 30 minutes (it should be 8.50).',
          'Forgetting to deduct unpaid breaks when turning shift duration into payable work hours.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-add-hours-and-minutes',
      'decimal-hours-explained',
      '12-hour-vs-24-hour-clock',
    ],
  },
  {
    slug: 'how-to-add-hours-and-minutes',
    title: 'How to Add Hours and Minutes Without Errors',
    metaTitle: 'How to Add Hours and Minutes Correctly | Examples',
    metaDescription:
      'Master adding and subtracting hours, minutes, and seconds using base-60 carrying rules, with worked examples for timesheets, travel, and scheduling.',
    category: 'Fundamentals',
    readTime: '5 min read',
    publishedDate: 'December 27, 2026',
    excerpt:
      'Learn the carry-over rule for base-60 time addition so totals like 1:45 + 2:30 always land cleanly at 4:15 instead of 3:75.',
    recommendedMode: 'timesheet',
    ctaLabel: 'Open Timesheet Adder',
    sections: [
      {
        heading: 'The Core Rule: Carry Every 60 Minutes',
        paragraphs: [
          'Adding durations is similar to adding lengths in feet and inches. Just as 12 inches roll over into 1 foot, 60 minutes roll over into 1 hour and 60 seconds roll over into 1 minute. If you add the columns separately first, you simply convert any excess above 59 into the next larger unit.',
          'For short lists of two or three entries, mental carryover is effortless. For weekly logs containing a dozen or more segments, summing each column before carrying saves effort and reduces the chance of losing track mid-calculation.',
        ],
        example: {
          title: 'Worked Example 1: Adding 1:45 and 2:30',
          lines: [
            'Add hours: 1 + 2 = 3 hours',
            'Add minutes: 45 + 30 = 75 minutes',
            'Carry 60 minutes into 1 hour: 75 = 1 hr 15 min',
            'Combine total: 3 hr + 1 hr 15 min = 4 hr 15 min',
          ],
          result: '4:15 (4 hours 15 minutes = 4.25 decimal hours)',
        },
      },
      {
        heading: 'Adding a Long List of Time Entries',
        paragraphs: [
          'Suppose you tracked five work blocks across a day: 1:25, 2:50, 0:45, 1:40, and 2:15. Rather than carrying after every single pair, sum all hours together and all minutes together in one pass.',
          'Total hours: 1 + 2 + 0 + 1 + 2 = 6 hours. Total minutes: 25 + 50 + 45 + 40 + 15 = 175 minutes. Next, divide 175 by 60. Since 60 fits into 175 twice (120 minutes) with a remainder of 55 minutes, 175 minutes equals 2 hours and 55 minutes. Adding that to 6 hours gives a clean final total of 8 hours and 55 minutes.',
        ],
        example: {
          title: 'Worked Example 2: Totaling Five Work Blocks',
          lines: [
            'Sum hours column: 1 + 2 + 0 + 1 + 2 = 6 hr',
            'Sum minutes column: 25 + 50 + 45 + 40 + 15 = 175 min',
            'Divide minutes by 60: 175 ÷ 60 = 2 remainder 55',
            'Final sum: (6 + 2) hr 55 min',
          ],
          result: '8:55 (8 hours 55 minutes)',
        },
      },
      {
        heading: 'Why Base-60 Addition Beats Spreadsheets for Quick Checks',
        paragraphs: [
          'In spreadsheet programs like Excel or Google Sheets, entering "1:45" stores a fractional day internally. If a cell wraps past 24 hours without custom [h]:mm formatting, a 26-hour-30-minute project displays as "2:30" and quietly hides an entire day of work.',
          'Using a dedicated time calculator or checking your column sum with the divide-by-60 remainder rule protects you from silent wrap-around bugs, especially when preparing client invoices or multi-day production schedules.',
        ],
      },
      {
        heading: 'Adding Seconds Alongside Hours and Minutes',
        paragraphs: [
          'When working with video timelines, podcast editing, or athletic splits, start from the smallest unit on the right. Add all seconds, divide by 60, keep the remainder as seconds, and carry the quotient into the minutes column. Repeat the exact same division by 60 for minutes to carry into hours.',
          'For example, adding 1:58:40 and 0:03:35 gives 1 hour, 61 minutes, and 75 seconds. First convert 75 seconds into 1 minute and 15 seconds (leaving 1 hour, 62 minutes, 15 seconds). Then convert 62 minutes into 1 hour and 2 minutes to arrive at 2:02:15.',
        ],
      },
      {
        heading: 'Adding a Duration to a Clock Time',
        paragraphs: [
          'Finding when a task finishes works the same way, except hours wrap modulo 24 on a 24-hour clock (or modulo 12 with an AM/PM flip). If a meeting starts at 10:45 AM and runs for 1 hour and 50 minutes, add to get 11:95. Carry 60 minutes to reach 12:35 PM. If you add another 12 hours, you land at 12:35 AM the following calendar day.',
          'For recurring schedule offsets—such as setting reminders 2 days, 4 hours, and 15 minutes in the future—our Add / Subtract mode computes both the new clock time and the exact day shift automatically.',
        ],
      },
      {
        heading: 'Practical Mental Shortcut: Rounding Up to the Hour',
        paragraphs: [
          'To add minutes quickly in your head, notice how many minutes the first number needs to reach 60. For 1:45 + 2:30, take 15 minutes from :30 to bump 1:45 up to 2:00. Now you only have 2:00 + 2:15 left, which immediately reads 4:15. This complement technique works equally well for subtracting breaks from shift totals.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-calculate-time-duration',
      'converting-minutes-to-hours',
      'how-to-calculate-work-hours',
    ],
  },
  {
    slug: 'decimal-hours-explained',
    title: 'Decimal Hours Explained: Payroll, Billing & Conversion',
    metaTitle: 'Decimal Hours Explained: Conversion Formula & Table',
    metaDescription:
      'Understand what decimal hours are, why payroll and invoicing systems require them, and how to convert H:M:S times into accurate decimal figures.',
    category: 'Payroll & Work',
    readTime: '6 min read',
    publishedDate: 'December 27, 2026',
    excerpt:
      'Stop multiplying wages by clock notation like 8.30. Learn why 8 hours 30 minutes is 8.50 decimal hours and grab the quick conversion formula.',
    recommendedMode: 'converter',
    ctaLabel: 'Open Decimal Converter',
    sections: [
      {
        heading: 'What Are Decimal Hours?',
        paragraphs: [
          'Decimal hours express hours and partial hours using standard base-10 decimals instead of minutes and seconds. In clock notation, 8 hours and 30 minutes is written 8:30. In decimal notation, because 30 minutes is exactly half of an hour, that same duration is written 8.5 (or 8.50) hours.',
          'Every payroll platform, accounting suite, and freelance invoicing tool expects decimal hours because currency is calculated in base 10. You can multiply 8.5 hours by $30 per hour directly to get $255.00. Multiplying 8.30 by $30 would produce $249.00 and underpay the worker by $6.00 on a single shift.',
        ],
      },
      {
        heading: 'The Exact Conversion Formula',
        paragraphs: [
          'To convert any duration from hours, minutes, and seconds into decimal hours, leave the whole hours alone, divide the minutes by 60, and divide the seconds by 3,600. Add all three numbers together to get your decimal value.',
          'Formula: Decimal Hours = Hours + (Minutes ÷ 60) + (Seconds ÷ 3600). When rounding for payroll, most employers round to two decimal places (hundredths of an hour) or four decimal places internally before multiplying by the hourly rate.',
        ],
        example: {
          title: 'Worked Example: Converting 7:45:00 and 8:20:00',
          lines: [
            '7 hr 45 min → 7 + (45 ÷ 60) = 7 + 0.75 = 7.75 hours',
            'At $28/hr: 7.75 × 28 = $217.00',
            '8 hr 20 min → 8 + (20 ÷ 60) = 8 + 0.3333 = 8.3333 hours',
            'At $28/hr (exact): 8.3333 × 28 = $233.33 (vs. rounded 8.33 × 28 = $233.24)',
          ],
          result: 'Keep full precision until the final dollar amount for fairness.',
        },
      },
      {
        heading: 'Common Minutes-to-Decimal Reference Table',
        paragraphs: [
          'Memorizing the quarter-hour and ten-minute increments makes reading timesheets dramatically faster. Notice how every 6 minutes adds exactly 0.10 to the decimal value because 6 divided by 60 is 0.1.',
        ],
        table: {
          headers: ['Minutes', 'Fraction of Hour', 'Decimal Hours', 'At $20/hr'],
          rows: [
            ['6 min', '1/10', '0.10', '$2.00'],
            ['15 min', '1/4', '0.25', '$5.00'],
            ['20 min', '1/3', '0.3333', '$6.67'],
            ['30 min', '1/2', '0.50', '$10.00'],
            ['40 min', '2/3', '0.6667', '$13.33'],
            ['45 min', '3/4', '0.75', '$15.00'],
            ['54 min', '9/10', '0.90', '$18.00'],
            ['60 min', '1/1', '1.00', '$20.00'],
          ],
        },
      },
      {
        heading: 'Converting Back: Decimal Hours to H:M:S',
        paragraphs: [
          'Sometimes a client report or payroll stub shows a figure like 6.35 hours and you want to know how many minutes that actually represents. Separate the whole number (6 hours) from the decimal part (0.35). Multiply the decimal part by 60: 0.35 × 60 = 21 minutes. So 6.35 decimal hours equals 6 hours and 21 minutes.',
          'If multiplying by 60 still leaves a decimal—say 0.358 hours × 60 = 21.48 minutes—multiply that leftover decimal (0.48) by 60 again to obtain seconds: 0.48 × 60 = 28.8 seconds (roughly 29 seconds). The final value is 6:21:29.',
        ],
      },
      {
        heading: 'Rounding Rules in Payroll and Freelancing',
        paragraphs: [
          'Small rounding differences accumulate rapidly across a team or a full year of client billing. Many companies round punches to the nearest 5, 6 (tenths of an hour), or 15 minutes (quarter-hour increments). Under standard fairness guidelines, rounding rules should always be applied consistently—both rounding down and rounding up neutrally—rather than always favoring the employer or vendor.',
          'When digital timestamps are already exact to the minute or second, calculating directly from integer seconds and only rounding the final currency figure to cents gives the most transparent invoice for everyone involved.',
        ],
      },
      {
        heading: 'The Easiest Trick: Divide Minutes by 6',
        paragraphs: [
          'Because 60 is just 6 × 10, mentally dividing minutes by 6 and shifting the decimal one place left converts any clean multiple of 6 instantly. For example, 18 minutes ÷ 6 = 3, shift left to get 0.30. For 42 minutes ÷ 6 = 7, shift left to get 0.70. Even for values between multiples, 33 minutes sits halfway between 30 (0.50) and 36 (0.60), giving 0.55.',
        ],
      },
    ],
    relatedSlugs: [
      'converting-minutes-to-hours',
      'how-to-calculate-work-hours',
      'time-and-a-half-pay-explained',
    ],
  },
  {
    slug: 'how-to-calculate-work-hours',
    title: 'How to Calculate Work Hours for Accurate Timesheets',
    metaTitle: 'How to Calculate Work Hours & Break Deductions | Guide',
    metaDescription:
      'Step-by-step guide to calculating daily and weekly work hours, subtracting unpaid lunch breaks, handling split shifts, and converting totals for payroll.',
    category: 'Payroll & Work',
    readTime: '6 min read',
    publishedDate: 'December 27, 2026',
    excerpt:
      'Calculate net payable hours from clock-in and clock-out punches while deducting unpaid meal breaks and spotting weekly overtime early.',
    recommendedMode: 'timesheet',
    ctaLabel: 'Open Timesheet Calculator',
    sections: [
      {
        heading: 'Gross Time vs. Net Payable Hours',
        paragraphs: [
          'Every accurate timesheet starts by distinguishing gross elapsed time from net payable work hours. Gross time is the full span between first clock-in and final clock-out. Net payable hours subtract any unpaid meal breaks or off-the-clock gaps between split shifts.',
          'For example, an employee who arrives at 09:00 and leaves at 17:30 has a gross span of 8 hours and 30 minutes. With an unpaid 30-minute lunch break, their net payable work duration drops to exactly 8 hours (8.00 decimal hours). Paid rest breaks, typically 10 to 15 minutes depending on local policy or labor law, remain inside the payable total.',
        ],
      },
      {
        heading: 'Calculating a Full Day With a Lunch Break',
        paragraphs: [
          'There are two equivalent ways to calculate a standard day with a lunch break. First, take the full start-to-end duration and subtract the break length. Second, treat morning and afternoon blocks as two separate entries and add them together.',
          'Using the split-block method is often better for compliance because it documents the exact start and stop of each unpaid break rather than just assuming a fixed deduction.',
        ],
        example: {
          title: 'Worked Example: Split Day Shift',
          lines: [
            'Morning block: 08:30 to 12:15 → 3 hr 45 min (3.75 hrs)',
            'Afternoon block: 13:00 to 17:30 → 4 hr 30 min (4.50 hrs)',
            'Gross span: 08:30 to 17:30 = 9 hr 00 min',
            'Unpaid lunch: 12:15 to 13:00 = 45 min (0.75 hrs)',
            'Net payable: 3.75 + 4.50 = 8.25 hrs (8 hr 15 min)',
          ],
          result: '8 hours 15 minutes payable (8.25 decimal hours)',
        },
      },
      {
        heading: 'Totaling a Weekly Timesheet',
        paragraphs: [
          'Never round each day to the nearest quarter-hour before summing the week unless your formal payroll policy explicitly states daily rounding. Rounding down 7 minutes every day across five shifts quietly removes 35 minutes of earned pay each week—over 30 hours per year.',
          'Instead, add exact hours and minutes across Monday through Friday (and weekend shifts if worked), deduct only actual unpaid breaks, and convert the weekly total into decimal hours once at the end. Multiply that total by the regular hourly rate, or split regular and overtime hours if the total exceeds your weekly threshold.',
        ],
        table: {
          headers: ['Day', 'Work Blocks', 'Break', 'Net Time', 'Decimal'],
          rows: [
            ['Monday', '08:30 – 17:00', '30 min', '8:00', '8.00'],
            ['Tuesday', '09:00 – 18:15', '30 min', '8:45', '8.75'],
            ['Wednesday', '08:45 – 17:15', '30 min', '8:00', '8.00'],
            ['Thursday', '09:00 – 17:30', '45 min', '7:45', '7.75'],
            ['Friday', '08:30 – 16:45', '30 min', '7:45', '7.75'],
            ['Weekly Total', '5 shifts', '165 min', '40:15', '40.25'],
          ],
        },
      },
      {
        heading: 'Common Timesheet Edge Cases',
        bullets: [
          'Overnight shifts crossing midnight: verify which calendar date the hours belong to according to your pay period cutoff.',
          'Multiple pay rates: track hours on separate lines if weekend, holiday, or on-call rates differ from base pay.',
          'Daylight Saving transitions: document actual elapsed hours worked on spring-forward or fall-back nights rather than subtracting local clock labels blindly.',
          'Reimbursable travel or setup time: log clearly labeled entries so payroll managers and clients can approve them without back-and-forth.',
        ],
      },
      {
        heading: 'Quick Audit Checklist Before Submitting',
        paragraphs: [
          'Before handing in a timesheet or issuing an invoice, scan for three fast red flags: any entry where the break accidentally exceeds the shift, any missing AM/PM flip that turns an 8-hour day into a 20-hour day, and any decimal conversion mistake such as writing 8.30 instead of 8.50. Running the entries through the Timesheet & Pay mode catches all three immediately.',
        ],
      },
    ],
    relatedSlugs: [
      'time-and-a-half-pay-explained',
      'decimal-hours-explained',
      'how-to-track-time-for-freelancers',
    ],
  },
  {
    slug: 'time-and-a-half-pay-explained',
    title: 'Time-and-a-Half Pay Explained: Overtime Calculation Guide',
    metaTitle: 'Time-and-a-Half Pay Explained: Formula & Examples',
    metaDescription:
      'Learn how time-and-a-half (1.5x) overtime pay works, how to calculate regular vs overtime hours, and worked examples for hourly and tipped paychecks.',
    category: 'Payroll & Work',
    readTime: '5 min read',
    publishedDate: 'December 27, 2026',
    excerpt:
      'Understand the exact 1.5x multiplier formula, split a 45-hour week into regular and overtime earnings, and verify your paycheck totals.',
    recommendedMode: 'timesheet',
    ctaLabel: 'Estimate Overtime Pay',
    sections: [
      {
        heading: 'What Does Time-and-a-Half Mean?',
        paragraphs: [
          'Time-and-a-half refers to an overtime pay rate equal to 1.5 times an employee’s regular hourly wage (their base rate plus half of that rate). If your normal hourly wage is $20.00, your time-and-a-half overtime rate is $20.00 × 1.5 = $30.00 per hour.',
          'In many jurisdictions—including standard U.S. federal overtime guidelines for non-exempt workers—hours worked beyond 40 in a single workweek qualify for time-and-a-half. Some regions, union contracts, or holiday schedules also apply daily overtime thresholds (such as after 8 hours in a day) or double-time (2.0×) rates on specific holidays.',
        ],
      },
      {
        heading: 'The Step-by-Step Overtime Formula',
        paragraphs: [
          'Calculating gross weekly pay with overtime takes four clean steps: determine net decimal hours worked for the week, split them into regular hours (up to the threshold) and overtime hours (everything above the threshold), compute the overtime rate (Base Rate × 1.5), and add both dollar amounts together.',
          'A helpful check is to compute all hours at 1.0× base pay first, then add an extra 0.5× premium only for the overtime hours. Both methods produce the exact same total to the penny.',
        ],
        example: {
          title: 'Worked Example: 45.5 Hours at $24.00/hour',
          lines: [
            'Total weekly hours: 45 hr 30 min = 45.50 decimal hours',
            'Regular hours: 40.00 hrs × $24.00 = $960.00',
            'Overtime hours: 5.50 hrs (45.50 − 40.00)',
            'Overtime rate: $24.00 × 1.5 = $36.00/hr',
            'Overtime pay: 5.50 × $36.00 = $198.00',
          ],
          result: 'Total gross pay: $960.00 + $198.00 = $1,158.00',
        },
      },
      {
        heading: 'Common Time-and-a-Half Rates Reference',
        paragraphs: [
          'Notice that the extra half-rate premium is simply 50% of the base wage. You can add that half-rate mentally to verify any paycheck quickly.',
        ],
        table: {
          headers: ['Regular Rate', 'Half-Rate (+0.5×)', 'Time-and-a-Half (1.5×)', 'Double Time (2.0×)'],
          rows: [
            ['$16.00', '+$8.00', '$24.00', '$32.00'],
            ['$20.00', '+$10.00', '$30.00', '$40.00'],
            ['$24.00', '+$12.00', '$36.00', '$48.00'],
            ['$30.00', '+$15.00', '$45.00', '$60.00'],
            ['$35.00', '+$17.50', '$52.50', '$70.00'],
            ['$42.00', '+$21.00', '$63.00', '$84.00'],
          ],
        },
      },
      {
        heading: 'Watch Out for Biweekly Averaging Myths',
        paragraphs: [
          'A frequent payroll misconception occurs with biweekly pay periods (paid every two weeks). Even if a paycheck covers 80 regular hours across 14 days, overtime is normally calculated independently per individual 7-day workweek.',
          'For example, working 46 hours in week one and 34 hours in week two totals 80 hours across the pay period, yet week one still contains 6 hours of overtime. Always keep weekly totals separate rather than blending two weeks together.',
        ],
      },
      {
        heading: 'Handling Paid Time Off and Holidays',
        paragraphs: [
          'Under baseline rules in many regions, only hours actually worked count toward the 40-hour overtime threshold. If you take 8 hours of paid vacation on Monday and work 36 hours Tuesday through Friday, your paycheck reflects 44 paid hours, but usually none are paid at 1.5× unless your company handbook or union agreement explicitly counts PTO toward overtime.',
          'Always double-check your local labor regulations and employment agreement because rules vary widely by country, state, and role classification. Our Timesheet & Pay calculator lets you enable the 1.5× toggle and customize the threshold to test any scenario instantly.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-calculate-work-hours',
      'decimal-hours-explained',
      'how-to-track-time-for-freelancers',
    ],
  },
];
