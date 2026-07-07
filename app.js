const supabaseUrl = typeof SUPABASE_URL !== 'undefined' ? SUPABASE_URL : '';
const supabaseAnonKey = typeof SUPABASE_ANON_KEY !== 'undefined' ? SUPABASE_ANON_KEY : '';

const supabaseClient =
  supabaseAnonKey && typeof supabase !== 'undefined'
    ? supabase.createClient(supabaseUrl, supabaseAnonKey)
    : null;

const CONFIG = {
  name: 'The Corner Café',
  tagline: 'Fresh coffee & homemade food',
  logo: 'CC',
  theme: {
    bg: '#f2f0eb',
    surface: '#ffffff',
    text: '#1a2e28',
    textMuted: '#6b7c76',
    primary: '#264d3d',
    primaryLight: '#3d6b58',
    accent: '#b8e0d2',
    accentDark: '#7ec4ae',
    highlight: '#d4a574',
    highlightLight: '#f5e6d3',
    border: '#e0ddd6',
    shadow: '0 2px 12px rgba(38, 77, 61, 0.08)',
    overlay: 'rgba(26, 46, 40, 0.4)',
    radius: '12px',
    radiusSm: '8px',
    font: 'DM Sans',
    fontUrl: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap',
    logoRadius: '8px',
    sectionStyle: 'underline'
  },
  locations: ['Table 1', 'Table 2', 'Table 3', 'Table 4', 'Table 5', 'Table 6', 'Table 7', 'Counter'],
  defaultLocation: 'Table 4',
  categories: [
    { id: 'all', label: 'All' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'drinks', label: 'Drinks' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'sweets', label: 'Sweets' }
  ],
  menu: [
    {
      category: 'coffee',
      section: 'Coffee',
      items: [
        { id: 'flat-white', name: 'Flat White', desc: 'Double shot espresso with velvety steamed milk', price: 3.20, icon: '☕' },
        { id: 'latte', name: 'Latte', desc: 'Smooth espresso with steamed milk', price: 3.20, icon: '☕' },
        { id: 'cappuccino', name: 'Cappuccino', desc: 'Equal parts espresso, steamed milk & foam', price: 3.20, icon: '☕' },
        { id: 'americano', name: 'Americano', desc: 'Double shot espresso with hot water', price: 2.80, icon: '☕' },
        { id: 'espresso', name: 'Espresso', desc: 'Single shot of our house blend', price: 2.20, icon: '☕' }
      ]
    },
    {
      category: 'drinks',
      section: 'Drinks',
      items: [
        { id: 'orange-juice', name: 'Fresh Orange Juice', desc: 'Pressed to order, no added sugar', price: 4.15, icon: '🍊' },
        { id: 'english-breakfast', name: 'English Breakfast Tea', desc: 'Pot for one, served with milk', price: 2.50, icon: '🫖' },
        { id: 'hot-chocolate', name: 'Hot Chocolate', desc: 'Rich Belgian chocolate with whipped cream', price: 3.50, icon: '🍫' },
        { id: 'sparkling-water', name: 'Sparkling Water', desc: '330ml bottle', price: 2.00, icon: '💧' }
      ]
    },
    {
      category: 'breakfast',
      section: 'Breakfast & Brunch',
      items: [
        { id: 'avocado-toast', name: 'Avocado Toast', desc: 'Smashed avocado, chilli flakes & poached egg on sourdough', price: 8.50, icon: '🥑' },
        { id: 'full-english', name: 'Full English', desc: 'Eggs, bacon, sausage, beans, tomato & toast', price: 10.95, icon: '🍳' },
        { id: 'porridge', name: 'Porridge', desc: 'Oats with honey, banana & toasted seeds', price: 5.50, icon: '🥣' },
        { id: 'croissant', name: 'Butter Croissant', desc: 'Freshly baked, served warm', price: 2.80, icon: '🥐' }
      ]
    },
    {
      category: 'lunch',
      section: 'Lunch',
      items: [
        { id: 'club-sandwich', name: 'Club Sandwich', desc: 'Chicken, bacon, lettuce, tomato & mayo on toasted bread', price: 8.00, icon: '🥪' },
        { id: 'soup-day', name: 'Soup of the Day', desc: "Chef's daily special — ask your server", price: 5.30, icon: '🍲' },
        { id: 'quiche', name: 'Spinach & Feta Quiche', desc: 'Served with mixed leaf salad', price: 7.50, icon: '🥧' },
        { id: 'soup-cake-combo', name: 'Soup & Cake Combo', desc: 'Soup of the day with a slice of carrot cake', price: 9.45, icon: '🍽️' }
      ]
    },
    {
      category: 'sweets',
      section: 'Sweets & Treats',
      items: [
        { id: 'carrot-cake', name: 'Carrot Cake', desc: 'Homemade with cream cheese frosting', price: 4.15, icon: '🍰' },
        { id: 'brownie', name: 'Chocolate Brownie', desc: 'Rich, fudgy & served warm', price: 4.15, icon: '🍫' },
        { id: 'lemon-drizzle', name: 'Lemon Drizzle Cake', desc: 'Light sponge with citrus glaze', price: 4.15, icon: '🍋' },
        { id: 'cookie', name: 'Chocolate Chip Cookie', desc: 'Baked fresh every morning', price: 2.50, icon: '🍪' }
      ]
    }
  ]
};

let MENU = [];
const cart = {};
let nextLineId = 1;
let orderCounter = 47;
let activeCategory = 'all';
let currentLocation = CONFIG.defaultLocation;

