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

  it('completes the full beginner journey in Tenglish & English with interactive What-If animations, quiz, revision & resume', async () => {
    const { unmount } = render(<App />);

    // 1. Default loads in Tenglish (Telugu in English words) and can switch to English too
    expect(screen.getByText(/AI Engineering Zero Nunchi Nerchukondi/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Zero Nunchi Start \(Day 1 Python\)/i }));

    // 2. Day 1 opens in Tenglish with story & interactive "What If" internal pipeline animation
    expect(screen.getByRole('heading', { name: /Mee Modati Python Lesson/i })).toBeInTheDocument();
    expect(screen.getByText(/Simple Real-Life Story:/i)).toBeInTheDocument();

    // Click Option B (Missing Quotes trap) and step through what happens internally
    fireEvent.click(screen.getByRole('button', { name: /Option B: Quotes Marchipothe/i }));
    fireEvent.click(screen.getByRole('button', { name: /Next Step/i }));
    expect(screen.getByText(/Looking for \[Ravi\]/i)).toBeInTheDocument();

    // Switch to English cleanly using top language switcher
    fireEvent.click(screen.getAllByRole('button', { name: 'English' })[0]);
    expect(screen.getByRole('heading', { name: /Your Very First Python Lesson/i })).toBeInTheDocument();

    // Open AI Tutor and verify it loads cleanly
    fireEvent.click(screen.getByRole('button', { name: /Ask AI Tutor/i }));
    await screen.findAllByText(/Built-in Offline Tutor/i);

    // 3. Run Python practice safely
    fireEvent.click(screen.getByRole('tab', { name: /2\. Try Code/i }));
    fireEvent.click(screen.getByRole('button', { name: /Run & Check Python/i }));
    expect(screen.getByText(/Exercise Check Passed/i)).toBeInTheDocument();

    // 4. Complete Daily Quiz (View All 10 -> 1 wrong + 9 right -> 90% pass + 1 mistake)
    fireEvent.click(screen.getByRole('tab', { name: /3\. Quick Quiz/i }));
    fireEvent.click(screen.getByRole('button', { name: /View All 10/i }));
    const day1 = LESSONS[0];
    const questionCards = screen.getAllByText(/^Question \d+ of 10/).map((el) => el.closest('div')!.parentElement!);
    expect(questionCards.length).toBe(10);

    for (let i = 0; i < day1.quiz.length; i += 1) {
      const q = day1.quiz[i];
      const pickIdx = i === 0 ? (q.correctIndex + 1) % 4 : q.correctIndex;
      const card = questionCards[i];
      const optionButtons = within(card).getAllByRole('button');
      fireEvent.click(optionButtons[pickIdx]);
    }

    fireEvent.click(screen.getByRole('button', { name: /Submit Quiz & Save Progress/i }));
    expect(screen.getByText(/Score: 9 \/ 10 \(90%\) — Lesson Completed!/i)).toBeInTheDocument();

    // 5. Review mistakes in Revision system
    fireEvent.click(screen.getByRole('button', { name: /Review Mistakes/i }));
    expect(screen.getByText(/Due Now: 1/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Check & Reveal Explanation/i }));
    fireEvent.click(screen.getByRole('button', { name: /I Got It/i }));
    expect(screen.getByText(/Due Now: 0/i)).toBeInTheDocument();

    // 6. Close application (unmount) & Reopen -> verify saved progress & Resume Day 2
    unmount();
    render(<App />);
    expect(screen.getByRole('button', { name: /Resume Day 2/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Resume Day 2/i }));
    expect(screen.getByRole('heading', { name: /Making Decisions & Repeating Tasks/i })).toBeInTheDocument();
  });
});
