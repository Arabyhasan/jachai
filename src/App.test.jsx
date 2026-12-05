import { render, screen, waitFor, within, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { StoreProvider } from './store';
import { SAMPLE_MESSAGE } from './data';

const go = (h) => act(() => { window.location.hash = h; window.dispatchEvent(new HashChangeEvent('hashchange')); });
const setup = (h = '/') => { localStorage.clear(); window.location.hash = h; return render(<StoreProvider><App /></StoreProvider>); };
beforeEach(() => { window.scrollTo = () => {}; });

test('landing shows required copy and buttons', () => {
  setup('/');
  expect(screen.getByText('Verify before you transact.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /বার্তা যাচাই করুন/ })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /অভিযোগ তৈরি করুন/ })).toBeInTheDocument();
  expect(screen.getByText(/Jachai কখনো আপনার PIN বা OTP চাইবে না/)).toBeInTheDocument();
});

test('main flow: check -> result -> complaint -> preview -> save -> tracker', async () => {
  const u = userEvent.setup();
  setup('/check');
  await u.click(screen.getByRole('button', { name: 'যাচাই করুন' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('বার্তা');            // empty validation
  await u.click(screen.getByRole('button', { name: 'উদাহরণ বার্তা দিন' }));
  expect(screen.getByRole('textbox')).toHaveValue(SAMPLE_MESSAGE);
  await u.click(screen.getByRole('button', { name: 'যাচাই করুন' }));
  await waitFor(() => expect(window.location.hash).toBe('#/result'), { timeout: 3000 });
  expect(await screen.findByText('এই বার্তায় প্রতারণার শক্তিশালী লক্ষণ রয়েছে।')).toBeInTheDocument();
  expect(screen.getByText('উচ্চ ঝুঁকি')).toBeInTheDocument();
  expect(screen.getByText('কোনো PIN, OTP বা পাসওয়ার্ড শেয়ার করবেন না।')).toBeInTheDocument();
  expect(screen.getByText('অ্যাকাউন্ট বন্ধের জরুরি হুমকি')).toBeInTheDocument();
  await u.click(screen.getByRole('button', { name: 'অফিসিয়াল সহায়তা' }));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  await u.keyboard('{Escape}');
  await u.click(screen.getByRole('button', { name: 'অভিযোগ তৈরি করুন' }));
  expect(window.location.hash).toBe('#/complaint');
  // step 3 (prefilled provider+incident)
  expect(await screen.findByRole('heading', { name: 'লেনদেনের তথ্য' })).toBeInTheDocument();
  await u.click(screen.getByRole('button', { name: 'পরবর্তী' }));                  // amount missing
  expect(screen.getByText('সঠিক পরিমাণ লিখুন (০-র বেশি)।')).toBeInTheDocument();
  await u.type(screen.getByLabelText(/পরিমাণ/), '5000');
  await u.click(screen.getByRole('button', { name: 'পরবর্তী' }));
  expect(await screen.findByText('প্রমাণের তালিকা')).toBeInTheDocument();
  await u.click(screen.getByLabelText('Transaction ID'));
  await u.click(screen.getByRole('button', { name: 'পরবর্তী' }));
  await u.click(screen.getByRole('button', { name: 'অভিযোগ প্রিভিউ তৈরি করুন' }));
  expect(window.location.hash).toBe('#/preview');
  expect(await screen.findByText('সন্দেহজনক SMS সম্পর্কে অভিযোগ')).toBeInTheDocument();
  expect(screen.getByText(/এই অভিযোগটি Jachai প্রস্তুত করেছে/)).toBeInTheDocument();
  await u.click(screen.getByRole('button', { name: 'সংরক্ষণ করুন' }));
  expect(await screen.findByText('অভিযোগ সংরক্ষিত হয়েছে')).toBeInTheDocument();
  await u.click(screen.getByRole('link', { name: /অভিযোগ ট্র্যাকারে যান/ }));
  expect(await screen.findByText(/Simulated prototype status/)).toBeInTheDocument();
  expect(screen.getAllByText(/JCH-2026-0149/).length).toBeGreaterThan(0);
  await u.click(screen.getByRole('button', { name: /পরবর্তী ধাপ দেখান/ }));
  expect(screen.getAllByText(/Submitted to provider/).length).toBeGreaterThan(0);
});

test('real OTP values are rejected in checker and wizard', async () => {
  const u = userEvent.setup();
  setup('/check');
  await u.type(screen.getByRole('textbox'), 'আপনার OTP 482913 দিন এখনই');
  await u.click(screen.getByRole('button', { name: 'যাচাই করুন' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('আসল PIN বা OTP');
});

test('fee flow: calculate -> result -> fee complaint', async () => {
  const u = userEvent.setup();
  setup('/fee');
  await u.click(screen.getByRole('button', { name: 'হিসাব করুন' }));
  expect(await screen.findByText('এই কর্তনটি অফিসিয়াল প্রদানকারীর সঙ্গে যাচাই করুন।', {}, { timeout: 3000 })).toBeInTheDocument();
  expect(screen.getByText('1.90%')).toBeInTheDocument();
  expect(screen.getByText('৳5,000')).toBeInTheDocument();
  await u.click(screen.getByRole('button', { name: 'ফি সংক্রান্ত অভিযোগ তৈরি করুন' }));
  expect(window.location.hash).toBe('#/complaint');
  expect(await screen.findByDisplayValue(/৳95 কর্তন হয়েছে/)).toBeInTheDocument();
});

test('fee validation: deduction larger than amount', async () => {
  const u = userEvent.setup();
  setup('/fee');
  const fee = screen.getByLabelText(/জানানো কর্তন/);
  await u.clear(fee); await u.type(fee, '9000');
  await u.click(screen.getByRole('button', { name: 'হিসাব করুন' }));
  expect(await screen.findByText(/মূল পরিমাণের চেয়ে বেশি/)).toBeInTheDocument();
});

test('learning flow: list -> article', async () => {
  const u = userEvent.setup();
  setup('/learn');
  const all = screen.getAllByRole('link', { name: /PIN বা OTP শেয়ার করবেন না/ });
  await u.click(all[0]);
  expect(await screen.findByText('কী করবেন')).toBeInTheDocument();
  expect(screen.getByText('কী করবেন না')).toBeInTheDocument();
});

test('institution dashboard renders anonymized label and filter', async () => {
  const u = userEvent.setup();
  setup('/institution');
  expect(screen.getByText('Anonymized prototype data')).toBeInTheDocument();
  expect(screen.getByText('1,284')).toBeInTheDocument();
  await u.selectOptions(screen.getByLabelText('প্রদানকারী ফিল্টার'), 'bKash');
  expect(screen.getByText('591')).toBeInTheDocument();
});

test('unknown route and empty states have exits', () => {
  setup('/nope');
  expect(screen.getByRole('link', { name: 'হোমে যান' })).toBeInTheDocument();
});

test('official support route avoids unverified numbers', () => {
  setup('/support');
  expect(screen.getByText('16247')).toBeInTheDocument();
  expect(screen.getByText('16216')).toBeInTheDocument();
  expect(screen.getByText('অ্যাপে যাচাই করুন')).toBeInTheDocument();
  expect(screen.getByText('999')).toBeInTheDocument();
  expect(screen.queryByText('16167')).not.toBeInTheDocument();
});
