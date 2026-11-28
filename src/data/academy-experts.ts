/*
 * Customer track, stages 5 and 6: the HR Expert and the Manufacturing Expert.
 * Written from the Help Center articles in the platform repo
 * (crm-frontend/src/help/articles: employees, leave, attendance, payroll,
 * pay runs, salary payment, advances, final settlement; bills of materials,
 * production orders, production plan, wastage, manufacturing settings), like
 * the stages before them. The answers to the quizzes are on the server
 * (crm-core/src/academy/academy.keys.ts).
 */
import type { Course } from './academy';

export const EXPERT_STAGES: Course[] = [
  {
    id: 'hr',
    track: 'customer', stage: 5,
    title: 'XionERP Certified HR Expert',
    audience: 'Customers · Stage 5',
    blurb: 'People and payroll in depth: employee records and exits, leave, attendance, the payroll month, pay runs and salary payment, advances, loans and final settlement.',
    outcome: 'You can run HR and payroll in XionERP from the day someone joins to the day they leave, and pay every month with figures you can explain.',
    lessons: [
      {
        id: 'employees', title: `Employee records, logins and exits`, minutes: 6,
        blocks: [
          { t: 'p', text: `The employee master is one record for each person: their job, documents, pay and bank details. Payroll, leave, attendance, appraisals and the HR 360 View all read from it, so a mistake here shows up everywhere. A record usually comes from an accepted offer, and ends when you record the person's exit.` },
          { t: 'path', text: `Human Resources > Core HR > Employees` },
          { t: 'ul', items: [
            `Convert from Offer creates the employee as Onboarding from an approved, sent or accepted offer, so nothing is typed twice. The onboarding tasks are made from your template.`,
            `Job & Org holds the department, designation, cost centre and Reports To. The designation decides the job description, the grade pay and the appraisal goals. Position shown as Not set in red means the person has no designation.`,
            `Joining date is where service, tenure and gratuity are counted from. Probation starts at 3 months.`,
            `Compensation & Bank holds the basic salary and the IBAN. A person with no account number cannot be ticked later on Salary Payment.`,
            `Where your company keeps separate books per entity, the Entity field says who employs the person. Their payroll cost, advances and salary payments go into that entity's books.`,
          ] },
          { t: 'p', text: `A work email and a permission group together give the person a login when the record is saved. For someone who has none, the key on their row gives one and shows the temporary password once. If a login already exists on that email it is linked instead.` },
          { t: 'tip', text: `Use the exit button at the end of the row to record that someone has left, not the Status field. It asks for the last working day, the reason and whether notice was served, sets the status to Exited and, the first time, raises a draft final settlement. Recorded it on the wrong person? Open the exit again and choose Reverse exit.` },
        ],
        remember: [`Record a leaver with the exit button, never by editing Status: it raises the draft final settlement.`, `The designation, not the person, decides the job description, grade pay and appraisal goals.`],
      },
      {
        id: 'leave', title: `Leave: types, requests and approvals`, minutes: 7,
        blocks: [
          { t: 'p', text: `Leave Types are the kinds of leave your company gives, such as Annual Leave, with the days a year, whether it is paid and whether it carries forward. Apply for Leave offers these types and builds each employee's balances from them.` },
          { t: 'path', text: `Human Resources > Leave Management > Leave Types` },
          { t: 'ul', items: [
            `Annual Grant puts the full Days / Year on the balance at the start of the year. Monthly Accrual starts the year at zero and earns Days / Month.`,
            `Paid off means the approved days of that type are deducted in the payroll run.`,
            `Carry Forward with Max Carry Days lets unused days move into next year. Carried days count as available.`,
            `Allow Advance (negative) lets a balance go below zero. Without it, a request for more days than are available is refused.`,
            `A type can be limited to one country or one gender; an employee does not see a type that is not meant for them.`,
          ] },
          { t: 'tip', text: `A balance is made once a year for each employee and type. If you change Days / Year later, balances already made keep the days they started with; the change applies to balances made from then on.` },
          { t: 'p', text: `An employee applies on Apply for Leave. Only working days are counted: the company's weekend days and public holidays inside the dates are left out. A half day counts as 0.5. A type that needs a certificate, such as sick leave, asks for it. Submitting saves the request as PENDING with a number such as LR-2026-0045, and the days move into Pending on the balance card.` },
          { t: 'path', text: `Human Resources > Leave Management > Leave Approvals` },
          { t: 'ul', items: [
            `The line manager approves first. This only passes the request to HR: it stays PENDING and the days stay pending.`,
            `HR's approval grants the leave. The status becomes APPROVED and the days move from pending to used.`,
            `Reject, with an optional reason the employee sees, ends the request at either step and returns the days. A rejected request is finished; the employee applies again.`,
            `An approved leave can be cancelled on Apply for Leave before its first day, and the used days go back.`,
          ] },
        ],
        remember: [`Only HR's approval grants leave; the manager's approval passes it on.`, `Weekends and public holidays are not counted as leave days.`],
      },
      {
        id: 'attendance', title: `Attendance: check-in and the daily sheet`, minutes: 5,
        blocks: [
          { t: 'p', text: `Attendance decides how many days a person is paid for, so it is worth getting right every day, not at the end of the month. XionERP gives you two ways to record it, and both feed the same days that payroll reads.` },
          { t: 'path', text: `Human Resources > Time & Attendance > Check In / Out` },
          { t: 'ul', items: [
            `An employee can check in once a day. Someone is marked Late when they check in after the shift's start time plus its grace minutes.`,
            `A day shows Half Day when the hours between check-in and check-out are fewer than the shift's Half-day hours.`,
            `The second tab sets up work sites. A check-in away from them is either only flagged or refused, depending on the mode you choose. Refusing applies to people checking themselves in; HR checking someone in is never refused.`,
            `To record where an employee really is, they check in themselves under Me > My Attendance.`,
          ] },
          { t: 'p', text: `For a place where somebody simply marks who came in, such as a factory or a shop, use the Attendance Sheet. Each morning you press Mark the other N present, then click the day of each person who is absent, on leave or on a half day and pick it. Forty-six people with three absent is one press and three clicks.` },
          { t: 'path', text: `Human Resources > Time & Attendance > Attendance Sheet` },
          { t: 'tip', text: `The weekly off is the company's own, or its country's: Friday and Saturday in the Gulf, Saturday and Sunday in Sri Lanka and India. Holidays come from the HR holiday list. Once the month's payroll is approved the sheet is locked, so pay and attendance cannot disagree. Reopening the month in Run Payroll unlocks it.` },
        ],
        remember: [`Mark attendance every morning; any day can be corrected until the month's payroll is approved.`, `The attendance sheet and Run Payroll read the same days.`],
      },
      {
        id: 'payroll', title: `The salary structure and the payroll month`, minutes: 7,
        blocks: [
          { t: 'p', text: `Salary Structure holds the pay components, the amounts each designation or grade gets, and the statutory rules for each country. Set it up before the first pay run: Run Payroll reads it every time.` },
          { t: 'path', text: `Human Resources > Payroll > Salary Structure` },
          { t: 'ul', items: [
            `A component is an earning or a deduction. Its calculation is either a Fixed Amount or a percentage of Basic. Typing 2000 for a percentage component means 2000 percent, so check which it is.`,
            `A pay group rule gives one designation or grade a different amount, for example a higher Transport Allowance for drivers.`,
            `When two rules reach the same person, the more specific wins: designation and grade together, then designation alone, then grade alone. The employee's own record beats all of them.`,
            `You cannot delete a component. Change it, or switch it off for the groups that should not get it.`,
          ] },
          { t: 'p', text: `Run Payroll works one month at a time. You choose the month and the working days in it (26 unless you change it). That one number is used for everybody: an absence takes off one working day's share of every earning, not only basic, so with 26 working days one absent day takes off 1/26. A half day counts as half present and half absent. Leave days take nothing off.` },
          { t: 'path', text: `Human Resources > Payroll > Run Payroll` },
          { t: 'ul', items: [
            `Step one is attendance, the same grid as the Attendance Sheet. Anyone with nothing recorded all month is named and shaded: a blank row means nobody has said, not that they worked no days.`,
            `Attendance is settled closes step one and works out the salary sheet. Loan instalments due this month appear as LOAN.`,
            `Click any figure to change it. You must give a reason; the original figure, who changed it and when are kept. A change that would leave someone with less than nothing is refused.`,
            `Rebuild works the whole sheet out again and loses everything changed by hand. You are asked first.`,
            `Approve the run locks the month. It is refused while anyone has a negative net pay.`,
          ] },
          { t: 'tip', text: `Found a mistake after approving? Reopen this month sends it back to the attendance step. Only administrators and groups given that right can do it, and it is refused once the pay run made from the sheet is approved or posted. After approving again, press Reprocess on Pay Runs.` },
        ],
        remember: [`One working-days number is used for everyone in the month.`, `Approving locks the month; reopening is the only way back, and not once the pay run made from it is approved or posted.`],
      },
      {
        id: 'payruns', title: `Pay runs and paying salaries`, minutes: 6,
        blocks: [
          { t: 'p', text: `Approving the payroll month fixes the figures. Pay Runs then turns them into payslips, posts the wages to the books and gives you the bank file. Salary Payment is where the money is released.` },
          { t: 'path', text: `Human Resources > Payroll > Pay Runs` },
          { t: 'ul', items: [
            `New Pay Run creates a Draft run for one month and one country.`,
            `Process (or Reprocess) makes a payslip for every active employee in that country, copied from the approved sheet exactly as approved.`,
            `Approve marks the run and its payslips Approved.`,
            `Post to accounts writes the payroll journal and makes one amount owed to each employee. A run can only be posted once, and only when approved.`,
            `WPS File shows and downloads the bank transfer list as CSV. An employee with no IBAN shows MISSING, because a bank rejects a file with one missing. Add the IBAN on the employee record and reprocess before posting.`,
          ] },
          { t: 'tip', text: `Processed the run and nobody was included? The run's country did not match any active employee. Create the run for the country they are in, or set the employee's work location.` },
          { t: 'p', text: `Employees appear on Salary Payment when a pay run is posted, and leave the list once they are paid. You tick the people to pay, choose the bank under Paid from, and pay. The journal credits that bank's ledger account, or your Cash account when none is chosen.` },
          { t: 'path', text: `Human Resources > Payroll > Salary Payment` },
          { t: 'ul', items: [
            `A person with no account number cannot be ticked.`,
            `Hold keeps one person back with a reason. They stay as held until you tick and pay them later.`,
            `Where your company keeps separate books per entity, pay one entity's staff at a time from that entity's own bank.`,
          ] },
        ],
        remember: [`Post to accounts makes wages owed; Salary Payment releases the money.`, `A pay run can be posted only once, so fix IBANs before you post.`],
      },
      {
        id: 'settlement', title: `Advances, loans and final settlement`, minutes: 6,
        blocks: [
          { t: 'p', text: `A salary advance or loan is money you give an employee now and take back from their payslips. Raising it only records the request. It needs Approve, and then Pay out, which is the step that records the money leaving.` },
          { t: 'path', text: `Human Resources > Payroll > Salary Advances & Loans` },
          { t: 'ul', items: [
            `The advance is an asset, money the company expects back, not an expense. It is held in Employee Advances (1180).`,
            `After pay out, one instalment comes off each payroll run until it is settled, from the month in Starting from if you chose one.`,
            `Only what the net pay can bear is taken, so nobody is paid a negative wage. The rest stays owed and comes off later runs.`,
            `A second advance to someone who still owes money is allowed. You are warned of the balance, and both are recovered, oldest first.`,
          ] },
          { t: 'p', text: `When an employee pays back in cash or by transfer instead, record it on Loan Repayments with Take payment on their row.` },
          { t: 'p', text: `When someone leaves, Final Settlement works out what is owed: end of service gratuity, unused leave and the last month's salary, plus amounts you enter such as notice pay or a loan to recover. Only employees with a leaving date are listed, so record the exit first.` },
          { t: 'path', text: `Human Resources > Payroll > Final Settlement` },
          { t: 'ul', items: [
            `Save settlement keeps it as a draft; Approve agrees it. Approve is refused while exit clearance items that block settlement are still pending, such as property not returned.`,
            `If a payslip already exists for the month they left, the final month's salary is not added again: it was paid through payroll.`,
            `Mark paid only records that the settlement has been paid, and then it cannot be changed. Nothing is paid or posted to the books from this screen.`,
          ] },
          { t: 'tip', text: `Pay the settlement the usual way, from a bank or cash account of the entity that employs the person, then come back and mark it paid.` },
        ],
        remember: [`Raise, approve, pay out: an advance has not left the bank until it is paid out.`, `Mark paid on a final settlement records a payment; it does not make one.`],
      },
    ],
    quiz: [
      { id: 'h1', q: `A colleague has resigned and left. How do you record it?`, options: [`Change the Status field to Exited`, `Use the exit button on their row with the last working day and reason`, `Delete the employee`, `Turn off their login and leave the record`] },
      { id: 'h2', q: `An employee takes leave from Monday to Sunday and the company's weekend is Friday and Saturday. Which days count?`, options: [`Every calendar day`, `Only the days that fall on a weekday, public holidays included`, `Half of the days`, `Only working days: weekends and public holidays are left out`] },
      { id: 'h3', q: `A line manager approves a leave request. What is its status now?`, options: [`Still PENDING: it now waits for HR, and only HR's approval grants the leave`, `APPROVED, and the days are used`, `REJECTED`, `CANCELLED`] },
      { id: 'h4', q: `What is the quickest way to fill in attendance each morning?`, options: [`Type every person for every day`, `Wait until payroll fills it in`, `Open the Attendance Sheet, press Mark the other N present, then click the days of people who are absent, on leave or on a half day`, `Ask each employee to send an email`] },
      { id: 'h5', q: `The payroll month has 26 working days. One employee is absent for one day. What comes off their pay?`, options: [`1/26 of every earning, not only basic`, `Only 1/26 of basic`, `A whole week`, `Nothing, because absences only affect leave`] },
      { id: 'h6', q: `You changed several figures by hand on the salary sheet and then press Rebuild. What happens?`, options: [`The changes are kept`, `Everything changed by hand is lost, after you are asked`, `Only the reasons are lost`, `The month is approved`] },
      { id: 'h7', q: `What does Approve the run do in Run Payroll?`, options: [`Pays the employees`, `Posts the wages to the accounts`, `Sends payslips by email`, `Locks the month, so that Pay Runs can make payslips from the approved sheet`] },
      { id: 'h8', q: `A pay run has been posted. Where is the money released to the employees?`, options: [`Pay Runs, with the Approve button`, `Loan Repayments`, `Salary Payment`, `Final Settlement`] },
      { id: 'h9', q: `An employee has a salary advance and one month's net pay is smaller than the instalment. What is taken?`, options: [`The full instalment, even if the net pay goes negative`, `Only what the net pay can bear; the rest stays owed and comes off later runs`, `Nothing, and the loan is cancelled`, `The employee's next advance`] },
      { id: 'h10', q: `What does Mark paid do on a final settlement?`, options: [`Records that it has been paid and locks it; nothing is paid or posted from that screen`, `Pays the employee from the bank`, `Posts the payment to the books`, `Reverses the employee's exit`] },
    ],
  },
  {
    id: 'manufacturing',
    track: 'customer', stage: 6,
    title: 'XionERP Certified Manufacturing Expert',
    audience: 'Customers · Stage 6',
    blurb: 'Making things in XionERP: bills of materials, production orders, issuing and receiving, what the goods cost, the production plan, wastage and the settings production needs.',
    outcome: 'You can set up production, run an order from draft to finished goods, plan what to make next, and explain what each product cost and where material was lost.',
    lessons: [
      {
        id: 'bom', title: `Bills of materials: the recipe`, minutes: 6,
        blocks: [
          { t: 'p', text: `A bill of materials is the recipe for a product you make: the stages it goes through, the materials each stage uses, and any labour or overheads. Production orders, the Production Plan and Cut Orders are raised from it. Saving one moves no stock and posts nothing.` },
          { t: 'path', text: `Manufacturing > Bills of Materials` },
          { t: 'ul', items: [
            `Product it makes must be a stock item, not a service. Name tells this recipe apart from others for the same product, such as Standard or Premium.`,
            `One run makes says how many the quantities below make. A bakery writes its recipe for a batch of 50, a paint maker for 200 litres.`,
            `Stages come in order. One stage is enough for a simple product; each has a name, and a work centre and floor instructions if you want them.`,
            `Materials are written for one run. A service cannot be a material, and a product cannot be a material of itself, even in steps.`,
            `Wastage % is the loss you expect: 3 means 3% more is issued than the recipe uses.`,
            `Labour and overheads are optional. They are charged per unit made or per hour, and added to what each unit costs when finished goods are received.`,
          ] },
          { t: 'p', text: `A material that has a recipe of its own shows Made here: it is an in-between product, such as dough used to make sticks. The Production Plan makes it rather than buying it.` },
          { t: 'tip', text: `Orders already raised keep their own copy of the recipe, so a change only affects new orders and drafts changed afterwards. To change a recipe from a certain day, use New version. For a style that comes in many sizes and colours, Every size and colour lets one recipe serve the whole style, with a quantity for each size where it differs.` },
          { t: 'p', text: `Check quality before stock sends the goods made by this recipe to a quality hold warehouse until they are passed or rejected on Quality Check. The default, Straight to stock, receives them straight into stock.` },
        ],
        remember: [`Saving a bill of materials moves no stock and posts nothing.`, `A change to a recipe affects new orders only; raised orders keep their own copy.`],
      },
      {
        id: 'order', title: `Production orders: release, issue and return`, minutes: 7,
        blocks: [
          { t: 'p', text: `A production order makes a quantity of one product from its bill of materials. You raise it as a draft, release it, issue the materials to the factory floor, mark each stage as it is done, and receive the finished goods into stock.` },
          { t: 'path', text: `Manufacturing > Production Orders` },
          { t: 'ul', items: [
            `Pick the product and the recipe, and How many. The materials needed are the recipe's quantities divided down to one unit, plus the expected wastage, times that quantity.`,
            `Start and Due are the dates. The due date shows in red once it has passed.`,
            `Made by is In the factory or An outside worker, who is paid by the piece. The piece rate replaces the recipe's labour and overheads on that order.`,
            `Materials from, Work in progress and Finished goods to are three warehouses. Work in progress must be a warehouse of its own, different from the other two, or the order is refused.`,
          ] },
          { t: 'p', text: `A draft has Change, Release to production, Ask the store and Cancel. Once released, the buttons are Issue materials, Return unused, Receive finished goods, Ask the store and Cancel.` },
          { t: 'p', text: `Issue materials moves materials from the materials warehouse to work in progress. They keep their batch numbers and are still your stock: Stock by Warehouse shows what is on the floor. Each line is filled with what is still to go out; change it or leave it at 0. The first issue starts the first stage.` },
          { t: 'ul', items: [
            `In stock turns red where the warehouse holds less than you are issuing, with a button to ask the store for the rest.`,
            `If any line is short and your company does not allow negative stock, nothing is issued.`,
            `Add another material issues something not on the recipe, such as a substitute. It is added to the order marked added.`,
            `Return unused sends back material that is on the floor and not needed, at the cost it went out at.`,
          ] },
          { t: 'tip', text: `Return anything unused before the last receipt of finished goods, or it is counted as used and goes into the cost of the goods.` },
        ],
        remember: [`Materials issued to an order stay in your stock, in the work-in-progress warehouse.`, `Return unused material before the last receipt, or it counts as used.`],
      },
      {
        id: 'receive', title: `Receiving finished goods and what they cost`, minutes: 7,
        blocks: [
          { t: 'p', text: `Receive finished goods brings the made product into stock. The goods come in at what their materials really cost, plus any labour and overheads on the recipe. For an outside worker the button reads Receive work back.` },
          { t: 'path', text: `Manufacturing > Production Orders` },
          { t: 'ul', items: [
            `How many good ones were made is the quantity coming off the line now. It is filled in with what is left of the plan.`,
            `Batch number is the batch these goods go into stock under. Left empty, an item that tracks batches takes the order number.`,
            `Made on and Expires date the batch. The expiry cannot be before the made-on date.`,
            `A part receipt uses up the recipe's share of each material, and is refused if not enough has been issued for it.`,
            `This is the last of it: complete the order is ticked on the final receipt. It uses up everything still on the floor, so normal wastage goes into the cost of these goods, and the order is completed.`,
          ] },
          { t: 'p', text: `On the last receipt you can also bring scrap and by-products back into stock. Their value comes off the finished goods cost, and it cannot be more than the materials still on the floor. Labour and overheads are shown with each line's share for this receipt; change it when the real figure was different, for example more hours.` },
          { t: 'p', text: `The sum under the tables is the cost: materials, plus labour and overheads, less by-products, less wastage beyond the allowance sent to expense, equals the finished goods cost. The Cost sheet tab shows each figure per unit and every journal the order posted. If a journal did not post, a red box above the tabs gives the reason.` },
          { t: 'tip', text: `When the recipe says Check quality before stock, the goods wait in the quality hold warehouse until they are passed or rejected on Quality Check. Rejected goods are not material wastage and are not in the Wastage report.` },
        ],
        remember: [`Only the last receipt completes the order and uses up what is left on the floor.`, `Finished goods cost = materials + labour and overheads, less by-products, less wastage beyond the allowance.`],
      },
      {
        id: 'plan', title: `The production plan: what to make next`, minutes: 6,
        blocks: [
          { t: 'p', text: `The Production Plan suggests what to make. For every product with a bill of materials it sets what customers have ordered, demand you plan by week or month, and the stock you want to keep, against the stock you have and what is already being made. It adds up the materials needed and raises production orders and a purchase order for what you are short of.` },
          { t: 'path', text: `Manufacturing > Production Plan` },
          { t: 'ul', items: [
            `Ordered is what customers have ordered and not yet received: confirmed sales orders and accepted or approved quotations, less what has been sent.`,
            `Planned is demand you entered for sales nobody has ordered yet, such as a promotion or a launch, less what is already sold of the week or month under way.`,
            `Keep in stock is one of four ways: Minimum stock (the item's reorder point), Days of sales, Min and max, or Orders only.`,
            `In stock counts every warehouse except work in progress, outside workers and quality check. Being made is what open orders will still make, plus goods waiting for quality check.`,
          ] },
          { t: 'p', text: `Short is Ordered + Planned + For other products + Keep in stock − In stock − Being made, when that is above zero. Make is Short rounded up to whole batches of the recipe: a recipe for 100 packets suggests 800 when 730 are short. Change Make as you like, untick what you do not want, and press Raise production orders.` },
          { t: 'p', text: `For an in-between product, For other products adds what the ticked products that use it will need. 2,000 sticks at 0.025 kg of dough each is 50 kg of dough.` },
          { t: 'tip', text: `A new product with no sales yet can be planned on the sales of a similar product at a share, for example a new Rose 20s at 50% of Jasmine 20s. Days of sales uses the average sold a day over the last whole months, with a season change such as +30% before a festival.` },
        ],
        remember: [`Short = demand plus the stock you want to keep, less what you have and what is already being made.`, `Make rounds Short up to whole batches of the recipe.`],
      },
      {
        id: 'wastage', title: `Wastage: what was lost and why`, minutes: 5,
        blocks: [
          { t: 'p', text: `Wastage shows what finished production orders used against their recipes, what the recipes allow, and why more was lost. A line is written for each material when a production order is completed. The report only reads; it changes nothing.` },
          { t: 'path', text: `Manufacturing > Wastage` },
          { t: 'ul', items: [
            `Recipe needs is the quantity for what was made, without wastage. Allowed is the wastage the recipe allows on top, from the Wastage % on each material.`,
            `Used is what was issued to the order, less what was returned. Wasted is Used less Recipe needs; if less was used it shows in green as saved.`,
            `Over the allowance is Used less Recipe needs less Allowed, when that is more than nothing. This is the part that needs a reason.`,
            `Four views add the lines up: by material, by reason, by order, and every line.`,
          ] },
          { t: 'p', text: `An order that is still open is not in the report, because wastage is worked out when the order is completed with its last receipt.` },
          { t: 'tip', text: `The report posts nothing. Where a wastage account is set in Manufacturing Settings, the part beyond the allowance was taken out of the finished goods cost and charged to that account when the order was completed. Without one it stays in the cost of the goods.` },
        ],
        remember: [`Wastage is worked out when an order is completed, so open orders are not in the report.`, `A reason is only asked for where more was used than the recipe allows.`],
      },
      {
        id: 'settings', title: `Manufacturing settings: the setup production needs`, minutes: 5,
        blocks: [
          { t: 'p', text: `Manufacturing Settings holds the defaults for production: how orders are numbered, which three warehouses a new order uses, whether wastage beyond the recipe needs a reason, and which accounts production posts to. Each order can still choose its own warehouses.` },
          { t: 'path', text: `Administration (the gear at the top) > Manufacturing > Manufacturing Settings` },
          { t: 'ul', items: [
            `Numbering: the order prefix, such as MO for MO-2026-0001, and the stock request prefix, such as MR.`,
            `Warehouses: Materials come from, Work in progress (the factory floor, a warehouse of its own) and Finished goods go to. Pick the main store to put goods straight into saleable stock.`,
            `Wastage beyond the recipe: Ask for a reason makes the person finishing an order pick a reason for each material used beyond what its recipe allows.`,
            `Accounts: Work in progress, wastage beyond the allowance, and Labour and overheads added to goods. While any box is blank, Make them fills each with the usual account and never changes a box you have set.`,
          ] },
          { t: 'tip', text: `The Labour and overheads account is needed once any recipe has labour or overheads: without it, receiving those goods is refused. Leave the Work in progress account blank to keep the floor inside Inventory, so issuing and returning post nothing; set one to show the floor on its own line of the balance sheet.` },
          { t: 'p', text: `Two optional parts: Outside workers, the warehouse their materials are held in and the liability account for what they are owed, needed before you give work to people who make at home and are paid by the piece; and Quality check, for recipes marked Check quality before stock.` },
        ],
        remember: [`Production needs three separate warehouses; work in progress is the floor.`, `Set the labour and overheads account before receiving goods from a recipe that has labour or overheads.`],
      },
    ],
    quiz: [
      { id: 'm1', q: `What does saving a bill of materials do to stock and the books?`, options: [`It reserves the materials in stock`, `It posts the labour cost`, `Nothing: it moves no stock and posts nothing`, `It raises a production order`] },
      { id: 'm2', q: `You change a recipe. What happens to production orders already raised?`, options: [`They all change at once`, `They keep their own copy; only new orders and drafts changed afterwards use the change`, `They are cancelled`, `They are paused until approved again`] },
      { id: 'm3', q: `A material has Wastage % of 3. What does that mean?`, options: [`3% more is issued than the recipe uses`, `3% of the finished goods are rejected`, `The material costs 3% less`, `The order is 3% bigger`] },
      { id: 'm4', q: `Materials have been issued to a production order. Where are they?`, options: [`Out of stock and written off`, `In the work-in-progress warehouse, still counted as your stock`, `Back in the materials warehouse`, `In the finished goods warehouse`] },
      { id: 'm5', q: `Receiving goods from a recipe with labour is refused. What is the most likely missing setting?`, options: [`The order prefix`, `The quality hold warehouse`, `The wastage reasons`, `The Labour and overheads account in Manufacturing Settings`] },
      { id: 'm6', q: `Which receipt completes the order and uses up everything left on the floor?`, options: [`Any part receipt`, `The last receipt, with complete the order ticked`, `The first receipt`, `Return unused`] },
      { id: 'm7', q: `When should you return unused material to the store?`, options: [`Before the last receipt, or it counts as used`, `Only after the order is completed`, `Never: it is lost`, `Only when the due date has passed`] },
      { id: 'm8', q: `What does Short mean on the Production Plan?`, options: [`What customers have ordered`, `What is in the warehouse`, `Ordered, planned, other products and stock to keep, less stock and what is being made, when above zero`, `The materials missing for one order`] },
      { id: 'm9', q: `Why is an order you are still working on not in the Wastage report?`, options: [`It has no materials`, `Wastage is only for outside workers`, `Wastage is shown by hand`, `Wastage is worked out when the order is completed with its last receipt`] },
      { id: 'm10', q: `A recipe says Check quality before stock. Where do its finished goods go on receipt?`, options: [`Straight into saleable stock`, `To the quality hold warehouse, until passed or rejected on Quality Check`, `To the work-in-progress warehouse`, `To the outside workers warehouse`] },
    ],
  },
];