const menuEl = document.getElementById('menu');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartPanel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartLocation = document.getElementById('cartLocation');
const tableDisplay = document.getElementById('tableDisplay');
const payOnline = document.getElementById('payOnline');
const payOnlineLabel = document.getElementById('payOnlineLabel');
const payOnlineBadge = document.getElementById('payOnlineBadge');
const payCounter = document.getElementById('payCounter');
const tableModal = document.getElementById('tableModal');
const tableTitle = document.getElementById('tableTitle');
const tableBack = document.getElementById('tableBack');
const closeTable = document.getElementById('closeTable');
const tableTotal = document.getElementById('tableTotal');
const checkoutPanel = document.getElementById('checkoutPanel');
const walletSection = document.getElementById('walletSection');
const applePayBtn = document.getElementById('applePayBtn');
const googlePayBtn = document.getElementById('googlePayBtn');
const walletNote = document.getElementById('walletNote');
const cardForm = document.getElementById('cardForm');
const cardNameInput = document.getElementById('cardName');
const cardTypeRow = document.getElementById('cardTypeRow');
const cardError = document.getElementById('cardError');
const payCardBtn = document.getElementById('payCardBtn');
const payCardAmount = document.getElementById('payCardAmount');
const stripeSetupNote = document.getElementById('stripeSetupNote');
const stripePaymentLoading = document.getElementById('stripePaymentLoading');
const counterModal = document.getElementById('counterModal');
const counterBack = document.getElementById('counterBack');
const closeCounter = document.getElementById('closeCounter');
const counterTotal = document.getElementById('counterTotal');
const counterLocation = document.getElementById('counterLocation');
const counterItems = document.getElementById('counterItems');
const confirmCounterBtn = document.getElementById('confirmCounterBtn');
const confirmCounterAmount = document.getElementById('confirmCounterAmount');
const orderSuccessModal = document.getElementById('orderSuccessModal');
const successEyebrow = document.getElementById('successEyebrow');
const successOrderNumber = document.getElementById('successOrderNumber');
const successHint = document.getElementById('successHint');
const successLocation = document.getElementById('successLocation');
const successTotal = document.getElementById('successTotal');
const orderSuccessDone = document.getElementById('orderSuccessDone');
const toast = document.getElementById('toast');
const categories = document.getElementById('categories');
const app = document.getElementById('app');

let stripeSdkPromise = null;
let stripeInstance = null;
let stripeElements = null;
let stripeCardNumberElement = null;
let stripeCardExpiryElement = null;
let stripeCardCvcElement = null;
let stripePaymentRequest = null;
let activeStripePaymentIntentId = null;
let activeStripeClientSecret = null;
let selectedCardBrand = 'visa';

const STRIPE_FIELD_STYLE = {
  base: {
    fontFamily: 'DM Sans, system-ui, sans-serif',
    fontSize: '15px',
    color: '#1a2e28',
    '::placeholder': { color: '#6b7c76' },
  },
  invalid: { color: '#c0392b' },
};

const CARD_BRAND_MAP = {
  visa: 'visa',
  mastercard: 'mastercard',
  amex: 'amex',
  maestro: 'maestro',
  discover: 'maestro',
  diners: 'maestro',
  jcb: 'maestro',
  unionpay: 'maestro',
};

const PENDING_ORDER_KEY = 'tapflow_pending_order';
const STRIPE_CHECKOUT_FLAG = 'tapflow_awaiting_stripe_payment';
const STRIPE_KITCHEN_SENT_KEY = 'tapflow_kitchen_sent';

function loadStripeSdk() {
  if (window.Stripe) return Promise.resolve();
  if (stripeSdkPromise) return stripeSdkPromise;

  stripeSdkPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load Stripe.'));
    document.head.appendChild(script);
  });

  return stripeSdkPromise;
}

function clearCardMountTargets() {
  ['cardNumberMount', 'cardExpiryMount', 'cardCvcMount'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
}

function getPaymentSheet() {
  return tableModal?.querySelector('.payment-sheet');
}

function enableCheckoutSheet() {
  const sheet = getPaymentSheet();
  if (!sheet) return;
  sheet.style.transform = 'none';
  sheet.classList.add('checkout-ready');
}

function resetCheckoutSheet() {
  const sheet = getPaymentSheet();
  if (!sheet) return;
  sheet.classList.remove('checkout-ready');
  sheet.style.transform = '';
}

function unmountStripeElements() {
  if (stripeCardNumberElement) {
    stripeCardNumberElement.unmount();
    stripeCardNumberElement = null;
  }
  if (stripeCardExpiryElement) {
    stripeCardExpiryElement.unmount();
    stripeCardExpiryElement = null;
  }
  if (stripeCardCvcElement) {
    stripeCardCvcElement.unmount();
    stripeCardCvcElement = null;
  }

  stripeElements = null;
  stripePaymentRequest = null;
  activeStripePaymentIntentId = null;
  activeStripeClientSecret = null;
  clearCardMountTargets();
}

function unmountStripePaymentForm() {
  unmountStripeElements();
  if (cardForm) cardForm.reset();
  clearCardError();
  setStripePaymentLoading(false);
  if (payCardBtn) payCardBtn.disabled = false;
}

function resetCheckoutPanel() {
  if (checkoutPanel) checkoutPanel.classList.add('hidden');
  if (stripeSetupNote) stripeSetupNote.hidden = true;
  if (walletNote) walletNote.textContent = 'Your device wallet is ready for checkout.';
}

function clearCardError() {
  if (!cardError) return;
  cardError.textContent = '';
  cardError.classList.add('hidden');
}

function showCardError(message) {
  if (!cardError) return;
  cardError.textContent = message;
  cardError.classList.remove('hidden');
}

function setActiveCardType(brand) {
  selectedCardBrand = brand;
  if (!cardTypeRow) return;
  cardTypeRow.querySelectorAll('.card-type-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.brand === brand);
  });
}

function showCheckoutPanel() {
  setStripePaymentLoading(false);
  if (stripeSetupNote) stripeSetupNote.hidden = true;
  if (checkoutPanel) checkoutPanel.classList.remove('hidden');
}

