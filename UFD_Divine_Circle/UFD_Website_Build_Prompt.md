# Prompt: build the Divine Circle · Founding 50 offer on the website

Copy everything below the line into Claude (with the Shopify connector). Attach the PDF `UFD_Divine_Circle_Founding50_Working_Document.pdf` with it.

---

You are helping me set up an offer on the Shopify store for Une Femme Divine (unefemmedivine.com, Shopify Basic plan, currency EUR). The attached PDF is the source of truth. Read it fully first. Where anything below differs from the PDF, the PDF wins, and you tell me about the difference.

## Hard rules

1. **Work only on an unpublished copy of the live theme.** Never publish the theme and never change the live theme. Nothing goes live until I say "yes, publish" in this chat.
2. **Do not change** any existing discount, discount code, shipping rate, product price or product inventory setting, except what a task below names. The current discounts (Pack 2, Pack 3, WELCOME10, the free-bottle and buy-one-get-one discounts, GOLDENCULTURE10) and the shipping rates stay as they are until I authorize it.
3. **Do not design.** Use the theme's existing styles, the brand colours (Warm Ivory #F7F1EA, Deep Plum #4A2632, Divine Mauve #8A6470, Blush #E8C9C6, thin Champagne Gold #C2A178 lines) and fonts (Cardo Italic for headlines, Inter for text). Where I am designing something (the welcome card, the membership card, the thank-you page layout), leave a clearly marked placeholder and tell me what is needed.
4. **No health claims.** Talk about her routine and how she feels, never about effects on the body. Say "all-in-one formula", not "ritual".
5. **Every number we show is true.** Do not invent counts, urgency or reviews.
6. **Say nothing about Marbella, event places or event dates.** The only event wording allowed is the perk line "Live events: access, with first choice for members".
7. Do not send any email, change customers, or issue store credit for real. In Klaviyo you may create **draft email templates only**: do not send, do not attach them to a live flow, do not switch on or edit the two existing live flows ("UFD - Thank you (recent buyers)" and "UFD - Free planner delivery"), and do not change any list. Prepare and show me first.
8. Before any step that could affect live customers, stop and ask me.

## The offer in short

- **Divine Circle · Founding 50.** Every order placed before **Sunday 10 January** can join by ticking an opt-in while buying. It also ends if the 50 places fill sooner. 17 places are reserved for earlier buyers (001–017), so the count starts at **33 left**. The Divine Circle is not the Divine Community (the open WhatsApp group).
- **Single order: €49.95**, a bundle of pouch + glass bottle (bottle is €9.95 on its own). Includes: glass bottle, Welcome Guide, planner, digital welcome card. She pays shipping.
- **Divine Circle member** gets all of that plus: free shipping, a numbered digital membership card, first choice for live events (Priority), member price (listed as "coming soon", not confirmed), Letters from La Divine, Glow Buddy, The Five-Minute Pause, the Divine Circle room, name on the Founding list (only if she says yes), first access to the February launches, Birthday Glow (birthday note, small gift optional).
- **Not on the page:** the merch with the third order.
- **Pass the Glow:** one personal code per customer; €5 store credit (not cash) per friend who orders; maximum €25 a month; the code only tracks who referred her; a friend's free shipping comes with joining the Divine Circle. Credit is released when the friend's order ships, cancelled if the order is cancelled before it ships, and expires after 6 months.

## Tasks (in this order)

1. **Look first, change nothing.** Check and report: the theme structure of the product page; whether store credit is enabled and usable; whether checkout on this plan can hold a custom field (I expect not); how the existing "Subscribe & Save" selling plan is built; which system sends the order confirmation email; how a Circle-only free-shipping rule could be applied automatically when she ticks the box. Give me your findings and recommendations before building.
2. **The €49.95 bundle:** pouch + glass bottle as one bundle so stock is deducted for both (the pouch is €44.95, the bottle is a separate product at €9.95). Show me how you will build it before doing it.
3. **Product page, next to the buy buttons:** the comparison "Single order" versus "Divine Circle" using the rows in page 2 of the PDF, with perks highlighted and a "Perk" label; the closing date (10 January); the number of spots left with the day it was last updated, taken from one place I can edit by hand (a theme setting or a shop metafield), not hard-coded in several places. Start at 33. Member price shows "coming soon".
4. **Join pop-up on the product page:** opens when she clicks buy. Text: "Join the Divine Circle, free with your order until 10 January." A tick box, and the fields: name on the card, WhatsApp number (required), birthday month (optional), name on the Founding list (yes or no), a consent tick. Save the tick and details with the order (cart attributes or order note). Free shipping for members applies automatically when she ticks (use the method you recommended in step 1).
5. **Thank-you page:** an affirmation with a note. Show what she gets and her Pass the Glow code, and the line "Your place is reserved. Your card arrives within 24 hours." Leave the layout and card image as marked placeholders for my design.
6. **Pass the Glow:** prepare one personal code per customer and the €5 store credit process, with the €25 monthly cap checked by hand at first. Prepare a tracking-sheet template with these columns: Circle number, name on the card, email, WhatsApp, order # and date, source, personal code, friends referred, credits earned, credits used, credit used this month, birthday month, name on the Founding list, card sent (date), day-20–25 email sent, reordered. Do not issue any credit yet.
7. **Divine Circle as a subscription:** prepare a hidden plan, separate from the existing "Subscribe & Save 10%". Keep it switched off. It is switched on only when I confirm the member price. Tell me what you still need (billing rhythm, cancellation).
8. **Email texts, as draft templates in Klaviyo (not sent):** use the Klaviyo connector to create three draft email templates: (a) the Pass the Glow text for the order confirmation, (b) the digital welcome card text with a clearly marked placeholder for my card image, for every new order, and (c) the day-20–25 refill email with the Divine Circle invitation. Keep each short and warm, in La Divine's calm voice, with no health claims. Templates only: no flow, no send. If the order confirmation is sent by Shopify and not by Klaviyo (you checked this in step 1), also give me the text ready to paste into Shopify's order confirmation notification, and tell me where it goes. If the connector cannot create a template, give me the text in the chat instead.

## How to work with me

- Do one task at a time and show me a screenshot or a summary of each before the next.
- After the build is done on the unpublished copy, do **one mobile test** and report what you saw.
- At the end, give me a list: what you built, what is still a placeholder, what needs my decision, and what you did not touch.
- If anything in the PDF is unclear or conflicts with what you find in the store, ask me before you decide.
