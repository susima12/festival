import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as Icons from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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

const CompetitionDetail = () => {
  const { slug } = useParams();
  const [c, setC] = useState<any>(null);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("competitions")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data }) => setC(data));
  }, [slug]);

  if (!c) return <div className="container py-32 text-center">Загрузка...</div>;

  const Icon = (Icons[(c.icon ?? "Sparkles") as keyof typeof Icons] ??
    Icons.Sparkles) as React.ComponentType<{ className?: string }>;

  return (
    <>
      <PageHero eyebrow="Конкурс" title={c.title} description={c.short_description} />
      <section className="py-20">
        <div className="container max-w-4xl">
          <Link to="/competitions" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
            <ArrowLeft className="h-4 w-4" /> Все конкурсы
          </Link>

          <div className="flex items-center gap-4 mb-10">
            <div className="h-16 w-16 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold">
              <Icon className="h-8 w-8 text-gold-foreground" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Оргвзнос</div>
              <div className="font-serif text-2xl">{c.fee_amount ? `${c.fee_amount} ₽` : "Бесплатно"}</div>
            </div>
          </div>

          {c.description && (
            <div className="prose max-w-none mb-10">
              <p>{c.description}</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5 mb-10">
            <Card className="p-6">
              <h3 className="font-serif text-lg mb-3">Возрастные категории</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {(c.age_categories ?? []).map((a: string) => (
                  <li key={a} className="flex gap-2"><span className="text-gold">·</span> {a}</li>
                ))}
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="font-serif text-lg mb-3">Номинации</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {(c.nominations ?? []).map((n: string) => (
                  <li key={n} className="flex gap-2"><span className="text-gold">·</span> {n}</li>
                ))}
              </ul>
            </Card>
          </div>

          <Button asChild variant="festival" size="xl" className="w-full sm:w-auto">
            <Link to={`/apply?competition=${c.slug}`}>Подать заявку на этот конкурс</Link>
          </Button>
          {yandexFormsBySlug[c.slug] && (
            <Button asChild variant="outline" size="xl" className="w-full sm:w-auto sm:ml-3 mt-3 sm:mt-0">
              <a href={yandexFormsBySlug[c.slug]} target="_blank" rel="noreferrer">
                Открыть Яндекс-форму
              </a>
            </Button>
          )}
        </div>
      </section>
    </>
  );
};

export default CompetitionDetail;