function prepareCheckoutUI() {
  const total = formatPrice(getTotalPrice());
  if (tableTotal) tableTotal.textContent = total;
  if (payCardAmount) payCardAmount.textContent = total;
  if (checkoutPanel) checkoutPanel.classList.remove('hidden');
  if (walletSection) walletSection.hidden = false;
  if (applePayBtn) applePayBtn.hidden = false;
  if (googlePayBtn) googlePayBtn.hidden = false;
}

function setCardPayButtonProcessing(isProcessing) {
  if (!payCardBtn) return;
  payCardBtn.disabled = isProcessing;
  const label = payCardBtn.querySelector('.pay-label');
  if (label) label.textContent = isProcessing ? 'Processing…' : 'Pay with card';
}

function savePendingOrder() {
  sessionStorage.setItem(PENDING_ORDER_KEY, JSON.stringify({
    location: getLocationLabel(),
    tableNumber: parseTableNumber(getLocationLabel()),
    items: formatOrderItems(),
    totalPrice: getTotalPrice(),
  }));
}

function resolveStripePaymentLink() {
  const itemLinks = typeof STRIPE_PAYMENT_LINKS === 'object' ? STRIPE_PAYMENT_LINKS : {};
  const lines = getCartLines();

  if (lines.length === 1 && itemLinks[lines[0].id]) {
    return itemLinks[lines[0].id];
  }

  return (typeof STRIPE_PAYMENT_LINK !== 'undefined' ? STRIPE_PAYMENT_LINK : '') || '';
}

function usesStripePaymentLink() {
  const itemLinks = typeof STRIPE_PAYMENT_LINKS === 'object' ? STRIPE_PAYMENT_LINKS : {};
  return Boolean(typeof STRIPE_PAYMENT_LINK !== 'undefined' && STRIPE_PAYMENT_LINK) || Object.keys(itemLinks).length > 0;
}

