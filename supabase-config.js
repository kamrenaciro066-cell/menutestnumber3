const SUPABASE_URL = 'https://vyprrahovtpzdjhrqzjz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_WeASCwnQ92wTsYfaqeFfDQ_kD2x60L4';
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51ToWojJHKBpSgssfGD1QiNrGjbRXLNbzHnbSGvq3eQljakJgvsOxB58GQSHRLQs7p95YoknbQQ6swU57dzKCNvPj00sxpOCpEL';
// One Stripe Payment Link per menu item (used when cart has a single matching item)
const STRIPE_PAYMENT_LINKS = {
  'flat-white': 'https://buy.stripe.com/test_9B6aEZ5Z882Odpe3Qr14400',
  'latte': 'https://buy.stripe.com/test_4gM8wRgDM2Iu3OEev514402',
};
// Fallback Pay online link for mixed carts or items without their own link
const STRIPE_PAYMENT_LINK = '';
// After payment, set this URL in Stripe Dashboard → Payment links → After payment → Redirect:
// http://127.0.0.1:5500/index.html?stripe_paid=1  (use your local server URL)
const STRIPE_PAYMENT_SUCCESS_URL = 'index.html?stripe_paid=1';
