import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from '../App';
import { LESSONS } from '../data/curriculum';

describe('Complete Beginner End-to-End Journey', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (String(url).includes('/api/health')) {
          return new Response(JSON.stringify({ ok: true, geminiConfigured: false, model: null }), { status: 200 });
        }
        return new Response(JSON.stringify({ mode: 'offline', reply: 'Offline tutor reply', suggestions: [] }), {
          status: 200,
        });
      })
    );
  });

  it('enforces day-by-day locks, 3-box typing practice, instant quiz feedback, revision, and resume', async () => {
    const { unmount } = render(<App />);

    // 1. Default loads in Tenglish with future phases locked!
    expect(screen.getByText(/AI Engineering Zero Nunchi Nerchukondi/i)).toBeInTheDocument();
    expect(screen.getAllByText('Locked').length).toBeGreaterThanOrEqual(7);
    fireEvent.click(screen.getByRole('button', { name: /Zero Nunchi Start \(Day 1 Python\)/i }));

    // 2. Day 1 opens with simple explanation & Right vs Mistake comparison
    expect(screen.getByRole('heading', { name: /Mee Modati Python Lesson/i })).toBeInTheDocument();
    expect(screen.getByText(/Simple Example:/i)).toBeInTheDocument();
    expect(screen.getByText(/Day 2 Unlock Cheyyataniki Day 1 Quiz/i)).toBeInTheDocument();

    // Click Mistake option in Day 1 Right vs Mistake comparison
    fireEvent.click(screen.getByRole('button', { name: /Mistake 1: Quotes Marchipothe/i }));
    expect(screen.getByText(/NameError: 'Ravi' is not defined/i)).toBeInTheDocument();

    // Switch to English cleanly using top language switcher
    fireEvent.click(screen.getAllByRole('button', { name: 'English' })[0]);
    expect(screen.getByRole('heading', { name: /Your Very First Python Lesson/i })).toBeInTheDocument();

    // Open Help / Tutor and verify it loads cleanly
    fireEvent.click(screen.getByRole('button', { name: /Help \/ Tutor/i }));
    await screen.findAllByText(/Built-in Helper/i);

    // 3. 3-Box Practice: run incomplete starter -> see exact mistake -> load solution -> see Congrats!
    fireEvent.click(screen.getByRole('tab', { name: /2\. 3-Box Practice/i }));
    expect(screen.getByText(/1\. Small Rule & Exact Code to Type/i)).toBeInTheDocument();
    expect(screen.getByText(/2\. Type Same Code Here/i)).toBeInTheDocument();
    expect(screen.getByText(/3\. Expected & Printed Output/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Run & Check Python/i }));
    expect(screen.getByText(/Where the mistake is:/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Load Solution/i }));
    fireEvent.click(screen.getByRole('button', { name: /Run & Check Python/i }));
    expect(screen.getByText(/Congratulations — Your Code Passed!/i)).toBeInTheDocument();

    // 4. Complete Daily Quiz — verify instant feedback right on selection before submitting!
    fireEvent.click(screen.getByRole('tab', { name: /3\. Quick Quiz/i }));
    const day1 = LESSONS[0];
    fireEvent.click(screen.getByRole('button', { name: /^A\./i }));
    expect(screen.getByText(/You selected A \(Wrong Answer\) — Correct Answer is B/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /View All 10/i }));
    const questionCards = screen.getAllByText(/^Question \d+ of 10/).map((el) => el.closest('div')!.parentElement!);
    expect(questionCards.length).toBe(10);

    for (let i = 1; i < day1.quiz.length; i += 1) {
      const q = day1.quiz[i];
      const card = questionCards[i];
      const optionButtons = within(card).getAllByRole('button');
      fireEvent.click(optionButtons[q.correctIndex]);
    }

    fireEvent.click(screen.getByRole('button', { name: /Submit Quiz & Save Progress/i }));
    expect(screen.getByText(/Score: 9 \/ 10 \(90%\) — Lesson Completed!/i)).toBeInTheDocument();

    // 5. Review mistakes in Revision system
    fireEvent.click(screen.getByRole('button', { name: /Review Mistakes/i }));
    expect(screen.getByText(/Due Now: 1/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Check & Reveal Explanation/i }));
    fireEvent.click(screen.getByRole('button', { name: /I Got It/i }));
    expect(screen.getByText(/Due Now: 0/i)).toBeInTheDocument();

    // 6. Close application (unmount) & Reopen -> verify Day 2 is now unlocked & Resume Day 2 works
    unmount();
    render(<App />);
    expect(screen.getByRole('button', { name: /Resume Day 2/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Resume Day 2/i }));
    expect(screen.getByRole('heading', { name: /Making Decisions & Repeating Tasks/i })).toBeInTheDocument();
  });
});