function getStripePaymentLinkUrl() {
  const base = resolveStripePaymentLink();
  if (!base) return '';
  const url = new URL(base);
  url.searchParams.set('client_reference_id', getLocationLabel());
  return url.toString();
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function startPaymentLinkCheckout() {
  if (getTotalItems() === 0) return;

  const paymentUrl = getStripePaymentLinkUrl();
  if (!paymentUrl) {
    const lines = getCartLines();
    const message = lines.length === 1
      ? `No Stripe link for ${lines[0].name} yet. Add it in supabase-config.js or use Pay at counter.`
      : 'No Stripe link for this order yet. Pay for one linked item at a time, or use Pay at counter.';
    showToast(message, 4000);
    return;
  }

  const location = getLocationLabel();
  const tableNumber = parseTableNumber(location);
  const items = formatOrderItems();
  const totalPrice = getTotalPrice();

  payOnline.disabled = true;
  payCounter.disabled = true;

  savePendingOrder();
  sessionStorage.setItem(STRIPE_CHECKOUT_FLAG, '1');
  sessionStorage.removeItem(STRIPE_KITCHEN_SENT_KEY);

  let kitchenSent = false;
  try {
    await submitOrder(tableNumber, items, totalPrice, 'Stripe');
    sessionStorage.setItem(STRIPE_KITCHEN_SENT_KEY, '1');
    kitchenSent = true;
  } catch (err) {
    console.warn('Kitchen send before Stripe failed, will retry after payment:', err);
  }

  Object.keys(cart).forEach(k => delete cart[k]);
  updateCartUI();
  closeCartPanel();

  showToast(
    kitchenSent
      ? 'Order sent to kitchen — opening secure payment…'
      : 'Complete payment on Stripe — your order will reach the kitchen after payment.',
    2500
  );
  await wait(500);
  window.location.assign(paymentUrl);
}

function cleanStripePaymentLinkParams() {
  const url = new URL(window.location.href);
  url.searchParams.delete('session_id');
  url.searchParams.delete('stripe_paid');
  history.replaceState({}, '', url.href);
}

async function handleStripePaymentLinkReturn() {
  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get('session_id');
  const stripePaid = params.get('stripe_paid') === '1';

  if (!sessionId && !stripePaid) return;

  if (sessionStorage.getItem(STRIPE_KITCHEN_SENT_KEY) === '1') {
    clearPendingOrder();
    sessionStorage.removeItem(STRIPE_CHECKOUT_FLAG);
    cleanStripePaymentLinkParams();
    showToast('Payment complete — your order is already in the kitchen.', 4000);
    return;
  }

  const pendingRaw = sessionStorage.getItem(PENDING_ORDER_KEY);
  if (!pendingRaw) {
    showToast('Payment received but order details were lost. Please ask staff.', 6000);
    cleanStripePaymentLinkParams();
    return;
  }

  const pending = JSON.parse(pendingRaw);
  const dedupeKey = sessionId || 'stripe-paid';
  const submittedKey = `tapflow_stripe_submitted_${dedupeKey}`;
  if (sessionStorage.getItem(submittedKey)) {
    cleanStripePaymentLinkParams();
    return;
  }

  try {
    const orderNum = await submitOrder(
      pending.tableNumber,
      pending.items,
      pending.totalPrice,
      'Stripe'
    );
    sessionStorage.setItem(submittedKey, '1');
    sessionStorage.setItem(STRIPE_KITCHEN_SENT_KEY, '1');
    sessionStorage.removeItem(STRIPE_CHECKOUT_FLAG);
    clearPendingOrder();
    cleanStripePaymentLinkParams();
    showOrderSuccess({
      orderNum,
      location: pending.location,
      totalPrice: pending.totalPrice,
      paymentMethod: 'Stripe',
    });
  } catch (err) {
    console.error(err);
    showToast('Payment received but the order could not reach the kitchen. Please ask staff.', 6000);
  }
}

function handlePayOnlineClick() {
  if (resolveStripePaymentLink()) {
    startPaymentLinkCheckout();
    return;
  }
  openTableModal();
}

function clearPendingOrder() {
  sessionStorage.removeItem(PENDING_ORDER_KEY);
}

function cleanStripeUrlParams() {
  const url = new URL(window.location.href);
  url.searchParams.delete('payment_intent');
  url.searchParams.delete('payment_intent_client_secret');
  url.searchParams.delete('redirect_status');
  history.replaceState({}, '', url);
}

function setStripePaymentLoading(isLoading) {
  if (stripePaymentLoading) stripePaymentLoading.hidden = !isLoading;
}

function showStripeSetupError(message) {
  setStripePaymentLoading(false);
  if (checkoutPanel) checkoutPanel.classList.remove('hidden');
  if (stripeSetupNote) {
    stripeSetupNote.textContent = message;
    stripeSetupNote.hidden = false;
  }
}

async function createStripePaymentIntent() {
  if (!supabaseClient) {
    throw new Error('Supabase is not configured.');
  }

  const checkoutReference = `tapflow-${Date.now()}`;
  const { data, error } = await supabaseClient.functions.invoke('create-stripe-payment-intent', {
    body: {
      amount: getTotalPrice(),
      description: `${CONFIG.name} · ${getLocationLabel()}`,
      checkoutReference,
    },
  });

  if (error) {
    const status = error.context?.status;
    const message = error.message || '';
    if (
      status === 404 ||
      message.includes('Edge Function') ||
      message.includes('Failed to send a request')
    ) {
      throw new Error(
        'Online payments are not connected yet. Deploy the payment server in Supabase once (see stripe-setup.txt — no coding needed). Pay at counter still works.'
      );
    }
    throw new Error(message || 'Could not start payment.');
  }

  if (data?.error) throw new Error(data.error);
  if (!data?.clientSecret) throw new Error('Stripe payment could not be started.');

  activeStripePaymentIntentId = data.paymentIntentId;
  activeStripeClientSecret = data.clientSecret;
  return data.clientSecret;
}

function getStripeReturnUrl() {
  const returnUrl = new URL(window.location.href);
  returnUrl.searchParams.delete('payment_intent');
  returnUrl.searchParams.delete('payment_intent_client_secret');
  returnUrl.searchParams.delete('redirect_status');
  return returnUrl.toString();
}

async function verifyStripePayment(paymentIntentId) {
  const { data, error } = await supabaseClient.functions.invoke('verify-stripe-payment', {
    body: { paymentIntentId },
  });

  if (error) throw error;
  if (data?.error) throw new Error(data.error);
  return Boolean(data?.paid);
}

function setStripePayButtonProcessing(isProcessing) {
  setCardPayButtonProcessing(isProcessing);
  if (applePayBtn) applePayBtn.disabled = isProcessing;
  if (googlePayBtn) googlePayBtn.disabled = isProcessing;
}

async function setupWalletPayments() {
  if (!stripeInstance) return;

  stripePaymentRequest = stripeInstance.paymentRequest({
    country: 'GB',
    currency: 'gbp',
    total: {
      label: CONFIG.name,
      amount: Math.round(getTotalPrice() * 100),
    },
    requestPayerName: false,
    requestPayerEmail: false,
  });

  stripePaymentRequest.on('paymentmethod', async (event) => {
    savePendingOrder();
    setStripePayButtonProcessing(true);

    try {
      await ensureStripePaymentIntent();
    } catch (err) {
      event.complete('fail');
      showToast(err.message || 'Online payments are not connected yet.', 5000);
      setStripePayButtonProcessing(false);
      return;
    }

    const { error, paymentIntent } = await stripeInstance.confirmCardPayment(
      activeStripeClientSecret,
      { payment_method: event.paymentMethod.id },
      { handleActions: false }
    );

    if (error) {
      event.complete('fail');
      showToast(error.message || 'Wallet payment failed.', 4000);
      setStripePayButtonProcessing(false);
      return;
    }

    if (paymentIntent.status === 'requires_action') {
      const { error: actionError, paymentIntent: confirmedIntent } = await stripeInstance.confirmCardPayment(
        activeStripeClientSecret
      );

      if (actionError) {
        event.complete('fail');
        showToast(actionError.message || 'Wallet payment failed.', 4000);
        setStripePayButtonProcessing(false);
        return;
      }

      event.complete('success');
      await finalizeStripePayment(confirmedIntent.id);
      return;
    }

    event.complete('success');
    await finalizeStripePayment(paymentIntent.id);
  });

  const canMakePayment = await stripePaymentRequest.canMakePayment();

  if (canMakePayment?.applePay || canMakePayment?.googlePay) {
    if (walletNote) walletNote.textContent = 'Your device wallet is ready for checkout.';
  } else if (walletNote) {
    walletNote.textContent = 'Wallet pay opens on supported iPhones and Android phones. Use your card below on this device.';
  }
}

async function ensureStripePaymentIntent() {
  if (activeStripeClientSecret) return activeStripeClientSecret;

  await createStripePaymentIntent();
  if (stripePaymentRequest) {
    await stripePaymentRequest.update({
      total: {
        label: CONFIG.name,
        amount: Math.round(getTotalPrice() * 100),
      },
    });
  }

  return activeStripeClientSecret;
}

function setupCardElements() {
  if (!stripeInstance) return;

  clearCardMountTargets();
  stripeElements = stripeInstance.elements();

  stripeCardNumberElement = stripeElements.create('cardNumber', {
    style: STRIPE_FIELD_STYLE,
    placeholder: '1234 5678 9012 3456',
    showIcon: false,
  });
  stripeCardExpiryElement = stripeElements.create('cardExpiry', {
    style: STRIPE_FIELD_STYLE,
    placeholder: 'MM / YY',
  });
  stripeCardCvcElement = stripeElements.create('cardCvc', {
    style: STRIPE_FIELD_STYLE,
    placeholder: '123',
  });

  const numberMount = document.getElementById('cardNumberMount');
  const expiryMount = document.getElementById('cardExpiryMount');
  const cvcMount = document.getElementById('cardCvcMount');

  if (!numberMount || !expiryMount || !cvcMount) {
    throw new Error('Card fields could not be mounted.');
  }

  stripeCardNumberElement.mount(numberMount);
  stripeCardExpiryElement.mount(expiryMount);
  stripeCardCvcElement.mount(cvcMount);

  stripeCardNumberElement.on('change', (event) => {
    if (event.brand && event.brand !== 'unknown') {
      setActiveCardType(CARD_BRAND_MAP[event.brand] || 'visa');
    }
    if (event.error) {
      showCardError(event.error.message);
    } else {
      clearCardError();
    }
  });

  stripeCardExpiryElement.on('change', (event) => {
    if (event.error) showCardError(event.error.message);
    else clearCardError();
  });

  stripeCardCvcElement.on('change', (event) => {
    if (event.error) showCardError(event.error.message);
    else clearCardError();
  });

  const numberWrap = numberMount.parentElement;
  const expiryWrap = expiryMount.parentElement;
  const cvcWrap = cvcMount.parentElement;

  if (numberWrap) numberWrap.onclick = () => stripeCardNumberElement.focus();
  if (expiryWrap) expiryWrap.onclick = () => stripeCardExpiryElement.focus();
  if (cvcWrap) cvcWrap.onclick = () => stripeCardCvcElement.focus();
}

async function mountStripePaymentForm() {
  unmountStripeElements();
  setStripePaymentLoading(true);
  if (stripeSetupNote) stripeSetupNote.hidden = true;
  prepareCheckoutUI();

  if (!STRIPE_PUBLISHABLE_KEY) {
    showStripeSetupError('Add your Stripe publishable key in supabase-config.js. See stripe-setup.txt.');
    return;
  }

  try {
    await loadStripeSdk();
    stripeInstance = window.Stripe(STRIPE_PUBLISHABLE_KEY);
    setupCardElements();
    await setupWalletPayments();

    try {
      await ensureStripePaymentIntent();
    } catch (backendErr) {
      console.warn('Payment server not ready:', backendErr);
      showStripeSetupError(
        backendErr.message || 'Online payments are not connected yet. You can still review checkout below, or use Pay at counter.'
      );
    }

    setStripePaymentLoading(false);
  } catch (err) {
    console.error(err);
    showStripeSetupError(err.message || 'Could not load checkout. Refresh and try again.');
  }
}

async function handleWalletPayClick() {
  try {
    await ensureStripePaymentIntent();
  } catch (err) {
    showToast(err.message || 'Online payments are not connected yet.', 5000);
    return;
  }

  if (!stripePaymentRequest) {
    showToast('Wallet payment is not available on this device. Use your card below.', 4000);
    return;
  }

  try {
    await stripePaymentRequest.show();
  } catch (err) {
    if (err?.name !== 'AbortError') {
      showToast('Could not open wallet payment.', 4000);
    }
  }
}

async function handleCardFormSubmit(event) {
  event.preventDefault();
  clearCardError();

  if (!stripeInstance || !stripeCardNumberElement) {
    showCardError('Payment form is still loading. Please wait a moment.');
    return;
  }

  const name = cardNameInput?.value.trim();
  if (!name) {
    showCardError('Enter the name on your card.');
    return;
  }

  try {
    await ensureStripePaymentIntent();
  } catch (err) {
    showCardError(err.message || 'Online payments are not connected yet.');
    return;
  }

  savePendingOrder();
  setCardPayButtonProcessing(true);

  const { error, paymentIntent } = await stripeInstance.confirmCardPayment(
    activeStripeClientSecret,
    {
      payment_method: {
        card: stripeCardNumberElement,
        billing_details: { name },
      },
    }
  );

  if (error) {
    showCardError(error.message || 'Payment failed. Please try again.');
    setCardPayButtonProcessing(false);
    return;
  }

  await finalizeStripePayment(paymentIntent?.id || activeStripePaymentIntentId);
}

async function finalizeStripePayment(paymentIntentId) {
  if (!paymentIntentId) {
    showToast('Payment could not be confirmed. Please try again.', 4000);
    setStripePayButtonProcessing(false);
    return;
  }

  try {
    const paid = await verifyStripePayment(paymentIntentId);
    if (!paid) {
      showToast('Payment is still processing. Please wait a moment and try again.', 4000);
      setStripePayButtonProcessing(false);
      return;
    }

    await completeStripeOrder();
  } catch (err) {
    console.error(err);
    showToast('Payment may have succeeded but we could not verify it. Please ask staff.', 5000);
    setStripePayButtonProcessing(false);
  }
}

async function completeStripeOrder(pending) {
  const location = pending?.location ?? getLocationLabel();
  const tableNumber = pending?.tableNumber ?? parseTableNumber(location);
  const items = pending?.items ?? formatOrderItems();
  const totalPrice = pending?.totalPrice ?? getTotalPrice();

  payOnline.disabled = true;
  payCounter.disabled = true;

  try {
    const orderNum = await submitOrder(tableNumber, items, totalPrice, 'Stripe');

    Object.keys(cart).forEach(k => delete cart[k]);
    updateCartUI();
    clearPendingOrder();

    unmountStripePaymentForm();
    closeTableModal();
    cartPanel.classList.remove('open');
    showOrderSuccess({
      orderNum,
      location,
      totalPrice,
      paymentMethod: 'Stripe',
    });
  } catch (err) {
    console.error(err);
    showToast('Payment received but the order could not be sent. Show staff your receipt.', 5000);
    payOnline.disabled = getTotalItems() === 0;
    payCounter.disabled = getTotalItems() === 0;
    setCardPayButtonProcessing(false);
  }
}

async function handleStripeReturn() {
  const params = new URLSearchParams(window.location.search);
  const paymentIntentId = params.get('payment_intent');
  const redirectStatus = params.get('redirect_status');

  if (!paymentIntentId || redirectStatus !== 'succeeded') return;

  const pendingRaw = sessionStorage.getItem(PENDING_ORDER_KEY);
  cleanStripeUrlParams();

  try {
    const paid = await verifyStripePayment(paymentIntentId);
    if (!paid) {
      showToast('Payment is still processing. Please wait a moment.', 4000);
      return;
    }

    const pending = pendingRaw ? JSON.parse(pendingRaw) : null;
    if (!pending) {
      showToast('Payment received. Your order may not have reached the kitchen — please ask staff.', 6000);
      return;
    }

    await completeStripeOrder(pending);
  } catch (err) {
    console.error(err);
    showToast('Payment received but the order could not be sent. Please ask staff.', 5000);
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  const vars = {
    '--bg': theme.bg,
    '--surface': theme.surface,
    '--text': theme.text,
    '--text-muted': theme.textMuted,
    '--green': theme.primary,
    '--green-light': theme.primaryLight,
    '--mint': theme.accent,
    '--mint-dark': theme.accentDark,
    '--orange': theme.highlight,
    '--orange-light': theme.highlightLight,
    '--border': theme.border,
    '--shadow': theme.shadow,
    '--radius': theme.radius,
    '--radius-sm': theme.radiusSm,
    '--overlay': theme.overlay,
    '--logo-radius': theme.logoRadius
  };

  Object.entries(vars).forEach(([key, value]) => root.style.setProperty(key, value));

  document.getElementById('fontLink').href = theme.fontUrl;
  document.body.style.fontFamily = `'${theme.fontBody || theme.font}', system-ui, sans-serif`;
  document.querySelector('.brand-text h1').style.fontFamily = `'${theme.font}', serif, system-ui, sans-serif`;

  app.className = 'app';
  if (theme.sectionStyle) {
    app.dataset.sectionStyle = theme.sectionStyle;
  }
}

function resolveLocationFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const locationParam = params.get('location') ?? params.get('loc');
  const tableParam = params.get('table') ?? params.get('t');

  if (locationParam && CONFIG.locations.includes(locationParam)) {
    return locationParam;
  }

  if (tableParam) {
    if (/^counter$/i.test(tableParam.trim())) {
      return 'Counter';
    }

    const num = tableParam.replace(/\D/g, '');
    if (num) {
      const byNumber = CONFIG.locations.find(loc => {
        const match = loc.match(/\d+/);
        return match && match[0] === num;
      });
      if (byNumber) return byNumber;
    }

    const asLabel = tableParam.trim();
    if (CONFIG.locations.includes(asLabel)) return asLabel;
  }

  return CONFIG.defaultLocation;
}

function initApp() {
  MENU = CONFIG.menu;
  currentLocation = resolveLocationFromUrl();
  document.title = CONFIG.name + ' — Menu';
  document.getElementById('logo').textContent = CONFIG.logo;
  document.getElementById('restaurantName').textContent = CONFIG.name;
  document.getElementById('tagline').textContent = CONFIG.tagline;

  applyTheme(CONFIG.theme);

  if (tableDisplay) tableDisplay.textContent = currentLocation;

  categories.innerHTML = CONFIG.categories.map((cat, i) => {
    const active = i === 0 ? ' active' : '';
    return `<button class="cat-btn${active}" data-cat="${cat.id}">${cat.label}</button>`;
  }).join('');

  activeCategory = CONFIG.categories[0].id;
  cartLocation.textContent = currentLocation;
  renderMenu();
  updateCartUI();
  handleStripeReturn();
  handleStripePaymentLinkReturn();

  if (supabaseClient) {
    ensureOrdersChannelReady(supabaseClient).catch(err => {
      console.warn('Kitchen channel pre-connect failed:', err);
    });
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getCartLines() {
  return Object.values(cart);
}

function findCartLine(itemId, note) {
  const normalizedNote = note.trim();
  return getCartLines().find(line => line.id === itemId && (line.note || '') === normalizedNote);
}

function formatOrderItemLine(item) {
  const notePart = item.note ? ` (${item.note})` : '';
  return `${item.qty}x ${item.name}${notePart}`;
}

function formatPrice(amount) {
  return '£' + amount.toFixed(2);
}

function getTotalItems() {
  return Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
}

function getTotalPrice() {
  return Object.values(cart).reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderMenu() {
  menuEl.innerHTML = '';

  MENU.forEach(section => {
    if (activeCategory !== 'all' && section.category !== activeCategory) return;

    const sectionEl = document.createElement('div');
    sectionEl.className = 'menu-section';
    sectionEl.innerHTML = `<h2 class="section-title">${section.section}</h2>`;

    section.items.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.className = 'menu-item';
      itemEl.innerHTML = `
        <div class="item-icon">${item.icon}</div>
        <div class="item-details">
          <div class="item-name">${item.name}</div>
          <div class="item-desc">${item.desc}</div>
          <div class="item-footer">
            <span class="item-price">${formatPrice(item.price)}</span>
            <button class="add-btn" data-id="${item.id}">Add</button>
          </div>
        </div>
      `;
      sectionEl.appendChild(itemEl);
    });

    menuEl.appendChild(sectionEl);
  });

  menuEl.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.id));
  });
}

