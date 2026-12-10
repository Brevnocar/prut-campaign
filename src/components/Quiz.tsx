import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { quizQuestions } from '../data/quiz';

export function Quiz() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => quizQuestions.map(() => null));
  const [finished, setFinished] = useState(false);

  const current = quizQuestions[index];
  const chosen = answers[index];
  const answered = chosen !== null;
  const score = useMemo(
    () => answers.reduce<number>((acc, answer, i) => (answer === quizQuestions[i].correct ? acc + 1 : acc), 0),
    [answers],
  );

  const choose = (option: number) => {
    if (answered) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = option;
      return next;
    });
  };

  const next = () => {
    if (index === quizQuestions.length - 1) {
      setFinished(true);
    } else {
      setIndex((v) => v + 1);
    }
  };

  const restart = () => {
    setAnswers(quizQuestions.map(() => null));
    setIndex(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / quizQuestions.length) * 100);
    const verdict =
      score >= 9
        ? 'Отличный результат: вы уверенно ориентируетесь в событиях 1710–1713 годов.'
        : score >= 7
          ? 'Хороший результат. Несколько деталей стоит повторить — особенно условия договора.'
          : score >= 5
            ? 'Базовые события усвоены, но хронология и условия мира требуют повторения.'
            : 'Стоит вернуться к разделам исследования и пройти викторину ещё раз.';
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="paper-panel p-6 sm:p-9">
        <p className="eyebrow">Результат</p>
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <p className="font-display text-[76px] font-semibold leading-none text-ink">{score}</p>
          <p className="mb-2 font-display text-[30px] text-muted">/ {quizQuestions.length}</p>
          <p className="mb-2 font-ui text-[11px] uppercase tracking-[0.14em] text-burgundy">{percent}%</p>
        </div>
        <div className="mt-4 h-1.5 w-full bg-paper-dark/60">
          <div
            className="h-full bg-gradient-to-r from-burgundy to-gold transition-all duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-5 max-w-xl font-body text-[16px] leading-relaxed text-graphite/85">{verdict}</p>

        <div className="mt-8 border-t border-gold/35 pt-6">
          <p className="eyebrow mb-4">Разбор ответов</p>
          <div className="space-y-3">
            {quizQuestions.map((q, i) => {
              const correct = answers[i] === q.correct;
              return (
                <div key={q.id} className="border border-gold/25 bg-cream/50 p-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center border ${
                        correct ? 'border-[#3c6b4a] text-[#3c6b4a]' : 'border-burgundy text-burgundy'
                      }`}
                    >
                      {correct ? <Check size={13} /> : <X size={13} />}
                    </span>
                    <div>
                      <p className="font-body text-[14.5px] font-bold leading-snug text-ink">
                        {i + 1}. {q.question}
                      </p>
                      <p className="mt-1 font-body text-[13.5px] leading-snug text-muted">
                        Правильно: <strong className="font-bold text-ink">{q.options[q.correct]}</strong>
                      </p>
                      <p className="mt-1.5 font-body text-[13px] leading-relaxed text-muted">{q.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button type="button" onClick={restart} className="btn-primary mt-8">
          <RotateCcw size={14} /> Пройти заново
        </button>
      </motion.div>
    );
  }

  return (
    <div className="paper-panel p-5 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">
          Вопрос {index + 1} из {quizQuestions.length}
        </p>
        <p className="font-ui text-[9px] uppercase tracking-[0.14em] text-muted">Правильный ответ · 1 из 4</p>
      </div>
      <div className="mt-3 h-1 w-full bg-paper-dark/60">
        <div
          className="h-full bg-burgundy transition-all duration-500"
          style={{ width: `${((index + (answered ? 1 : 0)) / quizQuestions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="mt-7 font-display text-[clamp(25px,3vw,34px)] font-semibold leading-[1.12] text-ink">
            {current.question}
          </h2>

          <div className="mt-5 space-y-2.5">
            {current.options.map((option, i) => {
              let state: 'idle' | 'correct' | 'wrong' | 'muted' = 'idle';
              if (answered) {
                if (i === current.correct) state = 'correct';
                else if (i === chosen) state = 'wrong';
                else state = 'muted';
              }
              return (
                <button
                  key={option}
                  type="button"
                  className="quiz-option"
                  data-state={state === 'idle' ? undefined : state}
                  onClick={() => choose(i)}
                  disabled={answered}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center border font-ui text-[10px] ${
                      state === 'correct'
                        ? 'border-[#3c6b4a] bg-[#3c6b4a] text-cream'
                        : state === 'wrong'
                          ? 'border-burgundy bg-burgundy text-cream'
                          : 'border-gold/50 text-muted'
                    }`}
                  >
                    {state === 'correct' ? <Check size={12} /> : state === 'wrong' ? <X size={12} /> : String.fromCharCode(65 + i)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {answered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div
                  className={`mt-5 border-l-2 px-4 py-4 ${
                    chosen === current.correct
                      ? 'border-[#3c6b4a] bg-[#e7efe2]'
                      : 'border-burgundy bg-burgundy/[0.05]'
                  }`}
                >
                  <p className="font-ui text-[9px] uppercase tracking-[0.16em] text-ink/70">
                    {chosen === current.correct ? 'Верно' : 'Неверно'}
                  </p>
                  <p className="mt-2 font-body text-[14.5px] leading-relaxed text-graphite/90">
                    {current.explanation}
                  </p>
                  <p className="mt-2 font-ui text-[8.5px] uppercase tracking-[0.12em] text-muted">
                    Источник: {current.source}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between">
            <p className="font-ui text-[9px] uppercase tracking-[0.12em] text-muted">
              {answered ? 'Ответ зафиксирован' : 'Выберите один вариант'}
            </p>
            <button
              type="button"
              onClick={next}
              disabled={!answered}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              {index === quizQuestions.length - 1 ? 'Показать результат' : 'Следующий вопрос'}
              <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
