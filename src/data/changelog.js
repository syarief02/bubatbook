// What's New: the changes admins see on /admin/whats-new, newest first.
//
// Add an entry with every update that admins or customers would notice: a new
// page or button, a changed rule, new prices or photos. Write it for the
// admins, not developers: what changed and where to find it. Keep a fleet's
// private details (income, expenses, credit) out: every fleet's admins see
// this page. `link` opens the page it is about.
//
// kind: 'new' (a new page or feature), 'improved', 'fixed', 'rule' (how
// something works now), 'data' (prices, fleets, cars, photos).
//
// A long entry can add `details: [{ heading, items: [text], numbered }]` (a
// text may hold line breaks), folded under `detailsLabel` until opened; its
// `link` then shows inside, labelled `linkLabel`.

export const CHANGELOG = [
  {
    date: '2027-01-02',
    items: [
      {
        kind: 'data',
        title: 'Daihatsu Gran Max VEY 3830: picked up for 2 – 3 Jan',
        text: 'The customer’s son took the Gran Max at 11:00pm on Sat 2 Jan, after paying the rent and the deposit and signing the agreement in person, so it is due back by 11:00pm on Sun 3 Jan 2027. The booking and the signed agreement show the actual pick-up and return times. Both payment slips, the owner’s screenshot of the money received, the handover photo and the 9 before-pick-up photos (with the dashboard mileage) are under Records. The customer and his son got the rent receipt and the paid invoice on WhatsApp; KkWana got the pick-up details and the paid invoice. The signed agreement goes out once it carries the son’s own IC number, which he has been asked for.',
        link: '/admin/bookings/36f28aa8-1d87-4659-aa27-c5dab135ae89',
      },
      {
        kind: 'new',
        title: 'A driver other than the renter, on the agreement',
        text: 'When the person who signs the agreement is not the one who drives (for example a son signs and his father drives), add the driver on the booking page: the new Driver card under the agreement takes the driver’s name, IC number and licence. The agreement then shows an Authorised Driver section under the renter, before and after signing; a driver added after signing shows as added later, with the date. Remove Driver goes back to the renter driving. See User Manual 7.3.',
        link: '/admin/manual#documents',
      },
      {
        kind: 'data',
        title: 'Daihatsu Gran Max VEY 3830: booked for tonight, 2 – 3 Jan',
        text: 'A new customer of the owner’s takes the Gran Max tonight for 1 day. His account was verified against his IC, licence and GDL. The booking is confirmed with the rent and deposit still to pay; the pick-up time goes on when the van goes out, and the return is due 24 hours after it. His son collects the van and signs the agreement in person at the handover, and the customer himself drives, so he is on the agreement as the authorised driver. The customer and his son got the booking details and the invoice on WhatsApp.',
        link: '/admin/bookings/36f28aa8-1d87-4659-aa27-c5dab135ae89',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: 31 Dec – 2 Jan rental returned',
        text: 'The customer brought the Veloz back to Villaria at 9:35pm on Sat 2 Jan, an hour before the 10:35pm return time, so there is no late charge. The booking is marked Returned with the deposit on hold until the owner has checked the car; after that it is refunded within 7 days, or any charges come off it. The owner’s five return photos are under Records, and the return mileage is in the booking notes.',
        link: '/admin/bookings/3fd1edf6-6ebf-49ec-bef7-a1486cf2b669',
      },
    ],
  },
  {
    date: '2027-01-01',
    items: [
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F: 31 Dec – 1 Jan rental returned',
        text: 'The customer brought the van back to Villaria at 12:10pm on Fri 1 Jan, before the 12:24pm return time, so there is no late charge. The owner refunded the deposit in full straight after, so the booking is marked Returned and the refund is recorded as paid out by bank transfer, with its refund receipt. The owner’s seven return photos and the refund slip are under Records, and the return mileage from the owner is in the booking notes.',
        link: '/admin/bookings/ea8539a7-7a84-40b2-baf4-dbcb9cad1d1c',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: picked up for 1 Jan – 3 Jan',
        text: 'The owner’s customer took the Alza at 6:30am on Fri 1 Jan, after paying the 2 days’ rent and signing the agreement in person, so it is due back by 6:30am on Sun 3 Jan 2027. The booking and the signed agreement now show the actual pick-up and return times. The payment and the handover photo are under Records; there was no dashboard photo this time. The customer got the rent receipt and the signed agreement on WhatsApp; KkWana got the paid invoice and the agreement.',
        link: '/admin/bookings/a0dd8bce-f3a3-40cb-ad86-cf9a557be902',
      },
    ],
  },
  {
    date: '2026-12-31',
    items: [
      {
        kind: 'new',
        title: 'Official receipts for every payment and refund',
        text: 'The invoice asks for payment; a receipt proves it was paid. Every payment a customer makes now has its own receipt (RCP-…): the deposit, the rent, an extension’s rent and charges after the rental. It shows the date paid, what it was for, the amount, bank transfer or cash, the invoice number and the balance left after that payment. Refunds you pay back get a refund record (RFD-…) too: record them on the booking page with Record Refund instead of Deduct Credit, with the transfer reference and slip. The booking page’s Invoice & Receipts card lists them all, and customers find them in My Bookings. The invoice now keeps the date the booking was made, so every copy of it shows the same date. What to send: the invoice before paying, the rent receipt with the signed agreement at pick-up (KkWana still gets the paid invoice), and a receipt for each payment of charges. Deposit receipts and refund records are there if a customer asks.',
        link: '/admin/manual#documents',
        linkLabel: 'Read: Agreements, receipts & invoices',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: picked up for 31 Dec – 2 Jan',
        text: 'The owner’s customer took the Veloz at about 10:35pm on Thu 31 Dec, after paying the 2 days’ rent and signing the agreement in person, so it is due back by 10:35pm on Sat 2 Jan 2027. The booking and the signed agreement now show the actual pick-up and return times. The payment, the dashboard photo before pick-up and the handover photo are under Records. He and KkWana got the paid invoice and the signed agreement on WhatsApp.',
        link: '/admin/bookings/3fd1edf6-6ebf-49ec-bef7-a1486cf2b669',
      },
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F: picked up for 31 Dec – 1 Jan',
        text: 'KkWana’s customer took the van at 12:24pm on Thu 31 Dec, so it is due back by 12:24pm on Fri 1 Jan 2027. The owner agreed the day rate with her at the handover; the booking, invoice and signed agreement now show that rate and the actual times. The rent and the rest of the deposit are paid, with the slip under Records. Her husband drives: his GDL is on her customer profile and in Records, and the owner is checking that it was renewed, because the card shows an earlier expiry. She and KkWana got the paid invoice and the signed agreement on WhatsApp.',
        link: '/admin/bookings/ea8539a7-7a84-40b2-baf4-dbcb9cad1d1c',
      },
    ],
  },
  {
    date: '2026-12-30',
    items: [
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: booked for 1 – 3 Jan',
        text: 'A customer who enquired on WhatsApp has the Alza from 6:00am on Fri 1 Jan to 6:00am on Sun 3 Jan 2027, so those dates are now blocked on the website. He was added as a customer from the IC and driving licence he sent, which are under Records. His deposit is paid and verified, with the slip attached; the 2 days’ rent is paid at or before pick-up. He got the confirmation, the agreement link and the invoice on WhatsApp, and KkWana was told the Alza is taken those days.',
        link: '/admin/bookings/a0dd8bce-f3a3-40cb-ad86-cf9a557be902',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: 27 – 30 Dec rental returned',
        text: 'The customer brought the Alza back to Villaria at about 7:00pm on Wed 30 Dec, an hour before the 8:00pm return time, so there is no late charge. The booking is marked Returned, and the owner’s six return photos, including the dashboard, are under Records. The car hasn’t been checked yet, so the deposit stays on hold: anything found goes under Return & Charges. The customer was told on WhatsApp that the deposit is refunded within 7 days after the check.',
        link: '/admin/bookings/972de8a0-9624-4534-8a48-1024b66558bc',
      },
    ],
  },
  {
    date: '2026-12-29',
    items: [
      {
        kind: 'improved',
        title: 'The return time follows the pick-up time automatically',
        text: 'A rental is due back 24 hours (times the number of days) after the car actually went out, not the booked time, and the site now keeps the return in step. Mark Picked Up asks the time the car went out (it suggests the time now on the pick-up day) and shows the new return before you save. Changing the pick-up time under Edit Times moves the return by the same amount too: booked 10:00am to 10:00am and picked up at 10:35am, it is due back at 10:35am. A part-day rental keeps its length. If the return is different, change it afterwards in the same form. Count any late return from the return time. See the User Manual, 7.5 and 7.9.',
        link: '/admin/manual',
      },
      {
        kind: 'data',
        title: 'Daihatsu Gran Max VEY 3830: 28 – 29 Dec late return settled',
        text: 'The Gran Max was picked up at 10:35am, so it was due back at 10:35am on Tue 29 Dec; the booking’s return time now says so. It came back about 4 hours late. The late-return charge agreed with the customer was taken from her deposit and shows on her invoice under Charges After the Rental, and she got the updated invoice on WhatsApp. The rest of the deposit is refunded after the owner checks the van.',
        link: '/admin/bookings/bf8b917e-3eea-4570-93cd-1c4169723e04',
      },
      {
        kind: 'data',
        title: 'Daihatsu Gran Max VEY 3830: 28 – 29 Dec rental returned',
        text: 'The customer brought the Gran Max back at about 2:43pm on Tue 29 Dec, later than the booked 10:00am, and put the key back in the owner’s post box. The booking is marked Returned, and her photos of the parked van and the key are under Records. The van hasn’t been checked yet, so the deposit stays on hold: anything found goes under Return & Charges. The late-return charge is still to be confirmed by the owner.',
        link: '/admin/bookings/bf8b917e-3eea-4570-93cd-1c4169723e04',
      },
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F: 31 Dec – 1 Jan customer’s phone added',
        text: 'KkWana sent the customer’s phone number, so it is now on the booking and the customer’s account, and the customer can sign the agreement online. KkWana also forwarded a deposit slip; it will be recorded once the owner confirms the money arrived. The rest is paid at pick-up.',
        link: '/admin/bookings/ea8539a7-7a84-40b2-baf4-dbcb9cad1d1c',
      },
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F: booked for 31 Dec – 1 Jan',
        text: 'A customer KkWana passed on has the NV200 from 12:00pm on Thu 31 Dec to 12:00pm on Fri 1 Jan, so those dates are now blocked on the website. The customer was added from the IC and driving licence KkWana sent, which are on the booking. The RM100 deposit and the RM200 rent aren’t paid yet. KkWana got the booking details, a message to forward to the customer with the agreement link, and the invoice, and was asked for her price, the deposit slip, the return time, the customer’s phone number and GDL.',
        link: '/admin/bookings/ea8539a7-7a84-40b2-baf4-dbcb9cad1d1c',
      },
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: 25 – 26 Dec rental details complete',
        text: 'KkWana confirmed there was no deposit for the 25 – 26 Dec Vellfire rental, and that the car came back on time at 8:00pm on Sat 26 Dec. The booking now shows no deposit to refund, and the customer’s phone number is on the booking and their account, so they can sign the agreement online. A photo of their IC is no longer available. The car is still with KkWana and hasn’t been checked yet: anything found goes under Return & Charges. Her messages are under Records.',
        link: '/admin/bookings/deae7559-c946-4586-8790-fae68b28d184',
      },
    ],
  },
  {
    date: '2026-12-28',
    items: [
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: 25 – 26 Dec rental paid',
        text: 'KkWana transferred the rent for the 25 – 26 Dec Vellfire rental on Mon 28 Dec, and the owner confirmed it reached the bank. The booking now shows the rent as paid in full, with the bank slip on the payment and the owner’s bank screenshot under Records. Still missing: whether the customer paid a deposit, their phone number and a photo of their IC. The car has not been checked yet, so the deposit stays on hold.',
        link: '/admin/bookings/deae7559-c946-4586-8790-fae68b28d184',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: booked for 31 Dec – 2 Jan',
        text: 'A new customer who signed up on the website today has the Veloz from 10:30pm on Thu 31 Dec to 10:30pm on Sat 2 Jan, for a trip to Kuantan, so those dates are now blocked. Their account was verified against their IC and driving licence. The RM120 deposit is paid and verified, with the bank slip on the booking, and the RM400 rent is due before pick-up. The customer got the booking details, the agreement link and the invoice on WhatsApp, and KkWana was told.',
        link: '/admin/bookings/3fd1edf6-6ebf-49ec-bef7-a1486cf2b669',
      },
      {
        kind: 'data',
        title: 'Daihatsu Gran Max VEY 3830: picked up for 28 – 29 Dec',
        text: 'The customer picked up the Gran Max at 10:35am on Mon 28 Dec, and the booking is marked Picked Up. The rental agreement was not signed at the handover, so the booking was marked picked up before signing. The customer got the agreement PDF with the steps to sign it online, and KkWana got the pick-up details with the invoice and agreement so the van is not double-booked. The Gran Max is due back at 10:00am on Tue 29 Dec.',
        link: '/admin/bookings/bf8b917e-3eea-4570-93cd-1c4169723e04',
      },
      {
        kind: 'data',
        title: 'Daihatsu Gran Max VEY 3830: booked for 28 – 29 Dec',
        text: 'A customer KkWana passed on has the Gran Max from 10:00am on Mon 28 Dec to 10:00am on Tue 29 Dec, so those dates are now blocked on the website. The rent and deposit are paid in full, with the payment slip on the booking. The customer got the booking details and the paid invoice on WhatsApp, and KkWana was told. The customer’s IC and driving licence are on the booking, and the rental agreement will be signed at pick-up.',
        link: '/admin/bookings/bf8b917e-3eea-4570-93cd-1c4169723e04',
      },
    ],
  },
  {
    date: '2026-12-27',
    items: [
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: picked up for 27 – 30 Dec',
        text: 'The next customer picked up the Alza at about 8:15pm on Sun 27 Dec, and the booking is marked Picked Up. The rent is paid in full, with the payment slip on the booking, and the handover photos are under Records. The customer got the return details, the paid invoice and the signed rental agreement on WhatsApp. The Alza is due back at 8:00pm on Wed 30 Dec.',
        link: '/admin/bookings/972de8a0-9624-4534-8a48-1024b66558bc',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: 22 – 27 Dec rental returned',
        text: 'The Alza came back at 2:00pm on Sun 27 Dec, an hour after the booked 1:00pm, and the booking is now marked Returned. No late charge has been added. The car has not been checked yet, so the deposit stays on hold: anything found at the check goes on the booking under Return & Charges. The next customer picks up this Alza at 8:00pm today.',
        link: '/admin/bookings/dd1e5def-6d73-4c2a-80a0-951b1bb9d986',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: owner’s 19 – 27 Dec use ended',
        text: 'The Veloz came back at 2:00pm on Sun 27 Dec. The owner’s booking that held these dates is now marked Returned, so the Veloz is free to book from Mon 28 Dec.',
        link: '/admin/bookings/921d6ebd-0afd-4fba-a415-e3391264935b',
      },
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: 25 – 26 Dec rental returned',
        text: 'KkWana says the Vellfire came back on the night of Sat 26 Dec, and the booking is now marked Returned. The car has not been checked yet, so any deposit stays on hold: anything found at the check goes on the booking under Return & Charges. The rent is still not marked as paid, because KkWana will transfer it later. Also still to come from KkWana: the deposit details, the customer’s phone number and IC.',
        link: '/admin/bookings/deae7559-c946-4586-8790-fae68b28d184',
      },
    ],
  },
  {
    date: '2026-12-26',
    items: [
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: 25 – 26 Dec rental added',
        text: 'KkWana’s customer has the Vellfire from 8:00am on Fri 25 Dec to 8:00pm on Sat 26 Dec. It was missing from the website, so those dates showed as free. It is now a booking marked Picked Up, with KkWana’s WhatsApp messages and the customer’s driving licence attached. Still to come from KkWana: the payment slip, the deposit, the customer’s phone number and IC. The rental agreement is not signed yet.',
        link: '/admin/bookings/deae7559-c946-4586-8790-fae68b28d184',
      },
    ],
  },
  {
    date: '2026-12-23',
    items: [
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: picked up for 22 – 27 Dec',
        text: 'KkWana’s customer picked up the Alza at 10:13pm on Tue 22 Dec. The rent is paid in full, with the payment slip on the booking, and the booking is marked Picked Up. The rental agreement is not signed yet, so the customer can sign it online. The customer got the booking details, the agreement and the invoice on WhatsApp, and KkWana got a copy. The Alza is due back by 1:00pm on Sun 27 Dec, before the next customer picks it up at 8:00pm the same day.',
        link: '/admin/bookings/dd1e5def-6d73-4c2a-80a0-951b1bb9d986',
      },
    ],
  },
  {
    date: '2026-12-22',
    items: [
      {
        kind: 'data',
        title: 'NV200 W 9490 C and WA 5202 F: road tax discs on the way by post',
        text: 'The runner posted the printed road tax discs of both vans on 22 Dec by Pos Laju, tracking number EHE323601797MY. Put each disc in its van when the parcel arrives. The postage is on each van’s history as an expense, with the postage label and the payment slip.',
        link: '/admin/car-documents',
      },
    ],
  },
  {
    date: '2026-12-21',
    items: [
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: one-month rental returned',
        text: 'The Vellfire’s one-month rental (21 Nov – 21 Dec) came back at 1:00pm on Mon 21 Dec, shortly after its 12:42pm return time. The booking is marked Returned with the rent paid in full. The car has not been checked yet: anything found at the check goes on the booking under Return & Charges. No deposit was taken on this rental.',
        link: '/admin/bookings/29cc0e1f-c231-4c80-947d-7056119630c4',
      },
      {
        kind: 'data',
        title: 'NV200 W 9490 C: Puspakom valid to 12 Apr 2027',
        text: 'The NV200 W 9490 C passed its Puspakom inspection at Bandar Tun Razak on 12 Oct 2026. The certificate is valid to 12 Apr 2027, when the next inspection is due. Car Documents now shows it with the certificate photo, so the van is no longer listed with expired Puspakom.',
        link: '/admin/car-documents',
      },
      {
        kind: 'data',
        title: 'NV200 W 9490 C: road tax renewed to 3 Mar 2027',
        text: 'The runner renewed the NV200 W 9490 C road tax at JPJ on 21 Dec, valid 21 Dec 2026 to 3 Mar 2027, the same day its insurance ends. Car Documents shows it with the road tax photo and the JPJ receipt, so the van is no longer listed with expired road tax. The expense, with the runner’s receipt and the payment slip, is on the car’s history. Next renewal is due with the insurance, before 3 Mar 2027.',
        link: '/admin/car-documents',
      },
    ],
  },
  {
    date: '2026-12-20',
    items: [
      {
        kind: 'data',
        title: 'Nissan NV200 VEY 3516: rent paid to 13 Jan 2027, 9 Oct – 13 Nov not settled',
        text: 'The monthly renter pays in advance, so the two December payments were each moved one month later. The 4 Dec payment now covers 13 Nov – 14 Dec, and the 13 Dec payment covers 14 Dec 2026 – 13 Jan 2027. The 9 Oct – 13 Nov booking is back to unpaid, like the three months before it (7 Jul – 9 Oct). The slips moved with the payments, and each booking has a screenshot of KkWana’s explanation in its Records. The two paid invoices went to KkWana on WhatsApp. The invoices of all six months since July say “Penyewa Bulanan VEY 3516” until the renter’s name is known.',
        link: '/admin/bookings/bc4cad0c-a983-4460-88d4-e98efa357796',
      },
    ],
  },
  {
    date: '2026-12-19',
    items: [
      {
        kind: 'data',
        title: 'Three deposits refunded: Veloz VQB 5567 (two rentals) and Alza PRE 4166',
        text: 'The deposits from the Veloz rentals of 9–11 Dec (RM100) and 11–14 Dec (RM100) and the Alza rental of 10–13 Dec (RM162) were paid back to the customers in full by transfer on 19 Dec. Each transfer slip is in its booking’s Records as a Deposit refund. The holds on the 11–14 Dec Veloz and the 10–13 Dec Alza deposits are settled with no charges, so both are off the On Hold list.',
        link: '/admin/bookings',
      },
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: deposit received for 8–15 Jan 2027',
        text: 'The customer paid the RM100 deposit on 19 Dec. It is verified on the booking with his bank receipt, and the invoice now shows it as paid, with the rent still to pay before pick-up. The updated invoice and a confirmation message for the customer went to KkWana on WhatsApp. Still to come: his pick-up and return times, and the signed agreement.',
        link: '/admin/bookings/6544f2bc-70f2-406c-9feb-5e4882dac615',
      },
      {
        kind: 'data',
        title: 'Nissan NV200 VEY 3516: monthly rental continues to 13 Jan 2027',
        text: 'The monthly renter keeps the van for another 30 days, 14 Dec 2026 to 13 Jan 2027. This is a new booking, not paid yet, and its invoice went to KkWana on WhatsApp. The 13 Nov – 14 Dec booking is now marked Returned. The renter’s name is not on record, so the invoice says “Penyewa Bulanan VEY 3516” until KkWana sends it.',
        link: '/admin/bookings/bc4cad0c-a983-4460-88d4-e98efa357796',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: 18–19 Dec rental returned with a dent',
        text: 'The car came back on 19 Dec, about 9:05am, with a dent and scratches on the rear left door. The damage charge is on the booking, less the deposit. The customer paid the balance the same morning; the payment and its slip are on the booking. The workshop’s bill then came in higher than the first charge, so the difference was added as a second charge: the customer paid that too the same afternoon. The booking now shows nothing owed, and its invoice says Paid in Full. The repair is on the Alza’s history as an expense with the workshop’s invoice. It was paid to the workshop the same evening, so it is now under Completed with the payment slip attached.',
        link: '/admin/bookings/507fadb9-cee4-48a1-a183-989b7d300e58',
      },
      {
        kind: 'fixed',
        title: 'Invoices with charges print on one page',
        text: 'An invoice with a charge after the rental ran onto a second page when printed or saved as PDF. The printed layout is now tighter, so a usual rental with one or two charges fits on one page.',
      },
      {
        kind: 'data',
        title: 'GPS expiry of the NV200 W 9490 C and Gran Max VEY 3830: 18 Dec 2027',
        text: 'Syafiq GPS Tracker sent the Tracksolid renewal notice for both vans: the service runs from 19 Dec 2026 to 18 Dec 2027, one day earlier than first recorded. Car Documents has the corrected date, the new SIM numbers and the notice. The NV200 VEY 3516 is still not renewed and its GPS expires on 19 Dec 2026.',
        link: '/admin/car-documents',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: 30,000 km service',
        text: 'The Veloz went in for its 30,000 km service at Toyota Laser Motor Services on 19 Dec, at 32,131 km, with an air-con service, cabin filter, alignment and balancing. Toyota’s final invoice arrived the same afternoon and shows it paid in full, so the expense is now under Completed with the invoice attached. Next service: 22 Mar 2027 or 40,000 km, whichever comes first.',
        link: '/admin/expenses',
      },
    ],
  },
  {
    date: '2026-12-18',
    items: [
      {
        kind: 'improved',
        title: 'Invoices show where to pay',
        text: 'Invoices for cars in a fleet with its own bank account on the site now end with Maklumat Bayaran / Payment Details: the account name, bank, account number, the booking code to use as the transfer reference, and the DuitNow QR. BuBat Resources’ invoices show its RHB account. Fleets without an account on the site print none, as before. Asked for by KkWana so customers can pay straight from the invoice.',
      },
      {
        kind: 'data',
        title: 'GPS renewed for the NV200 W 9490 C and Gran Max VEY 3830',
        text: 'Both trackers were renewed with Syafiq GPS Tracker on 18 Dec, with the new SIM card a renewal now needs. Each van has the expense with the payment slip on its history, and Car Documents shows the GPS valid to 19 Dec 2027. The GPS expiry of these two vans and the NV200 VEY 3516 was corrected from 10 Dec to 19 Dec 2026. VEY 3516 is not renewed yet.',
        link: '/admin/car-documents',
      },
      {
        kind: 'data',
        title: 'Records: November Android player instalment for the Alza PRE 4166',
        text: 'The 22 Nov Android player + camera instalment was in the van sewa workbook but not here. It is now on the Alza’s history, like the earlier months.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: 18–19 Dec rental fully paid and picked up',
        text: 'The rent and the rest of the deposit were paid at pick-up on 18 Dec and are on the booking with the payment slip, along with the mileage from the dashboard photo. The booking is marked Picked Up. The signed agreement and the paid invoice went to the customer and KkWana on WhatsApp. Return is Sat 19 Dec, 8:00am.',
        link: '/admin/bookings/507fadb9-cee4-48a1-a183-989b7d300e58',
      },
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: deposit for 8–15 Jan 2027 is RM100',
        text: 'The booking had the automatic 30% deposit. It now has the RM100 agreed with KkWana, and the invoice shows the same. The deposit is not paid yet. Record it on the booking when the slip comes in.',
        link: '/admin/bookings/6544f2bc-70f2-406c-9feb-5e4882dac615',
      },
    ],
  },
  {
    date: '2026-12-17',
    items: [
      {
        kind: 'data',
        title: 'Records: rear tyre replaced and front tyre plugged on the Alza PRE 4166',
        text: 'The Perodua Alza PRE 4166 had its rear left tyre replaced and its front left tyre plugged (cacing tampal) after a puncture on 17 Dec. The expense is on record with the payment slip and shows on the car’s history.',
        link: '/admin/expenses',
      },
    ],
  },
  {
    date: '2026-12-16',
    items: [
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: dent repair now taken from the deposit, RM150 left to pay',
        text: 'The 7 Dec renter’s RM100 deposit, which was on hold, now goes towards the RM250 dent repair, so RM150 is left to pay and no deposit comes back. On the booking the deposit is settled with the same Damage charge, now showing RM100 from the deposit. The updated invoice went to KkWana on WhatsApp for the customer. Record his RM150 payment on the booking when the slip comes in.',
        link: '/admin/bookings/341f851c-4edf-47b1-a33f-f476b3a3f083',
      },
      {
        kind: 'data',
        title: 'Toyota Vellfire VJC 5290: booked for 8–15 Jan 2027',
        text: "KkWana's customer has the Vellfire for 7 days, from Fri 8 Jan to Fri 15 Jan 2027, at KkWana's price of RM290 a day. The deposit and the pick-up and return times are still to come. He is added as a walk-in customer with his IC, licence and phone. He already signed up with Google, so the site will ask him for his IC once to link the two, then he can sign the agreement online.",
        link: '/admin/bookings/6544f2bc-70f2-406c-9feb-5e4882dac615',
      },
      {
        kind: 'data',
        title: 'Records: new air-con compressor for the NV200 W 9490 C',
        text: 'The NV200 W 9490 C had its air-con compressor and condenser replaced on 16 Dec at the same air-con shop that repaired it in November, with the whole system and its piping flushed. The expense is on record with the bill, the payment slip and the workshop’s photos, and shows on the car’s history.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: booked for 18–19 Dec',
        text: "KkWana's customer has the Alza for one day, from Fri 18 Dec, 8am, to Sat 19 Dec, 8am. The rent is RM200, KkWana's price. He has paid RM50 of the RM100 deposit by DuitNow QR on 16 Dec, with the slip on the booking; the other RM50 is collected at pick-up, so the booking shows RM50 deposit still to pay. He is added as a walk-in customer with his IC, licence and phone, so he can sign the agreement online.",
        link: '/admin/bookings/507fadb9-cee4-48a1-a183-989b7d300e58',
      },
      {
        kind: 'fixed',
        title: 'Perodua Alza PRE 4166: Sharulmiza’s booking moved to 22–27 Dec 2026',
        text: 'This booking was entered for 22–27 July 2027, but the customer meant December: he picks up on the night of Tue 22 Dec and returns by 1pm on Sun 27 Dec, before the next customer collects the Alza at 8pm. The booking also now shows his RM100 deposit, which KkWana holds from his Veloz rental in January, with that rental’s agreement attached as proof.',
        link: '/admin/bookings/dd1e5def-6d73-4c2a-80a0-951b1bb9d986',
      },
    ],
  },
  {
    date: '2026-12-15',
    items: [
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: booked for 22–27 Jul 2027',
        text: "KkWana's customer has the Alza from Thu 22 Jul, 1pm, to Tue 27 Jul 2027, 1pm. The rent is RM900, KkWana's price of RM180 a day for 5 days. He paid a deposit earlier, but the amount and where it is held are still being confirmed, so the booking shows no deposit for now. He is added as a walk-in customer with his IC and licence, so he can sign the agreement online.",
        link: '/admin/bookings/dd1e5def-6d73-4c2a-80a0-951b1bb9d986',
      },
    ],
  },
  {
    date: '2026-12-14',
    items: [
      {
        kind: 'data',
        title: 'NV200 WA 5202 F: service and oil seal recorded',
        text: 'The NV200 WA 5202 F’s service at its workshop is on its Expenses, with the invoice and payment slip: engine oil and oil filter, gear oil, and a new drive shaft oil seal for a leak. The engine oil sticker in the van shows the service at 173,751 km on 9 Dec, next change at 178,751 km.',
        link: '/admin/expenses',
      },
      {
        kind: 'fixed',
        title: 'Nissan NV200 VEY 3516: monthly payments matched to the right months',
        text: "The payment received on 4 Dec was for the 9 Oct – 13 Nov month, not 13 Nov – 14 Dec: it was posted under that month in the Van Sewa group. It has moved to the October booking with its slip and the owner's bank screenshot. The payment received on 13 Dec, posted under the 13 Nov – 14 Dec month, is now recorded on that booking with its own slip and screenshot. Both months now show as paid; July to September are still open.",
        link: '/admin/bookings/fe75ccc9-dc75-4db6-bf7a-aba34f3728b0',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: extension paid, returned, deposit on hold',
        text: "The customer paid the RM150 extension on Sun 13 Dec (the owner's bank screenshot is the receipt), so the RM550 rental is paid in full. He returned the Veloz at 1:50am on Mon 14 Dec after heavy rain and traffic from Johor Bahru; the owner did not charge for the late time. The booking is Returned with the RM100 deposit on hold until the owner has checked the car. The return dashboard (32,126 km, oil warning still on) is in Records.",
        link: '/admin/bookings/c3e8d7ce-ec88-458b-8ca9-555ba7a0e469',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: returned on time, deposit on hold',
        text: "The customer returned the Alza at Villaria at 10:00pm on Sun 13 Dec, on time, and left the key in the owner's postbox. The booking is Returned with the RM162 deposit on hold until the owner has checked the car. The return dashboard (94,882 km) is in Records.",
        link: '/admin/bookings/632704b1-a335-4170-9df1-46b75dc31ff1',
      },
    ],
  },
  {
    date: '2026-12-13',
    items: [
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F: returned, deposit on hold until the check',
        text: 'The customer returned the van at Villaria at 12:30am on Sun 13 Dec, 1.5 hours after the 11:00pm return time. The owner did not charge for the late time. The booking is now Returned with the RM100 deposit on hold until the owner has checked the van. The handback photo is in Records.',
        link: '/admin/bookings/91688510-f8b0-44ce-8429-fc46d245d790',
      },
    ],
  },
  {
    date: '2026-12-12',
    items: [
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: rental extended to 12am Monday',
        text: 'The customer on rent since Fri 11 Dec asked to keep the Veloz until late Sunday. The owner agreed RM150 for the extra time, so the return is now 12:00am on Mon 14 Dec instead of 7:30am Sun 13 Dec. The booking shows the extension: rent RM550, RM400 paid, RM150 to pay. The invoice and agreement list it under the changes, and the car stays blocked until the new return.',
        link: '/admin/bookings/c3e8d7ce-ec88-458b-8ca9-555ba7a0e469',
      },
      {
        kind: 'improved',
        title: 'Agreement: the new return shows its time after a change',
        text: 'When a rental is extended or ended early after the agreement is signed, the line under "Changes after signing" now gives the new return with its time, for example "Return now 14 Dec 2026, 12:00am", not only the date.',
      },
    ],
  },
  {
    date: '2026-12-11',
    items: [
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: new inside photos',
        text: "The Alza's page now has 10 photos. The four outside photos stay first. Five new ones from 10 Dec show the dashboard, the front passenger side, the second row, the third row and the boot with the third row folded. The old night photo of the boot was taken out.",
        link: '/cars/pre4166',
      },
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F: picked up tonight and paid in full',
        text: 'The customer took the van at Villaria at 10:40pm on Fri 11 Dec and paid the RM200 rent by DuitNow QR (the slip is attached as the receipt). He signed the agreement in person at 10:38pm. The booking is now On rent and fully paid, due back before 11:00pm on Sat 12 Dec, with the booking and agreement times set to match. The handover photo and the dashboard (173,757 km) are in Records. The paid invoice, the signed agreement and the return details went to him on WhatsApp.',
        link: '/admin/bookings/91688510-f8b0-44ce-8429-fc46d245d790',
      },
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: RM250 dent repair charged to the 7 Dec renter',
        text: 'The dent from the 7 to 8 Dec rental is on the booking as a Damage charge of RM250, to be paid by transfer. Nothing was taken from his RM100 deposit, which stays on hold. The invoice with the charge and the transfer details went to him on WhatsApp. Record his payment on the booking when the slip comes in.',
        link: '/admin/bookings/341f851c-4edf-47b1-a33f-f476b3a3f083',
      },
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F: rental moved to tonight, 10pm to 10pm',
        text: "At the customer's request, the 1-day rental now starts at 10:00pm on Fri 11 Dec and ends at 10:00pm on Sat 12 Dec (it was 8:00am Sat 12 Dec to 8:00am Sun 13 Dec). The rent stays RM200 and the RM100 deposit is already in. The booking, the agreement he will sign and the invoice show the new times, and the updated invoice went to him on WhatsApp.",
        link: '/admin/bookings/91688510-f8b0-44ce-8429-fc46d245d790',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: 11 Dec rental picked up and paid in full',
        text: 'The customer picked the car up at Villaria at 7:22am on Fri 11 Dec and paid the RM400 rent plus the RM50 deposit balance by DuitNow QR (the bank screenshot is attached as the receipt). The booking is now On rent and fully paid, and the return time moved to 7:30am on Sun 13 Dec. His phone number is on his record, the booking and the signed agreement. The paid invoice and the agreement went to him and to KkWana on WhatsApp.',
        link: '/admin/bookings/c3e8d7ce-ec88-458b-8ca9-555ba7a0e469',
      },
      {
        kind: 'new',
        title: 'Alternative number for a customer',
        text: 'A customer can now have a second WhatsApp on their record: another number, or a WhatsApp @username that hides their number. Add it in Customers with Edit Customer Details, and tick "Message them on the alternative number" when that is the chat to use (for example when their main number has disappearing messages on). It shows as Alt: next to their phone in Customers, on their bookings, in Counter and in Customer History, and the Customers search finds it. Only admins see it; agreements and invoices keep the main phone. See Customers in the User Manual.',
        link: '/admin/customers',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: 9 Dec rental returned',
        text: "The car came back at Villaria at 12:00am on Fri 11 Dec, an hour before its 1:00am return time, with no charges. The return dashboard photo (30,488 km, 769 km this rental) is in the booking's Records, and the customer got a return note on WhatsApp. The dashboard showed an oil maintenance warning, noted on the booking.",
        link: '/admin/bookings/622a91bb-5187-4317-b6d6-854366545e06',
      },
    ],
  },
  {
    date: '2026-12-10',
    items: [
      {
        kind: 'data',
        title: "Gran Max VEY 3830: 4 Dec renter's deposit refunded",
        text: "The RM50 deposit from the 4 to 5 Dec rental was paid back to the customer by transfer. The transfer slip is in the booking's Records as a Deposit refund, the amount was taken off his rent2go credit, and he got a note with the slip on WhatsApp.",
        link: '/admin/bookings/95a05d84-0f82-417b-83ef-f0c7268709a0',
      },
      {
        kind: 'data',
        title: 'Perodua Alza PRE 4166: 10 Dec rental picked up and paid in full',
        text: 'The customer paid the RM540 rent by DuitNow QR at the 10pm pick-up at Villaria (his slip is attached as the receipt), so the booking is now On rent and fully paid. The car is due back on Sun 13 Dec at 10pm. The updated invoice, marked Paid in Full, went to the customer on WhatsApp with the return details.',
        link: '/admin/bookings/632704b1-a335-4170-9df1-46b75dc31ff1',
      },
    ],
  },
  {
    date: '2026-12-09',
    items: [
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: 9 Dec rental picked up and paid in full',
        text: 'The customer signed the agreement at the counter and took the car at 1pm, paying the rent in cash (a photo of the cash is attached as the receipt). The car is now due back by 1am on 11 Dec, still a day and a half, so the 7am rental that morning is not affected. The updated invoice, marked Paid in Full, went to the customer on WhatsApp.',
        link: '/admin/bookings/622a91bb-5187-4317-b6d6-854366545e06',
      },
      {
        kind: 'rule',
        title: 'Customers see only the agreed rent, never the earlier price',
        text: 'A price changed with Change price (or an agreed price when booking for a customer) no longer shows the customer a "Rental change" line, the earlier price or the reason. The invoice’s rental line shows the agreed rent, and My Bookings and the agreement show only the rent as it stands. Extensions, early returns and replacement cars still show as before. The full history, with the earlier price and the reason, stays on the booking page for admins.',
        link: '/admin/manual#bookings',
      },
      {
        kind: 'fixed',
        title: 'Invoices show clearly when only the deposit is paid',
        text: 'An invoice used to say PAYMENT VERIFIED as soon as the deposit was checked, so it looked fully paid. Now it is marked Paid in Full (green) or Not Fully Paid (red) under the invoice number. While anything is owed, the totals end with a red Balance Due, split into rent and deposit (a part-paid deposit counts too). The box at the bottom says Payment Not Complete, with the balance and, before pick-up, that it is due before the car is collected. Paid in Full appears only once the rent and deposit are both paid and no charges are owed.',
        link: '/admin/manual#documents',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: both December bookings complete, with times',
        text: 'The 9 Dec rental now returns at 2am on 11 Dec, so its agreement and invoice show the agreed day and a half. The next rental, 11 Dec 7am to 13 Dec 7am, is confirmed for 2 days: the customer’s full name, IC and licence are on record and his agreement is ready to sign (his phone number is still to come). KkWana has the details to forward to him. The Alza booking on 27 Dec also has its 8pm pick-up and return times.',
        link: '/admin/bookings/c3e8d7ce-ec88-458b-8ca9-555ba7a0e469',
      },
      {
        kind: 'data',
        title: 'Records: MSR invoice for the NV200 W 9490 C endorsement',
        text: 'The runner’s invoice for the engine endorsement is now attached to the expense, next to the JPJ printout and the payment slip.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'Daihatsu Gran Max VEY 3830: 7 Dec rental returned',
        text: 'The van came back around midnight on the night of 7 Dec, ahead of its 1pm due time on 8 Dec, and is now marked Returned. The deposit is on hold while the repair cost for the damage reported during the rental is worked out; settle it on the booking once that is decided.',
        link: '/admin/bookings/341f851c-4edf-47b1-a33f-f476b3a3f083',
      },
    ],
  },
  {
    date: '2026-12-08',
    items: [
      {
        kind: 'new',
        title: 'Pick-up and return times on every booking',
        text: 'Customers now choose a pick-up time on the car page (every half hour, 7am to 11pm), and the car is due back at the same time on the return day. Admins set or change times with Edit Dates & Times on the booking (Edit Times once the car is out). With both times known, a car can come back and go out again on the same day, for example back at 2am and out at 10am. A rental with times counts in hours: 2pm to 2am the day after next shows as 1 hari 12 jam on the agreement and invoice, with the rent for that time instead of a price per day. Times also show at checkout, in My Bookings, Bookings, the booking history and the Counter. Bookings without times work as before, taking whole days.',
        link: '/admin/manual#bookings',
      },
      {
        kind: 'data',
        title: 'Records: engine endorsement for the NV200 W 9490 C',
        text: 'The NV200 W 9490 C had its engine endorsement done at Puspakom and JPJ on 8 Dec through the MSR runner. The expense is on record with the JPJ vehicle record printout and the payment slip on the car’s History. The runner’s receipt will be added when it comes.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: 9 Dec booking re-priced for a day and a half',
        text: 'KkWana sent the final deal for the Veloz customer picking up at 2pm on Wed 9 Dec: one day plus a half day. The booking’s rent now matches it, so the agreement (not signed yet) shows the new total, and the rent is paid at pick-up. KkWana has the update and the agreement link; the return time is still to come.',
        link: '/admin/bookings/622a91bb-5187-4317-b6d6-854366545e06',
      },
    ],
  },
  {
    date: '2026-12-07',
    items: [
      {
        kind: 'improved',
        title: 'Mark Picked Up when the car went out before the agreement was signed',
        text: 'When a customer drives off before signing the rental agreement, an admin can now still mark the booking Picked Up. Mark Picked Up asks why the car went out unsigned, and the reason shows in the booking history. The customer can still sign afterwards, online or at the counter. The full rental payment must still be verified first.',
        link: '/admin/manual#bookings',
      },
      {
        kind: 'data',
        title: 'Nissan NV200 WA 5202 F booked for 12 to 13 Dec',
        text: 'A WhatsApp customer booked the NV200 WA 5202 F from 8am Sat 12 Dec to 8am Sun 13 Dec, picking up at Villaria. His deposit slip is on the booking and the deposit is verified, so the booking is Confirmed. He was added as a walk-in customer from his IC, licence and GDL. On WhatsApp he has the booking details, the steps and link to sign the agreement online (or he signs at pick-up), the terms link and the invoice as a PDF. The rent is paid at pick-up.',
        link: '/admin/bookings/91688510-f8b0-44ce-8429-fc46d245d790',
      },
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: out with the customer until 8 Dec',
        text: 'The customer who asked on WhatsApp on Monday morning collected the Gran Max VEY 3830 at 1pm on 7 Dec. It is due back by 1pm on Tue 8 Dec. The rent and deposit are paid, and the month’s sheet has the rent. The booking is now marked Picked Up with the new before-signing reason, and he can still sign the rental agreement online or at the return.',
        link: '/admin/bookings/341f851c-4edf-47b1-a33f-f476b3a3f083',
      },
    ],
  },
  {
    date: '2026-12-06',
    items: [
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: rates confirmed for the 9 Dec and 11 Dec bookings',
        text: 'KkWana confirmed the daily rate for both Veloz customers. The 9 to 10 Dec customer has paid her deposit, pays the rent at pick-up and can sign the agreement online now. The 11 Dec customer has paid part of his deposit and pays the rest with the rent at pick-up. His number of days, times, name, IC and licence are still to come from KkWana.',
        link: '/admin/bookings/c3e8d7ce-ec88-458b-8ca9-555ba7a0e469',
      },
      {
        kind: 'improved',
        title: 'Shorter admin menu on phones',
        text: 'On a phone, the admin menu no longer fills the screen above every page. It is now one bar at the top with the fleet and the page you are on. Tap the page name to see every page in a grid, and tap one to go there. On a computer the menu stays down the left side, and on a booking’s page Bookings is now highlighted.',
        link: '/admin/manual#start',
      },
      {
        kind: 'improved',
        title: 'Bookings: In progress and Completed',
        text: 'Bookings now has two sections, each with a count. In progress shows bookings on hold, waiting for or with a deposit, confirmed and picked up: cars out now first, due back soonest at the top, then the coming pick-ups in date order. Completed shows returned, cancelled and expired bookings, newest first and grouped by month, 50 at a time. A booking moves to Completed by itself as soon as it is marked Returned. Search looks through both sections, and going back from a booking returns to the same section.',
        link: '/admin/bookings',
      },
      {
        kind: 'fixed',
        title: 'Returned bookings no longer ask for a signature',
        text: 'A returned booking that was never signed online, such as a past rental entered from the records, used to show the amber Rental Agreement Not Signed card, as if the customer still had to sign before pick-up. It now shows a grey No Signed Agreement on File card with the return date and no links to send. A booking with no deposit now says so, instead of saying the deposit was refunded and to refund by hand.',
        link: '/admin/manual#bookings',
      },
      {
        kind: 'data',
        title: 'Toyota Veloz VQB 5567: booked 11 to 12 Dec',
        text: 'The Veloz is booked from Fri 11 Dec to Sat 12 Dec for a customer KkWana found, so those dates are no longer open on rent2go.my. The deposit slip is on the booking. The price, pick-up and return times and the customer’s details are still to come from KkWana; the booking will be updated when they arrive.',
        link: '/admin/bookings/c3e8d7ce-ec88-458b-8ca9-555ba7a0e469',
      },
    ],
  },
  {
    date: '2026-12-05',
    items: [
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: returned',
        text: 'The customer brought the Gran Max VEY 3830 back at 6:28pm on Sat 5 Dec and left the key on the dashboard, so the booking is now Returned, with no extra charges. The notes have the odometer and fuel at return, and the booking’s Records have a screenshot of his return messages and photos. His deposit is in his rent2go credit until it is refunded.',
        link: '/admin/bookings/95a05d84-0f82-417b-83ef-f0c7268709a0',
      },
      {
        kind: 'improved',
        title: 'Counter customers who signed in first are asked for their IC later',
        text: 'A customer can sign in on rent2go.my before you add their mobile number to the record you made for them at the counter. The site now notices once the number is on that record and asks them for their IC the next time they visit (at most once a day; they can skip it). When the IC matches, their bookings, credit and verified status move into their own account. Before, the two accounts stayed apart until an admin joined them.',
        link: '/admin/manual#walk-in',
      },
      {
        kind: 'data',
        title: 'Alza PRE 4166 customer: accounts joined',
        text: 'The customer booked on the Alza PRE 4166 for 10 to 13 Dec signed in with Google before his mobile number was on his counter record, so he showed twice in Customers. His counter record is now joined to his Google account: one customer, with the booking, deposit, documents and full name from his IC.',
        link: '/admin/bookings/632704b1-a335-4170-9df1-46b75dc31ff1',
      },
    ],
  },
  {
    date: '2026-12-04',
    items: [
      {
        kind: 'data',
        title: 'Booking: Alza PRE 4166, 10 to 13 Dec',
        text: 'The Perodua Alza PRE 4166 is booked from Thu 10 Dec to Sun 13 Dec 2026 for a customer who booked on WhatsApp, with the deposit slip attached. The customer is added from their IC and licence, so the agreement shows their name. They have the booking details, the agreement link and the invoice on WhatsApp; pick-up and return times follow.',
        link: '/admin/bookings/632704b1-a335-4170-9df1-46b75dc31ff1',
      },
      {
        kind: 'data',
        title: 'Booking: Gran Max VEY 3830 pick-up moved to 11am',
        text: 'The partner’s customer now collects the Gran Max VEY 3830 at 11am on Fri 4 Dec and returns it on Sat 5 Dec 2026 at 6pm. The rent is now the price the partner agreed, and her chat with the customer is in the booking’s Records. The customer has the booking details, the agreement link and the terms on WhatsApp.',
        link: '/admin/bookings/95a05d84-0f82-417b-83ef-f0c7268709a0',
      },
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: picked up, rent paid, invoice sent',
        text: 'The customer renting the Gran Max VEY 3830 from 4 to 5 Dec collected it at 11:30am on 4 Dec, so the booking is now Picked up. He has paid the rent, which includes extra hours for a late return. The deposit paid when booking comes back after the van is returned. The booking’s invoice shows the rent and deposit as paid, and the customer has it on WhatsApp.',
        link: '/admin/bookings/95a05d84-0f82-417b-83ef-f0c7268709a0',
      },
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: payment slip and mileage before pick-up',
        text: 'The 4 to 5 Dec booking’s payment now has its slip, and its notes show the odometer reading and fuel level from the van’s photos taken before pick-up.',
        link: '/admin/bookings/95a05d84-0f82-417b-83ef-f0c7268709a0',
      },
      {
        kind: 'data',
        title: 'NV200 VEY 3516: monthly rent paid for 13 Nov to 14 Dec',
        text: 'The monthly renter’s rent for 13 Nov to 14 Dec 2026 on the NV200 VEY 3516 is paid. The payment slip and the bank confirmation are in the booking’s Records.',
        link: '/admin/bookings/9a49889f-4840-4b2a-a329-25cf41511bf8',
      },
    ],
  },
  {
    date: '2026-12-03',
    items: [
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: workshop repair recorded',
        text: 'The Gran Max VEY 3830’s repair at its workshop is on its Expenses, with the invoice and payment slip: a new valve cover gasket, front and rear absorbers, front brake discs and pads, and wheel bearings.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'Booking: Gran Max VEY 3830, 4 to 5 Dec',
        text: 'The Gran Max VEY 3830 is booked from Fri 4 Dec to Sat 5 Dec 2026 for a customer the partner brought in, with the deposit receipt attached. The customer is added from their IC, so the agreement shows their name. The agreed price and their current licence follow once the partner sends them.',
        link: '/admin/bookings/95a05d84-0f82-417b-83ef-f0c7268709a0',
      },
      {
        kind: 'data',
        title: 'Gran Max VEY 3830: renter’s deposit refunded',
        text: 'The deposit from the Gran Max VEY 3830’s 23 to 26 Nov rental has been paid back to the renter by bank transfer. The slip is in the booking’s Records, and the renter’s credit is cleared.',
        link: '/admin/bookings/9cfedf69-9835-4573-a0b2-4d80d82033ac',
      },
    ],
  },
  {
    date: '2026-12-02',
    items: [
      {
        kind: 'fixed',
        title: 'Car links show the car again on WhatsApp and Facebook',
        text: 'A car link with the plate (e.g. rent2go.my/cars/vey3830), the kind every ad and reply uses, showed only "Car for rent · Rent2Go" when sent on WhatsApp, Facebook or Telegram. It now shows the car’s name, photo, plate and price a day, like the older id links did. WhatsApp keeps the preview of a link it has seen before, so a link sent earlier may still show the old one for a while.',
        link: '/cars/vey3830',
      },
    ],
  },
  {
    date: '2026-12-01',
    items: [
      {
        kind: 'data',
        title: 'NV200 WA 5202 F is back for rent',
        text: 'The NV200 WA 5202 F can be booked online again, at the usual panel van rates (GDL needed). Its aircond was repaired today with a new compressor; the bill and payment slip are on its Expenses. Its road tax, insurance, Puspakom and GPS are all valid.',
        link: '/cars/wa5202f',
      },
      {
        kind: 'data',
        title: 'Booking: Veloz VQB 5567, 9 to 10 Dec',
        text: 'The Veloz is booked from Wed 9 Dec to Thu 10 Dec 2026 for a customer the partner brought in, with the deposit slip attached. The customer is added from their IC, so the agreement shows their name. Times and the agreed price follow once the partner sends them.',
        link: '/admin/bookings/622a91bb-5187-4317-b6d6-854366545e06',
      },
    ],
  },
  {
    date: '2026-11-30',
    items: [
      {
        kind: 'data',
        title: 'Gran Max VEY 3830 is back in BuBat Resources',
        text: 'The Gran Max VEY 3830 has moved from Bocah Trading back to BuBat Resources, with all of its records from October and November: its latest booking with the payments, and its expenses. Its prices stay the same, and checkout now shows BuBat Resources’ bank account for it.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Booking: Vellfire VJC 5290 for Hari Raya 2027',
        text: 'The Vellfire is booked from Tue 9 Mar to Sun 14 Mar 2027 for a customer the partner brought in, with the deposit slip attached. Those dates are no longer open online. The customer’s details and the agreement follow once the partner sends them.',
        link: '/admin/bookings/144a8975-63b7-46b9-8c88-97a4a97ed5a9',
      },
    ],
  },
  {
    date: '2026-11-29',
    items: [
      {
        kind: 'data',
        title: 'Records: NV200 VEY 3516 monthly rentals, July to December',
        text: 'The NV200 VEY 3516’s five monthly renewals, from 7 Jul to 14 Dec 2026, are now on record, each with the partner’s Telegram post attached on the car’s History. The current month runs to 14 Dec. Bookings also get an Odometer section when the handover photos show the reading.',
        link: '/admin/bookings',
      },
      {
        kind: 'data',
        title: 'Records: workshop bills for the Vellfire, NV200 WA 5202 F and Gran Max VEY 3830',
        text: 'Three expenses paid on WhatsApp are now on record, each with its invoice or receipt and the payment slip on the car’s History. The Vellfire VJC 5290 had an engine and CVT oil service on 23 Nov. The NV200 WA 5202 F had its ABS, gear cable and rear wheel bearing repaired on 27 Nov. For the Gran Max VEY 3830, a renter topped up the engine oil during his rental on 24 Nov and was refunded. The Vellfire’s last service date is updated on the maintenance list.',
        link: '/admin/expenses',
      },
    ],
  },
  {
    date: '2026-11-27',
    items: [
      {
        kind: 'fixed',
        title: 'Terms: “Dasar Privasi” is now a link',
        text: 'The terms say “lihat Dasar Privasi” / “see the Privacy Policy” in two clauses: the renter’s documents and GPS. Those words were plain text; they now open the Privacy Policy (rent2go.my/privacy) in a new tab, so a customer signing the agreement doesn’t lose their place. This works on rent2go.my/terms, on the agreement to sign and on signed agreements, including ones signed on 16 Nov 2026 (version 2). The link at the bottom of rent2go.my/terms now reads “Dasar Privasi / Privacy Policy”. The wording of the terms is unchanged.',
        link: '/terms',
      },
    ],
  },
  {
    date: '2026-11-25',
    items: [
      {
        kind: 'data',
        title: 'Records: Veloz one-day rental on 22 Nov',
        text: 'The Toyota Veloz VQB 5567 rental of 22 Nov 2026 (one day, posted in the RENTAL Telegram group) is now on record as returned and paid, with the transfer slip on the booking and on the car’s History. The renter’s name was not given, so the booking shows the car and date instead.',
        link: '/admin/bookings',
      },
    ],
  },
  {
    date: '2026-11-23',
    items: [
      {
        kind: 'fixed',
        title: 'Invoice: no placeholder email under Bill To',
        text: 'Customers added at the counter get a placeholder login email ending in @bubatrent.local. The invoice printed it under Bill To; it now shows only a real email, with the name and phone as before. The rental agreement already left it out.',
        link: '/admin/manual#documents',
      },
      {
        kind: 'improved',
        title: 'Copy Agreement + Terms Links: one message with both links',
        text: 'On a booking whose agreement is not signed yet, the button is now called Copy Agreement + Terms Links. It copies a short message in Malay and English, ready to paste into WhatsApp: the agreement to sign, then rent2go.my/terms, which opens without signing in so the customer can read the terms first. You no longer need to add the terms link yourself. Sign at Counter is unchanged.',
        link: '/admin/manual#customer-view',
      },
      {
        kind: 'data',
        title: 'Vans: cargo size on every car page',
        text: 'Every NV200 and Gran Max now lists its cargo size under Features, right after “7ft panel van”, so customers can check whether their things fit before they ask. NV200: 204 × 150 × 136 cm (length × width × height), from Nissan Malaysia’s NV200 brochure; a little narrower between the rear wheel arches. Gran Max: about 204 × 158 × 118 cm, from published Gran Max blind van figures. The home page card still shows only “7ft panel van”.',
        link: '/cars/vey3830',
      },
    ],
  },
  {
    date: '2026-11-22',
    items: [
      {
        kind: 'improved',
        title: 'User Manual: replying to enquiries, and the terms link with every agreement',
        text: 'Section 16, What customers see, now ends with “Replying to enquiries”: what a first reply on WhatsApp or Facebook should have (the car page prices and deposit, pick-up place, licence and GDL, dates only after checking the calendar, the car link and rent2go.my/terms) and how to book for a customer once they decide. When you send an agreement link to sign (7.3), always put rent2go.my/terms in the same message: the agreement needs a sign-in, the terms page doesn’t, so customers can read the terms first.',
        link: '/admin/manual#customer-view',
      },
      {
        kind: 'data',
        title: 'Records: Vellfire’s cancelled December booking, Gran Max pick-up time',
        text: 'The Vellfire VJC 5290 booking for 10 – 19 Dec 2026 (a referral customer) is on record as cancelled: those dates now belong to the monthly rental that started on 21 Nov, and the customer’s deposit was passed on to the company that rents them another Vellfire. Both transfer slips are on the booking and the car’s History. The Gran Max VEY 3830 booking for 23 – 26 Nov now shows pick-up and return at 8pm, as agreed with the customer.',
        link: '/admin/bookings',
      },
      {
        kind: 'fixed',
        title: 'Create Customer: licence types named correctly',
        text: 'The licence type on Create Customer called GDL a “Graduated Driver License”. In Malaysia GDL is the Goods Driving Licence that panel vans need. The choices are now Not noted, CDL (Competent Driving Licence) and GDL (Goods Driving Licence), with a reminder that this is only a note: for a van, add the customer’s GDL expiry and photo with Edit Customer Details, because that is what bookings check. A customer’s page shows the type on its own line, “Licence type noted”, instead of after their GDL.',
        link: '/admin/customers/create',
      },
    ],
  },
  {
    date: '2026-11-21',
    items: [
      {
        kind: 'improved',
        title: 'User Manual reviewed from start to finish',
        text: 'The whole User Manual was checked against the admin pages. New: section 16, What customers see (the car page, checkout, My Bookings and My Profile, step by step, to guide customers on WhatsApp), and “Keeping a car for yourself” under the Counter (a RM0 booking on your own account locks the dates). Updated: each vehicle’s long-rental discounts and which cars use packages, how a car moves to another fleet, how gallery photos are added, Bookings search by phone number, the year picker on a car’s History, and the credit rule on cancelling. Troubleshooting adds a car booked on days nobody rented it, “This car is marked unavailable” on the Counter, and a booking that gave no credit back.',
        link: '/admin/manual',
      },
      {
        kind: 'data',
        title: 'Veloz VQB 5567: kept for the owner on two dates',
        text: 'The Veloz is booked for the owner’s own use on Mon 23 – Sat 28 Nov and Sat 19 – Sun 27 Dec 2026 (RM0, arranged with KkWana), so customers can’t book those days online. Other dates are open as usual.',
        link: '/admin/bookings',
      },
      {
        kind: 'fixed',
        title: 'No credit for a deposit that was never paid',
        text: 'Deleting, cancelling or returning a booking gave the deposit back to the customer’s credit whenever the deposit was marked verified, even if no money had come in. Counter bookings recorded before 10 Nov were marked verified while the deposit was still to be paid at pick-up, so deleting one could credit money the customer never paid. Now only deposit money recorded as received (the booking’s deposit payment) comes back as credit; a deposit that was never paid gives back nothing. Deleting a booking still removes its payments, now together with the booking.',
        link: '/admin/manual',
      },
      {
        kind: 'improved',
        title: 'Saved PDFs are named after the booking',
        text: 'Print / Save PDF used to save every agreement and invoice as “Rent2Go — Premium Car Rental Malaysia.pdf”, so they were hard to tell apart in Downloads. Each one now gets its own name: the agreement as “Rent2Go Agreement <plate> <booking no.> <customer>.pdf” (e.g. Rent2Go Agreement VJC5290 29CC0E1F Muhammad Ikram bin Roslan.pdf), the invoice as “Rent2Go Invoice INV-<booking no.> <plate> <customer>.pdf”, and the Terms page as “Rent2Go Terms and Conditions.pdf”. The browser tab shows the same name while the page is open. The booking receipt already had its own name.',
        link: '/admin/manual',
      },
      {
        kind: 'improved',
        title: 'Tap a customer’s phone number to WhatsApp them',
        text: 'A customer’s phone number now opens a WhatsApp chat with them: on a booking (Customer box), in Customers (the list and their details), in Customer History (open a customer), under each rental in a car’s History, and on the Counter. The number shows in green with a chat icon. On a phone it opens the WhatsApp app; on a computer, WhatsApp Web. On the Counter the phone icon next to the number still calls them.',
        link: '/admin/customers',
      },
      {
        kind: 'fixed',
        title: 'Printed agreement: no more Rent2Go bar over the text',
        text: 'Print / Save PDF of a signed agreement (and the Terms, invoices and other pages) repeated the website’s top bar (Rent2Go logo, EN/BM, menu) on every page, over the text on page 2 onwards. The printout now leaves out the top bar, the footer and the view-as banner, starts at the top of the page, and keeps each clause of the terms together with its heading instead of splitting it across two pages.',
        link: '/terms',
      },
      {
        kind: 'improved',
        title: 'Booking notes keep their line breaks',
        text: 'Notes on a booking now show exactly as typed, with their new lines and spacing, instead of running together as one block. Press Enter in the Notes box (Counter, Book for Customer or checkout) to start a new line. The same applies to the notes under a booking’s receipts and proof. The Vellfire VJC 5290 booking’s notes are now laid out line by line (pick-up, referral, price, payment, handover).',
        link: '/admin/bookings/29cc0e1f-c231-4c80-947d-7056119630c4',
      },
      {
        kind: 'data',
        title: 'Vellfire VJC 5290: out on a one-month rental',
        text: 'The Vellfire VJC 5290 is rented for a month, picked up on 21 Nov at 12:42 and due back on 21 Dec 2026 (booking 29CC0E1F, a customer KkWana referred). The booking has the agreement signed at the counter, the customer’s IC and licence, the bank confirmation of the rent and 10 handover photos, including the odometer at 240,104 km. The rent is also in the van sewa workbook (Nov26, and the new Dis26 tab for December) and posted in the Telegram RENTAL group.',
        link: '/admin/bookings/29cc0e1f-c231-4c80-947d-7056119630c4',
      },
      {
        kind: 'fixed',
        title: 'Rental agreement shows the rate the customer pays',
        text: 'The agreement’s Kadar Sewa / Daily Rate showed the car’s listed daily price even when the customer pays less, e.g. RM450/hari on a month agreed at RM4,000. It now shows the booking’s rent divided by its days, with the number of days: RM133.33/hari × 30 hari. A price changed with Change price, a package or a long-rental discount now shows as charged. The total and deposit were already right. The signed copy now saves the same rate too (agreements signed before this keep the listed daily price they saved).',
        link: '/admin/manual',
      },
    ],
  },
  {
    date: '2026-11-20',
    items: [
      {
        kind: 'data',
        title: 'Veloz VQB 5567: road tax renewed at JPJ',
        text: 'The Veloz VQB 5567 road tax was renewed in MyJPJ on 20 Nov: valid 27 Nov 2026 to 28 Aug 2027. Car Documents now shows it (no longer missing), with the MyJPJ receipt, and the payment is on the Veloz’s Car History. Next renewal is due before 28 Aug 2027.',
        link: '/admin/car-documents',
      },
      {
        kind: 'data',
        title: 'Alza PRE 4166: new front brake pads',
        text: 'From the Telegram RENTAL group: the Alza PRE 4166 got new front brake pads on 20 Nov (parts from Alat-Alat Ganti Indah and fitting at Yakin Auto Service, Ampang). Both are on the Alza’s Car History with the invoice, KkWana’s payment slip and the reimbursement slip.',
        link: '/admin/expenses',
      },
      {
        kind: 'new',
        title: 'Visitor statistics (Vercel Web Analytics)',
        text: 'rent2go.my now counts its visitors: how many people visit, which pages and cars they open, where they came from (Facebook, WhatsApp, Google…) and their country and device. The figures are in the Vercel dashboard (project bubatbook → Analytics). No cookies and no personal data: admin pages are not counted and only the page address is kept. Handy for checking whether the Facebook ads and the new video bring people to the site: share links with a campaign tag, e.g. rent2go.my/?utm_source=facebook&utm_campaign=video, and they show under UTM Parameters. The Privacy Policy says so too.',
        link: '/privacy',
      },
      {
        kind: 'data',
        title: 'Veloz VQB 5567: insurance renewed, summons paid, records from the RENTAL group',
        text: 'From the Telegram RENTAL group:\n• Veloz VQB 5567: the Allianz insurance renewal through PolicyStreet is on its Car History as an expense, with the receipt and the certificate. Its road tax was NOT renewed: PolicyStreet could not do it because the Veloz is registered for e-hailing, so it must be renewed at JPJ (PolicyStreet refunds the road tax part). Car Documents shows the Veloz road tax as missing until it is renewed.\n• The Veloz’s JPJ speed-camera summons of 4 Jan 2026 (Gua Musang) was paid on 20 Nov; it is on Car History with the summons and the FPX receipt.\n• The Vellfire (9–13 Nov) and Veloz (7–8 Nov) rentals now also show the bank screenshot confirming the money arrived.',
        link: '/admin/car-documents',
      },
      {
        kind: 'improved',
        title: 'Home page: cars with the best photos come first',
        text: 'The car list on rent2go.my used to show the newest cars first, so it opened with the vans added on 19 Nov. It now starts with the best photos: Vellfire VJC 5290, Veloz VQB 5567, Alza PRE 4166, Ranger VDM 6927, Bezza RBC 9682, Gran Max VEY 3830 and WXM 2302, then the NV200s WXN 5736, WYX 6643 and WA 3301 U. A newly added car goes after these. Search still works the same.',
        link: '/',
      },
      {
        kind: 'data',
        title: 'Car photos sorted: best picture first',
        text: 'Every car’s photos now open with its best outside shot, then the other outside views, the cab and the cargo area or seats. New main pictures (also on the fleet cards): NV200 VEY 3516 (front), NV200 BPA 3919 (front three-quarter) and Gran Max WB 4690 R (side); all three are hidden from customers for now. Re-ordered: the Vellfire VJC 5290 (all outside shots, day then night, before the inside ones), Gran Max VEY 3830, Bezza RBC 9682, NV200 WXN 5736 and WYX 6643. The other cars already started with their best photo.',
        link: '/',
      },
    ],
  },
  {
    date: '2026-11-19',
    items: [
      {
        kind: 'new',
        title: 'Customers can switch the site to Bahasa Melayu',
        text: 'As Zariq asked, rent2go.my now has an EN | BM switch at the top of every page (next to the menu on phones). In BM the home page, car pages, prices and packages, sign-in, booking, checkout, payment details, My Bookings, Profile and Verify Account are in Malay, with Malay month names in dates, and the WhatsApp button writes “saya ingin bertanya tentang…” with the car’s name, plate and link. The choice is remembered on the customer’s device; a first visit follows the phone’s language. The terms and rental agreement were already in both languages. Admin pages and the printable receipt and invoice stay in English. Spot an awkward Malay word? Send the better wording on WhatsApp: all the Malay text is in one list, so it is a quick fix.',
        link: '/',
      },
      {
        kind: 'data',
        title: 'Car documents from Drive: three Bocah vans open, Veloz insurance renewed',
        text: 'New renewals from the Drive are in Car Documents with their photos:\n• NV200 WXN 5736: road tax and Puspakom to 23 Apr 2027 (insurance to 26 Oct 2027).\n• NV200 WYX 6643: road tax to 1 Feb 2027, Puspakom to 12 Mar 2027 (insurance to 1 Feb 2027).\nBoth vans now have every document valid, so they are open for booking at Bocah Trading’s package prices.\n• Veloz VQB 5567: insurance renewed with Allianz, 27 Nov 2026 to 26 Nov 2027.\n• Gran Max WXM 2302: road tax and Puspakom to 15 Feb 2027, insurance to 14 Aug 2027. Every document is valid, so it is open for booking too.',
        link: '/admin/car-documents',
      },
      {
        kind: 'new',
        title: 'Edit a car’s package prices in Cars',
        text: 'Open a car in Cars → Long rentals and choose Discounts or Packages. With Packages, add each length and its price (e.g. 3 days RM500, 7 days RM1,000, 30 days RM2,700); the 1-day price is Price/Day. You can also set the longest rental (e.g. 14 days) and a fixed deposit instead of 30%. The form shows what customers pay for 1 day to 1 month. Bookings already made keep their price.',
        link: '/admin/cars',
      },
      {
        kind: 'new',
        title: 'Package prices: Bocah Trading’s rates',
        text: 'A car can now be priced by packages instead of a daily rate and discounts. Bocah Trading’s cars from its Drive use its own rates:\n• Panel vans (NV200 WA 3301 U, and VNH 3681, WXM 2302, WXN 5736, BPA 3919, WYX 6643 when their documents are renewed): 1 day RM200, 3 days RM500, 1 week RM1,000, 2 weeks RM1,650, 1 month RM2,700.\n• Bezza RBC 9682: 1 day RM150, 2 days RM250, 3 days RM300, then RM100 a day, up to 14 days, deposit RM100.\nOther lengths are priced pro rata. The car page lists the packages, and checkout and the Counter use them.',
        link: '/cars/wa3301u',
      },
      {
        kind: 'data',
        title: 'New prices: panel vans, Vellfire and Ranger',
        text: 'After comparing with other rental companies in KL and Selangor:\n• Panel vans (BuBat’s vans and the Gran Max VEY 3830): RM200 a day (was RM180), RM1,050 for 7 days, RM2,790 for 30 days. Other companies charge RM250–350 a day for the same vans.\n• Vellfire VJC 5290: RM450 a day (was RM400), RM2,520 for 7 days, RM6,075 for 30 days.\n• Ranger VDM 6927: still RM380 a day; RM2,261 for 7 days and RM4,560 for 30 days, so a company renting by the month gets a fair price.\nAlza and Veloz are unchanged. Customers already quoted a price on WhatsApp or Facebook keep it: book them at the Counter with Change price.',
        link: '/cars',
      },
      {
        kind: 'data',
        title: 'Bezza RBC 9682: new price RM130 a day',
        text: 'The Perodua Bezza 1.0 G 2025 (RBC 9682, Bocah Trading) is now RM130 a day, RM728 for 7 days and RM1,950 for 30 days (was RM120, RM672 and RM1,800). It is still cheaper than other Bezza rentals in KL and Selangor, and it is a newer car. Its Facebook ad shows the same price.',
        link: '/cars/rbc9682',
      },
      {
        kind: 'improved',
        title: 'WhatsApp messages from customers now name the car and link to it',
        text: 'When a customer taps WhatsApp on a car’s page, at checkout (deposit) or on their booking, the message now gives the car’s name, year and plate and its link, e.g. “Nissan NV200 Panel Van 2014 (WA 3301 U) … https://www.rent2go.my/cars/wa3301u”. Several NV200s and Gran Maxes look alike, so the plate shows which one they mean, and the link shows its prices and free dates.',
        link: '/cars',
      },
      {
        kind: 'data',
        title: 'Facebook rental ads for Bocah’s Bezza and NV200',
        text: 'The Perodua Bezza RBC 9682 (RM130 a day) and the Nissan NV200 WA 3301 U (RM180 a day) now have Facebook Marketplace rental ads, like Bocah’s Ranger and Gran Max. The ads link to each car’s page here.',
      },
      {
        kind: 'data',
        title: 'NV200 VEY 3516 off the website: on a monthly rental',
        text: 'The NV200 VEY 3516 is hidden from booking because its monthly renter carries on (arranged on WhatsApp). Its Facebook rental ad is marked sold, so it is off Marketplace too. Turn it back on in Cars, and mark the Facebook ad available, when the van is free again.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'New photos: Vellfire VJC 5290 and Gran Max VEY 3830',
        text: 'Vellfire VJC 5290: 7 daylight photos taken today (front, back and side, dashboard, the cabin, the middle row and the third row), after the dealer photos. Gran Max VEY 3830: 2 wide photos of the cab with the red seat covers and 1 of the cargo partition. Number plates are blurred.',
        link: '/cars/vjc5290',
      },
      {
        kind: 'improved',
        title: 'Payment receipts on Vehicle History and Customer History',
        text: 'Each rental on a vehicle’s History page (Cars → history button) and in Customer History now shows the customer’s payment receipts under it: the deposit, rent and charge payments, each with its amount. Click one to open the slip without opening the booking.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'November loan instalments and the Alza service claim',
        text: 'The November loan instalments of every financed vehicle are in Expenses, each with the bank screen as proof. The Alza PRE 4166’s 16 Nov service claim is now paid, with the payment slip attached.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'November rentals from the new RENTAL group (BuBat Resources)',
        text: 'KkWana now posts rentals from November 2026 in a new Telegram group, “RENTAL”, and it is checked along with the Van Sewa group. Its first posts are on rent2go: the Vellfire VJC 5290 rental of 9–13 Nov and the Veloz VQB 5567 rental of 7–8 Nov, each with its payment slips, and the Alza PRE 4166’s 16 Nov service with the workshop invoice and slip, in Expenses as a claim still to pay. The posts don’t give the renters’ names, so those bookings say “name not recorded” until the names are added.',
        link: '/admin/expenses',
      },
      {
        kind: 'new',
        title: 'Customers can WhatsApp you after sending their documents',
        text: 'On “Verification Pending” (new customers) and “Update Under Review” (a new licence, GDL or IC), a green “WhatsApp us to verify faster” button opens WhatsApp to 019-496 1568 with a message giving their name, phone and email. Find them in Customers (Customers to Verify) and verify them.',
        link: '/admin/customers?verification=pending',
      },
      {
        kind: 'data',
        title: 'Bocah Trading: 7 more vehicles',
        text: 'Added from Bocah Trading’s Drive, with photos and their road tax, insurance and Puspakom in Car Documents. Open for booking: Perodua Bezza 1.0 G 2025 (RBC 9682, RM120/day, RM672 for 7 days, RM1,800 for 30 days) and Nissan NV200 2014 (WA 3301 U, RM180/day, RM945 for 7 days, RM2,484 for 30 days). Hidden until their documents are renewed and recorded: Gran Max VNH 3681 (2023, automatic) and WXM 2302, NV200 WXN 5736, BPA 3919 and WYX 6643. Their road tax had run out (and some insurance or Puspakom); Car Documents lists what each needs. Customers WhatsApp Bocah Trading’s fleet number about them.',
        link: '/admin/car-documents',
      },
    ],
  },
  {
    date: '2026-11-18',
    items: [
      {
        kind: 'data',
        title: 'New weekly and monthly prices for every vehicle',
        text: 'Long rentals are cheaper, close to what renters pay elsewhere in the Klang Valley, so more vehicles can go out by the month. Alza RM180/day, RM1,008 for 7 days, RM2,700 for 30 days. Veloz RM200/day, RM1,120 for 7 days, RM3,300 for 30 days. Vellfire RM400/day, RM2,240 for 7 days, RM6,000 for 30 days. Ranger RM380/day, RM2,128 for 7 days, RM5,700 for 30 days. Panel vans (NV200 VEY 3516, Gran Max VEY 3830) RM180/day (was RM220), RM945 for 7 days, RM2,484 for 30 days; the vans not open for booking have the same rates for when they return. Bookings already made keep their price.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-11-17',
    items: [
      {
        kind: 'improved',
        title: 'Rental terms: swipe between parts',
        text: 'Asked by Bocah Trading. On rent2go.my/terms and in the agreement renters sign, each part (A to G) is now a slide: swipe left or right, tap a letter at the top, or use Next at the bottom of a part. A part opens at its top. Printing a signed agreement still prints every part, one after another.',
        link: '/terms',
      },
      {
        kind: 'improved',
        title: 'Rental terms neater: bold key points, shorter sentences',
        text: 'Asked by Bocah Trading. On rent2go.my/terms and in the agreement renters sign, each part (A to G) has a letter badge, each clause a number badge and a bold title, and the amounts and time limits (25%, 3 days, 24 hours, RM30, late fees) are in bold. Long sentences are shorter. The rules, amounts and clause numbers haven’t changed.',
        link: '/terms',
      },
      {
        kind: 'improved',
        title: 'Customer’s bank account on the booking page',
        text: 'Under Customer, a booking now shows the customer’s bank, account number (with a Copy button) and account holder, so you can refund a deposit without looking them up. Open in Customers takes you straight to that customer, already opened, for their credit, documents and Deduct Credit. A counter booking without an account says to refund by hand; a customer without bank details says to add them in Customers.',
        link: '/admin/bookings',
      },
      {
        kind: 'rule',
        title: 'Bocah Trading: perubahan terma sewaan (Google Form → Terma Rent2Go Versi 3)',
        text: 'Mulai 17 Nov 2026, semua sewaan melalui Rent2Go (Bocah Trading dan Bubat Resources) menggunakan satu set terma yang sama, dan penyewa menandatangani perjanjian di Rent2Go (dalam talian atau di kaunter), bukan lagi melalui Google Form. Kontrak yang sudah ditandatangani sebelum 17 Nov 2026 kekal dengan terma asalnya. Terma dalam Bahasa Melayu dan Bahasa Inggeris; jika berbeza, versi Bahasa Melayu terpakai. "Syarikat" ialah pemilik kenderaan dalam invois Rent2Go; invois Bocah Trading kini menunjukkan No. SSM 202003204563 (003146703-M) dan alamat Batu Caves. Nombor klausa di bawah merujuk kepada rent2go.my/terms.',
        detailsLabel: 'Lihat perbezaan penuh daripada terma asal Bocah Trading',
        link: '/terms',
        linkLabel: 'Buka terma penuh (rent2go.my/terms)',
        details: [
          {
            heading: 'A. Yang berubah (berbeza daripada terma asal Bocah Trading)',
            numbered: true,
            items: [
              'Bayaran tempahan dan pembatalan (klausa 1 dan 4)\nDulu: Bayaran tempahan RM100, tidak dikembalikan jika batal kurang 3 hari sebelum tarikh sewa. Deposit keselamatan dibayar berasingan sebelum kunci diserahkan.\nSekarang: Tiada bayaran tempahan berasingan. Deposit dibayar semasa tempahan (atau selewat-lewatnya sebelum kunci diserahkan); ia mengesahkan tempahan dan dipegang sebagai deposit keselamatan. Batal 3 hari atau lebih sebelum tarikh ambil: deposit dikembalikan penuh (atau disimpan sebagai kredit). Batal kurang 3 hari sebelum: penalti 25% daripada jumlah sewa, ditolak daripada deposit.',
              'Tukar tarikh (klausa 3)\nDulu: Boleh tukar ke tarikh dalam tempoh 1 bulan dengan notis 3 hari; jika tarikh baharu tidak ditetapkan, RM100 luput.\nSekarang: Sama (notis 3 hari, ke tarikh dalam tempoh 1 bulan, tanpa caj). Jika tarikh baharu tidak ditetapkan dalam tempoh itu, dikira batal kurang 3 hari (penalti 25%).',
              'Pemulangan deposit (klausa 7)\nDulu: Dalam 3 hingga 7 hari bekerja selepas tamat sewa.\nSekarang: Dalam 7 hari bekerja, atau disimpan sebagai kredit jika penyewa mahu. Boleh ditahan sehingga kos kerosakan diketahui atau tuntutan insurans selesai.',
              'Caj lewat pulang (klausa 17)\nDulu: RM20 sejam untuk semua kenderaan.\nSekarang: Ikut saiz enjin: RM10 sejam (bawah 1300cc), RM15 sejam (1300cc hingga 1699cc, contoh Gran Max 1.5), RM20 sejam (1700cc ke atas). Lewat lebih 5 jam dikira sewa sehari penuh.\nBaharu: jika kenderaan tidak dipulangkan dan penyewa tidak dapat dihubungi lebih 24 jam selepas masa pemulangan, syarikat boleh mengambil semula kenderaan dan membuat laporan polis.',
              'Tanggungan kerosakan (klausa 23 hingga 25)\nDulu: Penyewa tanggung semua kos jika kemalangan berpunca daripada kecuaian. Sewa bulanan: RM500 lebihan / kos tuntutan insurans. Kehilangan atau total loss akibat kecuaian: baki pampasan insurans, kos pentadbiran, tunda dan kerugian pendapatan.\nSekarang: Penyewa membayar kos sebenar (pembaikan yang tidak dibayar insurans, lebihan insurans dan kos tuntutan, NCD yang hilang, sewa yang hilang semasa kenderaan di bengkel), sehingga had maksimum dalam jadual mengikut cc. Contoh Gran Max (1300cc hingga 1499cc): maksimum RM3,500 (bengkel 1 hingga 7 hari), RM4,500 (bengkel lebih 7 hari), RM1,000 (kerosakan kecil).\nKecurian atau hapus kira: amaun "Bengkel lebih 7 hari", dengan syarat laporan polis dibuat dalam 24 jam dan semua kunci dipulangkan.\nTiada had (kos penuh, termasuk tunda, kos pentadbiran dan sewa yang hilang) jika: pemandu tidak diluluskan atau tiada lesen atau GDL yang sah; pemandu di bawah pengaruh alkohol atau dadah; pemanduan berbahaya atau kesalahan jalan raya yang serius; penggunaan yang dilarang, atau keluar dari Semenanjung tanpa kebenaran; kunci ditinggalkan dalam kenderaan atau kenderaan tidak dikunci; laporan polis tidak dibuat dalam 24 jam; atau insurans menolak tuntutan kerana kesalahan penyewa.\nCaj tetap RM500 dibuang; diganti dengan lebihan dan kos tuntutan sebenar.',
              'Tamat awal sewa bulanan (klausa 6)\nDulu: Seluruh deposit keselamatan dilucutkan.\nSekarang: Penalti 25% daripada sewa bagi hari yang tidak digunakan; baki sewa hari tersebut dikembalikan (atau disimpan sebagai kredit). Peraturan yang sama untuk semua sewaan.',
              'Penamatan kerana pelanggaran terma (klausa 27)\nDulu: Syarikat menamatkan perjanjian serta-merta; semua bayaran pendahuluan atau deposit dilucutkan.\nSekarang: Syarikat boleh menamatkan perjanjian serta-merta dan mengambil semula kenderaan (contoh: menyewakan semula kenderaan, penggunaan yang dilarang, pemandu tidak diluluskan, sewa bulanan lewat lebih 7 hari). Penyewa membayar sewa sehingga tarikh itu, caj dan kerosakan, serta penalti 25% daripada sewa hari yang tidak digunakan; jumlah ini boleh ditolak daripada deposit dan sewa yang telah dibayar.',
              'Kerosakan kenderaan sendiri (klausa 21)\nDulu: Kenderaan gantian dalam 24 jam; jika tiada, kontrak dilanjutkan secara automatik tanpa caj.\nSekarang: Kenderaan gantian yang setara dalam 24 jam jika ada. Jika tiada, penyewa memilih: sewa hari yang terjejas dikembalikan, atau sewa dilanjutkan tanpa caj. Jangan baiki sendiri tanpa kebenaran syarikat; kos yang diluluskan dibayar balik dengan resit.',
              'Pemeriksaan semasa serahan (klausa 14)\nDulu: Penyewa "disarankan" mengambil gambar kenderaan.\nSekarang: Periksa bersama syarikat dan rekod (gambar atau video) kerosakan sedia ada, paras minyak dan bacaan odometer. Kerosakan baharu yang tidak direkod semasa serahan dianggap berlaku dalam tempoh sewa. Pemeriksaan bersama semasa pemulangan dikekalkan.',
              'Kawasan pemanduan (klausa 13)\nDulu: Semenanjung Malaysia sahaja.\nSekarang: Semenanjung Malaysia sahaja, tetapi Singapura, Thailand, Sabah atau Sarawak dibenarkan dengan kebenaran bertulis syarikat.',
              'Tandatangan dan keseluruhan perjanjian (klausa 30)\nDulu: Hantar Google Form / tanda kotak persetujuan; borang itu ialah keseluruhan perjanjian.\nSekarang: Tandatangan dan kotak persetujuan di Rent2Go (dalam talian atau di kaunter), sah di bawah Akta Perdagangan Elektronik 2006. Perjanjian ini, bersama tempahan dan invois Rent2Go, ialah keseluruhan perjanjian dan menggantikan borang sewa terdahulu bagi sewaan tersebut.',
              'Perubahan perjanjian (klausa 29)\nDulu: Mesti bertulis dan ditandatangani oleh kedua-dua pihak.\nSekarang: Mesti bertulis, termasuk perubahan tarikh, harga atau kenderaan yang direkod di Rent2Go atau dipersetujui melalui WhatsApp atau e-mel.',
            ],
          },
          {
            heading: 'B. Yang ditambah (tiada dalam terma asal)',
            items: [
              'Sewa bulanan dibayar terlebih dahulu setiap bulan pada tarikh yang dipersetujui (klausa 2).',
              'Jika syarikat membatalkan tempahan: semua bayaran dikembalikan penuh, atau kenderaan lain disediakan jika penyewa bersetuju (klausa 8).',
              'Penyewa bertanggungjawab atas setiap pemandu (klausa 11).',
              'Larangan yang disebut dengan jelas: pengedaran dadah, perlumbaan, perjudian, menarik kenderaan lain, dan e-hailing penumpang (Grab dan sebagainya) tanpa kebenaran bertulis. Penghantaran barang dengan van panel (cth. Lalamove) dibenarkan dengan GDL yang sah (klausa 12).',
              "Saman dan kompaun yang diterima selepas kenderaan dipulangkan atau deposit dikembalikan tetap ditanggung penyewa. Syarikat boleh memberi butiran penyewa kepada PDRM, JPJ, pihak berkuasa tempatan atau syarikat tol untuk memindahkan saman. Tol daripada kad Touch 'n Go / RFID kenderaan termasuk (klausa 16).",
              'GPS: kenderaan mungkin dipasang GPS; lokasi boleh dipantau untuk keselamatan, mendapatkan semula kenderaan dan menyiasat kemalangan atau saman (klausa 18).',
              'Sewa panjang: bawa kenderaan untuk servis apabila diminta (klausa 19).',
              'Lampu amaran: berhenti dengan selamat dan hubungi syarikat; kerosakan akibat terus memandu ditanggung penyewa (klausa 20).',
              'Selepas kemalangan: ambil gambar kenderaan, tempat kejadian dan butiran pihak lain; jangan baiki atau tunda kenderaan tanpa kebenaran syarikat (klausa 26).',
              'Salinan dokumen kenderaan juga boleh dilihat di My Bookings di Rent2Go (klausa 9).',
              'Terma dalam dua bahasa (BM dan BI); versi BM terpakai.',
            ],
          },
          {
            heading: 'C. Yang dikekalkan daripada terma Bocah Trading',
            items: [
              'Sewa penuh dibayar selewat-lewatnya semasa mengambil kenderaan.',
              'Lanjutan sewa dimaklumkan sekurang-kurangnya 24 jam sebelum tamat sewa, tertakluk kepada kekosongan.',
              'Caj pembersihan RM30 (kini juga untuk kenderaan Bubat Resources).',
              'Pulangkan kenderaan dengan paras minyak yang sama.',
              'Syarikat memastikan cukai jalan, insurans dan Puspakom sah; kenderaan diserahkan bersih, selamat dan berfungsi.',
              'Dokumen asal: MyKad atau pasport, lesen Kelas D, GDL Kelas D; sewaan atas nama syarikat: dokumen SSM dan surat lantikan pemandu. Dokumen disimpan sulit (kini mengikut Dasar Privasi Rent2Go).',
              'Hanya pemandu yang diluluskan; tukar atau tambah pemandu dengan kelulusan dahulu. Kenderaan tidak boleh disewakan semula, dipinjamkan atau diserahkan kepada orang lain.',
              'Patuhi Akta Pengangkutan Jalan 1987, had laju dan had muatan; dilarang memandu di bawah pengaruh alkohol atau dadah, membawa barang berbahaya, mudah terbakar atau beracun, dan muatan berlebihan.',
              'Penyewa menanggung minyak, tol, parking, saman dan kompaun.',
              'Syarikat menanggung servis berkala dan kerosakan akibat haus dan lusuh; servis dan pembaikan di bengkel syarikat atau dengan kelulusan syarikat.',
              'Pemeriksaan berkala oleh penyewa: air dan kipas radiator, minyak enjin, tekanan dan keadaan tayar.',
              'Kemalangan: maklumkan dalam 12 jam, laporan polis dalam 24 jam, jangan mengaku salah atau berunding dengan pihak ketiga.',
              'Deposit boleh ditahan sementara tuntutan insurans belum selesai.',
              'Jika syarikat bersalah (kenderaan tidak layak jalan, dokumen tidak sah, atau mengambil balik kenderaan tanpa kesalahan penyewa): deposit dan baki sewa dikembalikan penuh tanpa potongan.',
              'Pertikaian: rundingan dalam 14 hari, kemudian pengantara (mediator); undang-undang Malaysia (Akta Kontrak 1950, Akta Pengangkutan Jalan 1987); terma lain kekal jika satu terma tidak sah.',
            ],
          },
          {
            heading: 'D. Yang dibuang',
            items: [
              'Bayaran tempahan RM100 yang tidak dikembalikan (diganti dengan peraturan deposit, A1).',
              'Caj tetap RM500 untuk tuntutan insurans sewa bulanan (diganti dengan kos sebenar, A5).',
              'Lucut seluruh deposit jika sewa bulanan ditamatkan awal (diganti dengan penalti 25% hari yang tidak digunakan, A6).',
              'Lucut semua bayaran jika melanggar terma (diganti dengan bayar jumlah terhutang dan penalti 25%, A7).',
            ],
          },
        ],
      },
      {
        kind: 'improved',
        title: 'Rental terms easier to read: one language at a time',
        text: 'The terms page and the agreement no longer mix Malay and English sentence by sentence. A Bahasa Melayu / English switch at the top shows one language at a time (Malay first). Each clause has a short title, and lists such as the steps after an accident, the documents to bring and the late-return rates are on separate lines. The wording and the rules are unchanged.',
        link: '/terms',
      },
      {
        kind: 'rule',
        title: 'One set of rental terms for every fleet (version 3)',
        text: 'BuBat Resources and Bocah Trading now use the same Terma & Syarat, merged from both companies’ terms, for every rental signed from 17 Nov 2026. New: moving dates is free with 3 days’ notice (to dates within 1 month); cancelling 3 days or more before pick-up gets the deposit back in full, later costs 25% of the rental; extensions are asked 24 hours ahead; cleaning is RM30; a similar replacement within 24 hours for a breakdown (or the days free); renters check coolant, oil and tyres; drivers changed only with approval; company rentals show their SSM and a driver letter; no dangerous goods; tell the company within 12 hours of an accident; dangerous driving pays the full cost; you may end the rental at once for a serious breach; disputes go to discussion within 14 days, then mediation; signing on Rent2Go counts as signing on paper. Late return stays by engine size, and ending early (monthly too) stays 25% of the unused days. Bocah Trading invoices now show its own SSM number and address. Earlier signed agreements keep their own terms.',
        link: '/terms',
      },
    ],
  },
  {
    date: '2026-11-16',
    items: [
      {
        kind: 'data',
        title: 'NV200 WA 5202 F off the booking page for repair',
        text: 'WA 5202 F needs its gear lever repaired, maybe the gearbox, so it is marked unavailable and customers can’t book it. It had no bookings. Make it available again in Cars once it is fixed. The other NV200, VEY 3516, can still be booked.',
        link: '/admin/cars',
      },
      {
        kind: 'fixed',
        title: 'SSM number on the terms page, and only on BuBat Resources invoices',
        text: 'The terms page and Privacy Policy now show Bubat Resources’ SSM registration number. Invoices showed Bubat Resources’ SSM number and address for every fleet; Bocah Trading’s invoices now show only its own name and phone number.',
        link: '/terms',
      },
      {
        kind: 'rule',
        title: 'Rental terms version 2: clearer, in Malay and English',
        text: 'New agreements are signed with version 2 of the Terma & Syarat. Same licence, GDL, cleaning and damage table, but clearer: the damage table is the most a renter pays per incident (full cost for an unapproved driver, drink or drugs, keys left in the car, no police report and similar), theft or a write-off costs the “more than 7 days” amount, late return is RM10/RM15/RM20 an hour by engine size with more than 5 hours counting as a full day, and the 25% penalty for ending early is on the unused days only (End early works it out). New clauses: approved drivers only, Lalamove allowed in vans with a GDL but no passenger e-hailing, Peninsular Malaysia only, photos at pick-up, same fuel level, tolls and late summonses, GPS, accident steps, breakdowns for every rental, monthly rent paid in advance, and a full refund if you cancel. Agreements signed before 16 Nov 2026 keep showing version 1, the terms the renter signed.',
        link: '/terms',
      },
      {
        kind: 'new',
        title: 'Rental terms page anyone can open: rent2go.my/terms',
        text: 'Customers can read the Terma & Syarat before signing up: the same terms, damage table, deposit refund and cancellation penalty as the rental agreement they sign. Send the link when someone asks for the terms. It is in the footer and under the Book button on every car page, and shows a proper title when shared on WhatsApp.',
        link: '/terms',
      },
    ],
  },
  {
    date: '2026-11-15',
    items: [
      {
        kind: 'data',
        title: 'Vellfire VJC 5290 listed as 8 seater',
        text: 'The Vellfire’s car page said 7 seats. It has a middle-row bench and seats 8, as its Japan auction report shows, so it now says 8 seats and “8 seater MPV”.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Test rental on the Ranger removed',
        text: 'The 8–12 Nov booking on the Ford Ranger VDM 6927 was a test, so it was deleted with its payments, agreement, extension and receipts. It no longer shows in Bookings, Sales or the car’s history, and no deposit credit was given for it. The Ranger’s road tax and insurance records are real and stay.',
        link: '/admin/bookings',
      },
    ],
  },
  {
    date: '2026-11-12',
    items: [
      {
        kind: 'fixed',
        title: 'Extension receipts are added, not swapped',
        text: 'After an extension, the new rent receipt used to take the place of the first one under Payment Receipts → Full Payment, so only the latest could be opened there. Both were always kept with their payments. Now Full Payment lists every rent receipt (Receipt 1, Receipt 2…) with its amount and date, and a new one waiting to be checked says so. Customers see each one in My Bookings too (Payment Receipt 1, 2…).',
        link: '/admin/bookings',
      },
      {
        kind: 'new',
        title: 'Car page calendar greys out booked days',
        text: 'Customers now pick the pick-up and return days on a calendar on the car page, with the days the car is booked greyed out and struck through, so they can see which dates are free instead of guessing. Return days stop before the next booking. Opening a link with dates that clash shows the calendar straight away. Only the dates show, not who booked. The home page search keeps its date boxes.',
        link: '/',
      },
      {
        kind: 'fixed',
        title: 'The invoice gives the car’s WhatsApp number',
        text: 'The phone number on the invoice (at the top and in “Untuk sebarang pertanyaan, sila hubungi …”) is now the car’s WhatsApp contact from Cars → Edit, the same number its WhatsApp button opens. It used to print the fleet’s Support Phone, which was a different number. The customer’s Print Receipt gives the same number.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Vans show their size: 7ft panel van',
        text: 'The NV200 and Gran Max vans now list “7ft panel van” first under Features on their car page, instead of “Panel van”, so customers see the van size. The Vanette WQT 6612 still says “Panel van”.',
        link: '/admin/cars',
      },
      {
        kind: 'improved',
        title: 'Car list shows each vehicle’s type',
        text: 'Each car in the list on the home page now has its type on the photo, top left: “7ft panel van”, “7 seater MPV”, “Pick-up”. It is the car’s first feature in Cars → Edit.',
        link: '/',
      },
    ],
  },
  {
    date: '2026-11-11',
    items: [
      {
        kind: 'new',
        title: 'Customers see the car’s road tax, insurance and Puspakom while renting',
        text: 'In My Bookings, a customer who has the car now (Picked Up, or Confirmed from the pick-up day to the return day) sees Car documents: the road tax, insurance and Puspakom recorded in Car Documents, with the date each is valid until and the files to open, e.g. at a roadblock. Only the one of each type that counts today; not GPS, the cost or older renewals. After the return they are gone. The files are shown as uploaded, so check what is on them.',
        link: '/admin/car-documents',
      },
    ],
  },
  {
    date: '2026-11-10',
    items: [
      {
        kind: 'data',
        title: 'New cab photos: VEY 3830',
        text: 'The Gran Max VEY 3830’s cab photos are new, taken on 10 Nov: the dashboard, and both front seats with their new red and black seat covers. They replace the older cab photos without covers. The outside and cargo photos and the main picture are unchanged.',
        link: '/cars/3628277a-a0d1-4304-a051-b1fc47d47b58',
      },
      {
        kind: 'improved',
        title: 'Links sent on WhatsApp show what they are for',
        text: 'A rent2go.my link sent on WhatsApp (or Facebook, Telegram) now has its own title and picture instead of the same Rent2Go banner every time. A car link shows the car, its photo, plate and price a day; with dates picked, the dates and number of days too. The agreement link reads "Rental agreement · Booking" and the booking number, and invoice, documents, sign-in and admin links each say which page they open. WhatsApp keeps the preview of a link it has seen before, so a link sent earlier may still show the old one.',
        link: '/admin/manual',
      },
      {
        kind: 'new',
        title: 'Counter: deposit paid at pick-up',
        text: 'A booking can now be saved before the deposit is paid. Under Deposit paid, choose At pick-up (or Not paid yet for a rental already out). The car shows "Deposit not paid" and the Deposits to collect chip lists it until you open the rental and press Deposit received, with cash or transfer, the date and the deposit receipt. A deposit received when you save has its own receipt upload too, separate from the chat screenshots.',
        link: '/admin/counter',
      },
      {
        kind: 'data',
        title: 'Lower daily rate: WA 5202 F',
        text: 'The NV200 panel van WA 5202 F is now RM180 a day (was RM220). The other panel vans stay at RM220. Its long-rental discounts are unchanged (the fleet’s 10% for 7 days or more, 40% for 30 days or more). Bookings already made keep their price.',
        link: '/cars/6aa2c9fe-3b69-4239-82b7-90f4e7e43c22',
      },
    ],
  },
  {
    date: '2026-11-09',
    items: [
      {
        kind: 'data',
        title: 'New photos: Vellfire VJC 5290',
        text: 'The Vellfire’s gallery has 12 new photos taken on 8 Nov 2026: the outside from all four corners, the dashboard and driver’s seat, the cabin from the front and from the boot (seats folded), and the 2nd and 3rd rows. Plates are blurred. The daytime front photo stays the main one.',
        link: '/cars/42f4148d-4f92-49a5-ba17-282492e74538',
      },
    ],
  },
  {
    date: '2026-11-08',
    items: [
      {
        kind: 'data',
        title: 'Expenses checked against the bank: office rent and a gearbox bill added',
        text: 'BuBat Resources’ expenses from January 2025 were checked against its bank statements, transfer by transfer. Two costs paid from the account were missing and are now in Expenses: the monthly office rent (no car; January 2025 to July 2026) and the second-hand gearboxes fitted to WWE 6724 and WA 5099 Q in July 2025 (half on each van). Both count in Sales.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'WWE 6724’s 2025–2026 history recorded',
        text: 'The Gran Max WWE 6724 (in the workshop since September 2025) now has its rentals and expenses on rent2go from January 2025: the monthly rentals with every payment, the short rentals, and each repair, Puspakom and road tax with its receipt and payment slip. Its June 2025 exchange to WA 5099 Q is on the booking. W 9490 C also got a summons record from February 2025 that was only in the workbook.',
        link: '/admin/sales',
      },
      {
        kind: 'data',
        title: 'Sold vans’ 2025–2026 history recorded',
        text: 'The four Gran Max vans sold since 2025 (WVW 3146, WA 5099 Q, WA 7085 K and WWX 9326) now have their rentals and expenses on rent2go, from January 2025 to the month each was sold: every rental with its customer, dates and payments (and deposits and refunds), and every repair, service, road tax and carwash with its receipt and payment slip. Van exchanges and shared rentals are split between the vans. Open a van in Cars → History, or see them in Bookings, Expenses and Sales (This Year / Last Year).',
        link: '/admin/sales',
      },
      {
        kind: 'new',
        title: 'Salaries count as fleet expenses',
        text: 'Staff and partner pay is now a fleet expense. In Expenses, Submit Claim has a new choice, Salary (staff & partners), next to Others (General), and the car filter has Salaries. On Sales, salaries have their own row under Revenue and Expenses Per Car, Expenses Paid shows how much of it is salaries, and Profit counts them. Past partner pay from January 2025 has been added for the fleet that pays one: one claim per month, dated the last day of the month worked. Months not settled yet are Pending.',
        link: '/admin/sales',
      },
      {
        kind: 'fixed',
        title: 'Fleet selector list no longer see-through',
        text: 'Opening the fleet selector at the top of the admin sidebar (BuBat Resources / Bocah Trading) showed the menu items underneath through its list, so on phones the fleet names ran into Counter and Dashboard. The list now has a solid background and sits above the menu. The profile menu at the top right (on a computer) got the same fix.',
      },
      {
        kind: 'improved',
        title: 'Revenue shows this month first',
        text: 'The Dashboard’s Rental Revenue and the Sales page now open on This Month (rentals picked up this calendar month) instead of all time. Both also have new This Year and Last Year buttons next to All Time (rentals picked up in that calendar year). Sales still has Today and Custom.',
        link: '/admin/sales',
      },
      {
        kind: 'data',
        title: 'New expenses: W 9490 C’s tailgate absorbers and rear mirror',
        text: 'Expenses now has the NV200 W 9490 C’s new tailgate absorbers (the pair that holds the rear door up) and its new interior rear-view mirror, both bought online and fitted on 7 Nov. Each has its order and the photos, and shows on the car’s history.',
        link: '/admin/expenses',
      },
      {
        kind: 'new',
        title: 'Customers see where to pay: bank account and DuitNow QR',
        text: 'At checkout (the deposit) and in My Bookings (the rental payment), customers of BuBat Resources’ cars now see its RHB account, 2570 1400 0073 29 (BUBAT RESOURCES), with Copy buttons, the DuitNow QR with a Save button, the amount and the booking code to use as the transfer reference. They no longer need to WhatsApp you for the bank details. Bocah Trading’s cars still ask customers to WhatsApp for the details until Bocah’s account is added.',
      },
      {
        kind: 'new',
        title: 'GDL for commercial vehicles',
        text: 'Customers can add their GDL (Goods Driving Licence) in Verify Account: its expiry date and a photo. It’s optional, but the panel vans are now set to Commercial vehicle (GDL required) in Cars, so customers need a GDL valid until the return date to book one online. The car page says so, and checkout sends customers without one to add it. A GDL sent after verification comes to you as GDL to review in Customers. You can also add one with Edit Customer Details (GDL expiry and image). Book for Customer and the Counter aren’t blocked: Book for Customer warns you, and the booking page shows the customer’s GDL to check at handover. The rental agreement now says a GDL is needed only for commercial vehicles (panel vans).',
        link: '/admin/customers',
      },
      {
        kind: 'fixed',
        title: 'Clearer upload messages instead of “Failed to fetch”',
        text: 'A customer verifying on an Android phone got only “Failed to fetch” when the IC photo or PDF they chose was in Google Drive or Google Photos rather than on the phone. Uploads now check the file first and say what to do: take a photo or screenshot of the document and choose that. If the internet drops during an upload, it tries once more by itself. This covers every upload: IC, licence, receipts and documents. Troubleshooting in the User Manual has the messages.',
        link: '/admin/upload-logs',
      },
    ],
  },
  {
    date: '2026-11-06',
    items: [
      {
        kind: 'data',
        title: 'New expenses: W 9490 C’s air-con and tyres, VEY 3830’s driver seat',
        text: 'Expenses now has the NV200 W 9490 C’s air-con repair and its 4 new tyres (6 Nov), and the Gran Max VEY 3830’s driver seat cushion recovered (4 Nov, in Bocah Trading’s expenses). Each has its bill, the payment slip and the photos, and shows on the car’s history.',
        link: '/admin/expenses',
      },
      {
        kind: 'data',
        title: 'New inside photos: VEY 3830',
        text: 'The Gran Max VEY 3830 has 7 more photos, taken on 6 Nov: the dashboard, the newly covered driver seat, the cab, and the cargo area with its partition. Its main picture is unchanged.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-11-04',
    items: [
      {
        kind: 'data',
        title: 'The Vellfire VJC 5290 is back in BuBat Resources',
        text: 'The Vellfire belongs to BuBat Resources again, with all its records: its October expenses and the GPS renewal of 12 Oct moved back with it, so its rentals, expenses and documents are all in BuBat Resources. It keeps its long-term discounts of 20% off for 7 days or more and 25% off for 30 days or more, as its own. Its price and WhatsApp contact are unchanged.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'New photos: VEY 3516, VEY 3830 and the Vellfire',
        text: 'The NV200 VEY 3516 now has a gallery of the owner’s photos (front, side and rear) instead of the stock picture. The Gran Max VEY 3830 has three new photos (side, sliding door open and cargo area) and a new main picture. The Vellfire VJC 5290 has one more photo of its middle-row seats. The door sticker with the company address is blurred on every van photo, including VEY 3830’s older ones.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Refund on the 3-van rental recorded',
        text: 'The RM548.39 refunded to Azka SW Legacy on 4 Nov is noted on the last bookings of WA 5202 F, W 9490 C and VEY 3830, with the DuitNow reference and a link to the slip in Telegram.',
        link: '/admin/bookings',
      },
      {
        kind: 'data',
        title: 'Insurance policies for the Vellfire and the Veloz',
        text: 'In Car Documents, the Vellfire VJC 5290’s insurance (Liberty, 6 Aug 2026 – 5 Aug 2027) now has the full policy PDF next to the agent’s quote, with the premium from the policy. The Veloz VQB 5567 now has its insurance on record (Tokio Marine, 27 Nov 2025 – 26 Nov 2026) with the policy PDF, so its renewal on 26 Nov shows in the expiry alerts.',
        link: '/admin/car-documents',
      },
    ],
  },
  {
    date: '2026-11-03',
    items: [
      {
        kind: 'data',
        title: 'The 3-van rental’s last weeks corrected',
        text: 'The long rental of WA 5202 F, W 9490 C and VEY 3830 now ends on the days the vans were last used: VEY 3830 on 15 Sep, when it went to the workshop, and the other two on 12 Oct. Each booking shows the change, and the unused days are marked as rent to refund by hand. The deposit stays held until it is returned.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-11-02',
    items: [
      {
        kind: 'new',
        title: 'Long-term bookings on each car, as on Trevo',
        text: 'When you add or edit a car in Cars, the Long-term bookings switch turns its discount for long rentals on or off. When on, set the % off for 7 days or more and for 30 days or more, or leave a box blank to use the fleet’s discount from Fleet Settings. The form shows what the customer pays a week or a month, and a day. The car list shows each car’s discounts under its price. Bookings already made keep their price.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Trevo’s long-term discounts: Bocah Trading, Veloz and Alza',
        text: 'Bocah Trading’s discounts are now 20% off for 7 days or more and 25% off for 30 days or more, as on Trevo, for all its cars (they were 0%). The Veloz VQB 5567 and Alza PRE 4166 have their own 20% and 25%; the other BuBat Resources cars keep 10% and 40%.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Lower daily rates: Vellfire, Veloz and Alza',
        text: 'Vellfire VJC 5290 is now RM400 a day (was RM700), Veloz VQB 5567 RM200 (was RM260) and Alza PRE 4166 RM180 (was RM230), to compete with Trevo. Bookings already made keep their price.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-11-01',
    items: [
      {
        kind: 'data',
        title: 'Car history since January 2025: the Alza PRE 4166 and the Veloz VQB 5567',
        text: 'Every 2025 rental of the Alza PRE 4166, and of the Veloz VQB 5567 since it arrived in December 2025, is now on the car’s History and in Customer History: the renter’s name where the receipts show it, each payment checked against the bank statement, and deposits and refunds. Their 2025 repairs, renewals, loan instalments and other costs are there too, with receipts and payment slips, and the Alza’s 2025–26 road tax and insurance are in Car Documents → History. Their 2026 records were already there.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'The Ranger’s road tax and insurance are in Bocah Trading’s expenses',
        text: 'The Ford Ranger VDM 6927’s road tax and insurance renewed on 18 Oct 2026 are now expenses of Bocah Trading, with their receipts, and on the car’s history. They were paid just before the Ranger moved to Bocah.',
        link: '/admin/expenses',
      },
      {
        kind: 'fixed',
        title: 'Receipts on more expenses in vehicle history',
        text: 'Loan instalments, a few older bills and the October GPS renewals now have their receipt or bank screen attached, so Receipt on the car’s history opens it. Only costs with no receipt anywhere (such as a monthly instalment kept in the workbook) still have none.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-10-30',
    items: [
      {
        kind: 'improved',
        title: 'View a car’s current documents in one click',
        text: 'In Car Documents, each road tax, insurance, Puspakom and GPS date now has a View file button (File 1, File 2… when there are several) that opens its receipt or certificate, so you don’t need to open History.',
        link: '/admin/car-documents',
      },
      {
        kind: 'fixed',
        title: 'A car’s documents show in its new fleet',
        text: 'When a car moves to another fleet, the documents its old fleet recorded now show in the new fleet’s Car Documents and on the car’s vehicle history too: road tax, insurance, Puspakom and GPS with their dates, so the new fleet knows the car is covered before renting it out, and gets the expiry alerts. Their cost stays with the old fleet. VEY 3830 and the Vellfire VJC 5290 in Bocah Trading show theirs again. If a page still shows no documents, reload it.',
        link: '/admin/car-documents',
      },
      {
        kind: 'improved',
        title: 'Open the files of a car’s earlier documents',
        text: 'For a car that moved to your fleet, History in Car Documents now has the files of the documents its old fleet recorded (receipt, certificate, cover note or road tax disc), so you can show them when needed, e.g. after an accident. Only the fleet that recorded a document can remove it.',
        link: '/admin/car-documents',
      },
    ],
  },
  {
    date: '2026-10-29',
    items: [
      {
        kind: 'data',
        title: 'WA 5202 F road tax renewed',
        text: 'The NV200 WA 5202 F has a new road tax, valid 28 Oct 2026 to 15 Mar 2027, with the agent’s receipt and the road tax disc in Car Documents, so its expired road tax alert is gone. Its 29 Oct bills (new battery and the road tax) are in Expenses and on the car’s history.',
        link: '/admin/car-documents',
      },
      {
        kind: 'data',
        title: 'WA 5202 F can be booked again',
        text: 'With its road tax renewed, the NV200 WA 5202 F has valid road tax, insurance, Puspakom and GPS, so it is back on the website for customers to book.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'The Gran Max VEY 3830 is now in Bocah Trading',
        text: 'From October 2026 VEY 3830 belongs to Bocah Trading, the same way as the Vellfire: its October expenses moved with it. Its earlier rentals (including the 3-van rental that ended 13 Oct), expenses and documents stay with BuBat Resources. Its WhatsApp contact is unchanged.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-10-28',
    items: [
      {
        kind: 'data',
        title: 'Owner’s photos of WB 4690 R',
        text: 'The Gran Max WB 4690 R now has a gallery of the owner’s photos (front, rear, side, cabin and cargo area) instead of the stock picture.',
        link: '/admin/cars',
      },
      {
        kind: 'fixed',
        title: 'Company address hidden on the van photos',
        text: 'The door sticker with the company address is now blurred on the photos of WB 4690 R, W 9490 C and WA 5202 F.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-10-26',
    items: [
      {
        kind: 'improved',
        title: 'Car links show the plate',
        text: 'A car’s page is now rent2go.my/cars/ plus its plate without spaces, e.g. rent2go.my/cars/vjc5290 for the Vellfire, so links are easy to read and share. Older links with a long code still work and switch to the new address.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'The Vellfire VJC 5290 is now in Bocah Trading',
        text: 'From October 2026 the Vellfire belongs to Bocah Trading, starting fresh: its October expenses and the GPS renewal of 12 Oct moved with it. Its earlier rentals, expenses and documents stay with BuBat Resources. Its WhatsApp contact is unchanged.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Owner’s photos of WA 5202 F',
        text: 'The NV200 WA 5202 F now has a gallery of the owner’s photos (front, rear, cabin and cargo area) instead of the stock picture.',
        link: '/admin/cars',
      },
    ],
  },
  {
    date: '2026-10-25',
    items: [
      {
        kind: 'fixed',
        title: 'Invoice and agreement pages no longer reload themselves',
        text: 'An open invoice or rental agreement kept loading itself again and again, which slowed the website down and, when a load failed, piled up “Failed to load invoice” messages. They now load once. Reload any invoice or agreement tab that was already open.',
      },
    ],
  },
  {
    date: '2026-10-24',
    items: [
      {
        kind: 'data',
        title:
          'Car history since January 2025: VEY 3516, VEY 3830, W 9490 C, WA 5202 F, WB 4690 R and the Vellfire VJC 5290',
        text: 'Every rental of VEY 3516, VEY 3830, W 9490 C, WA 5202 F, WB 4690 R and the Vellfire VJC 5290 since January 2025 is now on the car’s History and in Customer History: the renter’s name where the receipts show it, each payment checked against the bank statement, deposits and refunds, and van exchanges. Runners, Grab and repairs a renter paid for are charges on the booking, matched by the car’s expense. Their repairs, renewals and loan instalments are there too, each with its receipts, payment slip and a link to the Telegram post. Older road tax, insurance, Puspakom and GPS are in Car Documents → History. The other cars follow one by one.',
        link: '/admin/cars',
      },
      {
        kind: 'fixed',
        title: 'Corrections from the latest Telegram messages (BuBat Resources)',
        text: 'A monthly rental settled with the partner is now marked paid, with a note; claims that were paid twice and taken back by contra say so on the expense. Two expenses the import recorded twice are titled “DUPLICATE – delete” so they can be removed in Expenses. The Vellfire’s insurer is now on its Car Documents record.',
        link: '/admin/expenses',
      },
    ],
  },
  {
    date: '2026-10-23',
    items: [
      {
        kind: 'new',
        title: "What's New",
        text: 'This page. Every update to the website is listed here, newest first. The menu shows a dot when there is something you haven’t seen.',
      },
      {
        kind: 'data',
        title: 'Cars moved between fleets',
        text: 'W 9490 C and VEY 3516 are back in BuBat Resources, and the Ford Ranger VDM 6927 is now in Bocah Trading. Their car documents moved with them; their WhatsApp contact is unchanged.',
        link: '/admin/cars',
      },
      {
        kind: 'improved',
        title: 'User Manual up to date',
        text: 'The manual now covers what fleets share, credit per fleet and the Counter in every section, including Troubleshooting.',
        link: '/admin/manual',
      },
    ],
  },
  {
    date: '2026-10-22',
    items: [
      {
        kind: 'new',
        title: 'The Counter',
        text: 'Record any rental in a few taps: a new booking, a car on rent now (a WhatsApp deal) or a past rental already paid. A name and phone are enough. Cars that are out get Add payment, Mark returned and the rental changes, and chips list overdue returns, rent owed and deposits to refund.',
        link: '/admin/counter',
      },
      {
        kind: 'rule',
        title: 'Credit belongs to the fleet that gave it',
        text: 'A customer’s credit (returned deposits) only pays deposits for that fleet’s cars, and only that fleet can refund or deduct it. Customers see their credit per rental company on My Profile.',
        link: '/admin/customers',
      },
      {
        kind: 'rule',
        title: 'Fleets share customers, not money',
        text: 'Customer History also lists a customer’s rentals with other fleets (dates, car, return, charges; no amounts). Receipts, car documents, booking records, the audit log and upload logs are now for their own fleet only.',
        link: '/admin/customer-history',
      },
      {
        kind: 'new',
        title: 'A WhatsApp contact for each car',
        text: 'Save your own WhatsApp number in Fleet Settings, and choose each car’s WhatsApp contact in Cars → Edit. Customers who pick a car WhatsApp its contact; without one, the fleet’s number.',
        link: '/admin/fleet',
      },
      {
        kind: 'rule',
        title: 'Car documents move with the car',
        text: 'When a car moves to another fleet, its road tax, insurance, Puspakom and GPS records and their alerts go with it.',
        link: '/admin/car-documents',
      },
      {
        kind: 'data',
        title: 'A second fleet: Bocah Trading',
        text: 'Bocah Trading (Iqbal) joined.',
      },
      {
        kind: 'data',
        title: 'New daily rates (BuBat Resources)',
        text: 'Vellfire RM700, Ranger RM380, Veloz RM260, Alza RM230, panel vans RM220 a day; 40% off for 30 days or more. Bookings already made keep their price.',
        link: '/admin/cars',
      },
      {
        kind: 'data',
        title: 'Vellfire gallery',
        text: 'A new photo of the driver’s door and the lit sill plate.',
      },
    ],
  },
  {
    date: '2026-10-21',
    items: [
      {
        kind: 'new',
        title: 'Car Documents with expiry alerts',
        text: 'Record each road tax, insurance, Puspakom and GPS renewal with its receipt. The Dashboard lists documents that have expired or expire within 30 days.',
        link: '/admin/car-documents',
      },
      {
        kind: 'new',
        title: 'Vehicle history and booking records',
        text: 'Each car has a history page, month by month: rentals, payments, expenses and documents. Bookings can keep records such as WhatsApp chat proof and refund slips.',
        link: '/admin/cars',
      },
      {
        kind: 'new',
        title: 'Customer History',
        text: 'Everyone who has rented, with or without an account, grouped by phone number: their rentals, what they paid and what they still owe.',
        link: '/admin/customer-history',
      },
    ],
  },
  {
    date: '2026-10-20',
    items: [
      {
        kind: 'data',
        title: 'Owner’s photos',
        text: 'New photos for the Alza, the NV200 W 9490 C, the Gran Max VEY 3830 and the Vellfire (interior and night shots).',
      },
    ],
  },
  {
    date: '2026-10-19',
    items: [
      {
        kind: 'rule',
        title: 'A day to pay the deposit',
        text: 'A customer at checkout has the car held for 24 hours (or until the pick-up day ends) to sign and pay the deposit, and can carry on from My Bookings.',
      },
      {
        kind: 'rule',
        title: 'Agreement before the deposit',
        text: 'Customers sign the rental agreement at checkout, before paying the deposit.',
      },
      {
        kind: 'new',
        title: 'Licence renewals and bank accounts',
        text: 'Customers can renew their licence and admins review it (🔄 Renewals in Customers). Customers give their bank account when verifying, for deposit refunds.',
        link: '/admin/customers',
      },
      {
        kind: 'new',
        title: 'Needs your attention',
        text: 'The Dashboard lists what to do: deposits to check, documents expiring, deposits on hold, credit owed, renewals and customers to verify.',
        link: '/admin',
      },
    ],
  },
  {
    date: '2026-10-16',
    items: [
      {
        kind: 'new',
        title: 'Change Rental',
        text: 'Change the price, extend, end early or replace the car on a booking. Weekly and monthly long-rental discounts are set in Fleet Settings.',
        link: '/admin/bookings',
      },
      {
        kind: 'new',
        title: 'Counter bookings and Sign at Counter',
        text: 'Book for Customer checks the customer and dates, and the customer can sign the agreement in person.',
      },
      {
        kind: 'new',
        title: 'Workshop payments',
        text: 'Record repairs a customer paid the workshop for, set against what they owe.',
      },
      {
        kind: 'improved',
        title: 'Sales and Expenses',
        text: 'Sales counts rentals by pick-up date. Expenses got fixes for dates, sen, receipts and the audit trail.',
        link: '/admin/sales',
      },
      {
        kind: 'data',
        title: 'Car photos',
        text: 'Owner’s photos for the Veloz (with a gallery on the car page), Vellfire and Ranger.',
      },
    ],
  },
  {
    date: '2026-10-15',
    items: [
      {
        kind: 'new',
        title: 'Charges on return',
        text: 'Add late return, cleaning, fuel or damage charges when a car comes back, or hold the deposit until the repair cost is known.',
      },
      {
        kind: 'rule',
        title: 'Unchecked deposits are released',
        text: 'An online booking whose deposit isn’t verified within 48 hours is released automatically.',
      },
      {
        kind: 'improved',
        title: 'Revenue and the User Manual',
        text: 'Revenue no longer counts deposits, and the admin User Manual was added.',
        link: '/admin/manual',
      },
    ],
  },
  {
    date: '2026-10-14',
    items: [
      {
        kind: 'improved',
        title: 'Security',
        text: 'Each fleet’s admins see only their own fleet’s bookings and money; walk-in customers are created safely; rental agreements are built by the server.',
      },
    ],
  },
  {
    date: '2026-10-11',
    items: [
      {
        kind: 'new',
        title: 'Google sign-in',
        text: 'Customers can sign in with Google. A mobile number is required, and a counter customer is linked to their new account by IC.',
      },
      {
        kind: 'improved',
        title: 'Uploads, privacy and contact number',
        text: 'Uploads no longer hang on phones, documents are private, a privacy policy page was added, and the contact number is +60 19-496 1568.',
      },
    ],
  },
];

/** The newest entry's date (YYYY-MM-DD). */
export const LATEST_CHANGE = CHANGELOG[0]?.date || '';