function findItem(id) {
  for (const section of MENU) {
    const item = section.items.find(i => i.id === id);
    if (item) return item;
  }
  return null;
}

function addToCart(id) {
  const item = findItem(id);
  if (!item) return;

  const existing = findCartLine(id, '');
  if (existing) {
    existing.qty++;
  } else {
    const lineId = `line-${nextLineId++}`;
    cart[lineId] = {
      lineId,
      id: item.id,
      name: item.name,
      price: item.price,
      icon: item.icon,
      qty: 1,
      note: '',
    };
  }

  updateCartUI();
  showToast(`${item.name} added`);
}

function updateLineNote(lineId, note) {
  const line = cart[lineId];
  if (!line) return;

  const trimmed = note.trim();
  if (trimmed === (line.note || '')) return;

  const duplicate = getCartLines().find(
    entry => entry.lineId !== lineId && entry.id === line.id && (entry.note || '') === trimmed
  );

  if (duplicate && trimmed) {
    duplicate.qty += line.qty;
    delete cart[lineId];
  } else {
    line.note = trimmed;
  }

  updateCartUI();
}

function updateQty(lineId, delta) {
  if (!cart[lineId]) return;
  cart[lineId].qty += delta;
  if (cart[lineId].qty <= 0) delete cart[lineId];
  updateCartUI();
}

