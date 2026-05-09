import { PageHero } from "@/components/ui/page-hero";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const onsiteCompetitions = [
  "Конкурс театров моды",
  "Конкурс «Юный модельер»",
  "Конкурс театральных коллективов",
  "Конкурс солистов и вокальных коллективов",
  "Конкурс «Хореография»",
  "Конкурс «Инструментальное исполнительство»",
];

const yandexFormsBySlug: Record<string, string> = {
  vocal: "https://forms.yandex.ru/u/69cfa28695add564614675a7",
  choreography: "https://forms.yandex.ru/u/69cf68faeb61469bf64aac54",
  instrumental: "https://forms.yandex.ru/u/69cfac48068ff0664d4e3733",
  theatre: "https://forms.yandex.ru/u/69b0114c6d2d73e38f353b6c",
  "fine-arts": "https://forms.yandex.ru/u/69cf70f3068ff01b954e365f",
  design: "https://forms.yandex.ru/u/69cfadc66d2d73c3954b56f9",
  "photo-video": "https://forms.yandex.ru/u/69cf95d995add55b66467438",
  "original-genre": "https://forms.yandex.ru/u/698991d71f1eb5b91f4fbaa9",
  literature: "https://forms.yandex.ru/u/69898f2e90fa7b8a675460dd",
  teachers: "https://forms.yandex.ru/u/6978a6c8d046882d5f0bc32d",
};

const onsiteSlugs = ["design", "theatre", "vocal", "choreography", "instrumental", "teachers"];
const offsiteSlugs = ["fine-arts", "photo-video", "original-genre", "literature"];
const competitionTitleBySlug: Record<string, string> = {
  design: "Конкурс театров моды / «Юный модельер»",
  theatre: "Конкурс театральных коллективов",
  vocal: "Конкурс солистов и вокальных коллективов",
  choreography: "Конкурс «Хореография»",
  instrumental: "Конкурс «Инструментальное исполнительство»",
  teachers: "Специальный конкурс для руководителей",
  "fine-arts": "Заочный конкурс изобразительного искусства",
  "photo-video": "Заочный конкурс фото и видео",
  "original-genre": "Заочный конкурс оригинального жанра",
  literature: "Заочный конкурс художественного слова",
};

const Competitions = () => (
  <>
    <PageHero
      eyebrow="Очная форма проведения"
      title="Конкурсные направления"
      description="Официальные конкурсы фестиваля «Шелковый путь», цели и задачи конкурсного движения."
    />
    <section className="py-20">
      <div className="container space-y-8">
        <Card className="p-8">
          <h2 className="font-serif text-2xl mb-4">I. Конкурсы фестиваля</h2>
          <ol className="space-y-2 text-muted-foreground">
            {onsiteCompetitions.map((item, index) => (
              <li key={item} className="leading-relaxed">
                {index + 1}. {item}
              </li>
            ))}
          </ol>
        </Card>

        <Card className="p-8">
          <h2 className="font-serif text-2xl mb-4">Цель и задачи</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Цель конкурса: популяризация, развитие и совершенствование театрального
            творчества и дизайна посредством фестивального движения.
          </p>
          <ul className="space-y-2 text-muted-foreground leading-relaxed">
            <li>— Содействие интеллектуальному и творческому развитию.</li>
            <li>— Воспитание у детей и молодежи культуры и художественно-эстетического вкуса.</li>
            <li>— Повышение профессионального мастерства руководителей и педагогов коллективов.</li>
            <li>— Укрепление дружеских связей, установление творческих контактов.</li>
          </ul>
        </Card>

        <Tabs defaultValue="onsite" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="onsite">Очные конкурсы</TabsTrigger>
            <TabsTrigger value="offsite">Заочные конкурсы</TabsTrigger>
          </TabsList>

          <TabsContent value="onsite" className="mt-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {onsiteSlugs.map((slug) => (
                <Card key={slug} className="p-4">
                  <div className="font-medium mb-2 leading-snug">{competitionTitleBySlug[slug]}</div>
                  <div className="text-sm text-muted-foreground mb-3">Форма заявки для конкурса</div>
                  <div className="flex gap-2">
                    <Button asChild variant="festival" size="sm">
                      <a href={yandexFormsBySlug[slug]} target="_blank" rel="noreferrer">
                        Яндекс-форма
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link to={`/apply?competition=${slug}`}>Внутренняя форма</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="offsite" className="mt-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {offsiteSlugs.map((slug) => (
                <Card key={slug} className="p-4">
                  <div className="font-medium mb-2 leading-snug">{competitionTitleBySlug[slug]}</div>
                  <div className="text-sm text-muted-foreground mb-3">Форма заявки для конкурса</div>
                  <div className="flex gap-2">
                    <Button asChild variant="festival" size="sm">
                      <a href={yandexFormsBySlug[slug]} target="_blank" rel="noreferrer">
                        Яндекс-форма
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link to={`/apply?competition=${slug}`}>Внутренняя форма</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  </>
);

export default Competitions;
