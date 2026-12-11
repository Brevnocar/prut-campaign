import { PageHeader } from '../components/PageHero';
import { Quiz } from '../components/Quiz';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export function QuizPage() {
  return (
    <>
      <PageHeader
        kicker="Проверка знаний"
        title="Викторина"
        lead="Десять вопросов о причинах, ходе и итогах Прутского похода. После каждого ответа — объяснение и указание на источник. В конце можно разобрать ошибки и пройти заново."
        meta={['10 вопросов', 'Объяснения', 'Без ограничения времени']}
        image="images/ivanov-peter-prut.jpg"
      />

      <section className="py-12 lg:py-16">
        <div className="container-archive grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 xl:grid-cols-[minmax(0,1040px)_minmax(300px,1fr)]">
          <Quiz />
          <aside className="lg:sticky lg:top-28 lg:h-fit lg:max-w-[440px]">
            <div className="border border-gold/35 bg-paper/20 p-5">
              <p className="eyebrow">Перед началом</p>
              <p className="mt-3 font-body text-[13.5px] leading-relaxed text-muted">
                Викторина проверяет не заучивание дат, а понимание связей: почему Россия начала
                войну, почему армия оказалась в окружении и почему договор был одновременно
                неудачей и спасением.
              </p>
            </div>
            <div className="mt-6 flex items-start gap-3">
              <BookOpen size={16} className="mt-0.5 shrink-0 text-gold-dim" />
              <div>
                <p className="font-body text-[13.5px] leading-relaxed text-muted">
                  Если вопрос покажется сложным, вернитесь к разделу — ответы не выдуманы, они
                  опираются на указанные публикации.
                </p>
                <div className="mt-3 flex flex-col gap-1.5">
                  <Link to="/prut" className="link-underline">
                    Раздел IV: на Пруте
                  </Link>
                  <Link to="/peace" className="link-underline">
                    Раздел V: Прутский мир
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