function updateCartUI() {
  const total = getTotalItems();
  cartCount.textContent = total;
  cartCount.dataset.count = total;

  const price = getTotalPrice();
  cartTotal.textContent = formatPrice(price);

  const hasItems = total > 0;

  payOnline.disabled = !hasItems;
  payOnline.hidden = false;
  payCounter.disabled = !hasItems;

  if (payOnlineLabel && payOnlineBadge) {
    if (resolveStripePaymentLink()) {
      payOnlineLabel.textContent = currentLocation === 'Counter' ? 'Pay online now' : 'Pay online';
      payOnlineBadge.textContent = 'Continue to secure Stripe checkout';
    } else if (currentLocation === 'Counter') {
      payOnlineLabel.textContent = 'Pay online now';
      payOnlineBadge.textContent = 'Card, Apple Pay, or Google Pay · collect at counter';
    } else {
      payOnlineLabel.textContent = 'Pay online';
      payOnlineBadge.textContent = 'Card, Apple Pay, or Google Pay · delivered to your table';
    }
  }

  if (!hasItems) {
    cartItems.innerHTML = '<li class="cart-empty">Your cart is empty</li>';
    return;
  }

  cartItems.innerHTML = '';
  getCartLines().forEach(item => {
    const li = document.createElement('li');
    li.className = 'cart-line';
    li.innerHTML = `
      <div class="cart-line-main">
        <div class="cart-line-info">
          <div class="cart-line-name">${escapeHtml(item.name)}</div>
          <div class="cart-line-price">${formatPrice(item.price)} each</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-line-id="${item.lineId}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" type="button" data-line-id="${item.lineId}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <label class="cart-note-label">
        <span class="visually-hidden">Note for ${escapeHtml(item.name)}</span>
        <input
          class="cart-note-input"
          type="text"
          maxlength="120"
          placeholder="Add a note (e.g. no lettuce)"
          value="${escapeHtml(item.note || '')}"
          data-line-id="${item.lineId}"
        >
      </label>
    `;
    cartItems.appendChild(li);
  });

  cartItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQty(btn.dataset.lineId, parseInt(btn.dataset.delta, 10));
    });
  });

  cartItems.querySelectorAll('.cart-note-input').forEach(input => {
    input.addEventListener('change', () => {
      updateLineNote(input.dataset.lineId, input.value);
    });
  });
}

function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartPanel() {
  closeTableModal();
  closeCounterModal();
  closeOrderSuccess();
  cartPanel.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartLinesHtml() {
  return getCartLines().map(item => {
    const noteHtml = item.note
      ? `<div class="cart-line-note-display">${escapeHtml(item.note)}</div>`
      : '';

    return `
      <li class="cart-line cart-line-summary">
        <div class="cart-line-main">
          <div class="cart-line-info">
            <div class="cart-line-name">${item.qty}x ${escapeHtml(item.name)}</div>
            ${noteHtml}
            <div class="cart-line-price">${formatPrice(item.price)} each</div>
          </div>
          <div class="cart-line-price">${formatPrice(item.price * item.qty)}</div>
        </div>
      </li>
    `;
  }).join('');
}

let checkoutMountStarted = false;

function beginCheckoutMount() {
  if (checkoutMountStarted) return;
  checkoutMountStarted = true;
  enableCheckoutSheet();
  mountStripePaymentForm();
}

function openTableModal() {
  if (getTotalItems() === 0) return;

  const location = getLocationLabel();
  checkoutMountStarted = false;

  if (tableTitle) tableTitle.textContent = 'Secure checkout';
  cartLocation.textContent = location;

  prepareCheckoutUI();
  setStripePaymentLoading(true);
  if (stripeSetupNote) stripeSetupNote.hidden = true;

  cartPanel.classList.remove('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  tableModal.classList.add('open');
  tableModal.setAttribute('aria-hidden', 'false');

  const sheet = getPaymentSheet();
  if (!sheet) {
    beginCheckoutMount();
    return;
  }

  const onTransitionEnd = (event) => {
    if (event.target !== sheet || event.propertyName !== 'transform') return;
    sheet.removeEventListener('transitionend', onTransitionEnd);
    beginCheckoutMount();
  };

  sheet.addEventListener('transitionend', onTransitionEnd);
  setTimeout(beginCheckoutMount, 350);
}

function closeTableModal() {
  unmountStripePaymentForm();
  resetCheckoutPanel();
  resetCheckoutSheet();
  checkoutMountStarted = false;
  tableModal.classList.remove('open');
  tableModal.setAttribute('aria-hidden', 'true');

  if (getTotalItems() > 0) {
    cartPanel.classList.add('open');
  } else {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function openCounterModal() {
  if (getTotalItems() === 0) return;

  const total = formatPrice(getTotalPrice());
  const location = getLocationLabel();

  counterTotal.textContent = total;
  confirmCounterAmount.textContent = total;
  counterLocation.textContent = location;
  counterItems.innerHTML = renderCartLinesHtml();

  cartLocation.textContent = location;
  confirmCounterBtn.disabled = false;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  counterModal.classList.add('open');
  counterModal.setAttribute('aria-hidden', 'false');
}

function closeCounterModal() {
  counterModal.classList.remove('open');
  counterModal.setAttribute('aria-hidden', 'true');
}

function showOrderSuccess({ orderNum, location, totalPrice, paymentMethod }) {
  successOrderNumber.textContent = `#${orderNum}`;
  successLocation.textContent = location;
  successTotal.textContent = formatPrice(totalPrice);

  if (paymentMethod === 'Stripe') {
    successEyebrow.textContent = 'Payment received';
    successHint.textContent = 'Your order is with the kitchen and being prepared now.';
  } else if (paymentMethod === 'Pay at table') {
    successEyebrow.textContent = 'Order sent to kitchen';
    successHint.textContent = 'Pay with contactless or cash when your order arrives at the table.';
  } else {
    successEyebrow.textContent = 'Order sent to kitchen';
    successHint.textContent = 'Show this number at the counter — pay with contactless, card, or cash.';
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  orderSuccessModal.classList.add('open');
  orderSuccessModal.setAttribute('aria-hidden', 'false');
}

function closeOrderSuccess() {
  orderSuccessModal.classList.remove('open');
  orderSuccessModal.setAttribute('aria-hidden', 'true');
}

function getLocationLabel() {
  return currentLocation;
}

function parseTableNumber(locationLabel) {
  const match = locationLabel.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

function formatOrderItems() {
  return getCartLines().map(formatOrderItemLine).join('\n');
}

async function sendOrderToKitchen(order) {
  try {
    await broadcastOrder(supabaseClient, order);
  } catch (firstErr) {
    await wait(250);
    await broadcastOrder(supabaseClient, order);
  }
}

async function submitOrder(tableNumber, items, totalPrice, paymentMethod) {
  if (!supabaseClient) {
    throw new Error('Supabase is not configured.');
  }

  orderCounter++;
  const orderNum = String(orderCounter).padStart(3, '0');
  const order = {
    order_num: orderNum,
    table_number: tableNumber,
    items,
    total_price: totalPrice,
    status: 'Pending',
    payment_method: paymentMethod,
    created_at: new Date().toISOString(),
  };

  const { data, error } = await supabaseClient
    .from('orders')
    .insert({
      table_number: tableNumber,
      items,
      total_price: totalPrice,
      status: 'Pending',
    })
    .select('id')
    .single();

  if (!error && data) {
    order.id = data.id;
  } else {
    console.warn('Database save failed, sending via live broadcast:', error);
    order.id = `live-${Date.now()}`;
    order.localOnly = true;
  }

  try {
    await sendOrderToKitchen(order);
  } catch (broadcastErr) {
    if (order.localOnly) throw broadcastErr;
    console.warn('Live broadcast failed, order saved to database:', broadcastErr);
  }

  return orderNum;
}

async function confirmCounterOrder() {
  const location = getLocationLabel();
  const tableNumber = parseTableNumber(location);
  const items = formatOrderItems();
  const totalPrice = getTotalPrice();

  payOnline.disabled = true;
  payCounter.disabled = true;
  confirmCounterBtn.disabled = true;

  try {
    const orderNum = await submitOrder(tableNumber, items, totalPrice, 'Pay at counter');

    Object.keys(cart).forEach(k => delete cart[k]);
    updateCartUI();

    closeCounterModal();
    cartPanel.classList.remove('open');
    showOrderSuccess({
      orderNum,
      location,
      totalPrice,
      paymentMethod: 'Pay at counter',
    });
  } catch (err) {
    console.error(err);
    showToast('Could not save your order. Please try again.', 4000);
    payOnline.disabled = getTotalItems() === 0;
    payCounter.disabled = getTotalItems() === 0;
    confirmCounterBtn.disabled = false;
  }
}

function showToast(message, duration = 1800) {
  toast.innerHTML = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

function bootApp() {
  try {
    initApp();
  } catch (err) {
    console.error('Tapflow failed to start:', err);
    if (menuEl) {
      menuEl.innerHTML = '<p class="cart-empty">Menu could not load. Please refresh the page.</p>';
    }
    if (tableDisplay && !tableDisplay.textContent) {
      tableDisplay.textContent = CONFIG.defaultLocation;
    }
  }

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (closeCart) closeCart.addEventListener('click', closeCartPanel);
  if (overlay) overlay.addEventListener('click', () => {
    if (orderSuccessModal.classList.contains('open')) {
      return;
    }
    if (tableModal.classList.contains('open')) {
      closeTableModal();
      return;
    }
    if (counterModal.classList.contains('open')) {
      closeCounterModal();
      return;
    }
    closeCartPanel();
  });
  if (payOnline) payOnline.addEventListener('click', handlePayOnlineClick);
  if (payCounter) payCounter.addEventListener('click', openCounterModal);
  if (cardForm) cardForm.addEventListener('submit', handleCardFormSubmit);
  if (applePayBtn) applePayBtn.addEventListener('click', handleWalletPayClick);
  if (googlePayBtn) googlePayBtn.addEventListener('click', handleWalletPayClick);
  if (cardTypeRow) {
    cardTypeRow.addEventListener('click', e => {
      const btn = e.target.closest('.card-type-btn');
      if (!btn) return;
      setActiveCardType(btn.dataset.brand);
    });
  }
  if (tableBack) tableBack.addEventListener('click', closeTableModal);
  if (closeTable) closeTable.addEventListener('click', closeCartPanel);
  if (counterBack) counterBack.addEventListener('click', closeCounterModal);
  if (closeCounter) closeCounter.addEventListener('click', closeCartPanel);
  if (confirmCounterBtn) confirmCounterBtn.addEventListener('click', confirmCounterOrder);
  if (orderSuccessDone) orderSuccessDone.addEventListener('click', closeCartPanel);

  if (categories) {
    categories.addEventListener('click', e => {
      const btn = e.target.closest('.cat-btn');
      if (!btn) return;
      categories.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      renderMenu();
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootApp);
} else {
  bootApp();
}
