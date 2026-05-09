import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { PageHero } from "@/components/ui/page-hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Download, LogOut, ShieldAlert } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

const Admin = () => {
  const nav = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [competitions, setCompetitions] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        nav("/auth");
        return;
      }
      setUserId(sess.session.user.id);
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id);
      const admin = roles?.some((r) => r.role === "admin") ?? false;
      setIsAdmin(admin);
      if (admin) {
        const [{ data: c }, { data: a }] = await Promise.all([
          supabase.from("competitions").select("*").order("display_order"),
          supabase.from("applications").select("*").order("created_at", { ascending: false }),
        ]);
        setCompetitions(c ?? []);
        setApplications(a ?? []);
      }
      setLoading(false);
    })();
  }, [nav]);

  const logout = async () => {
    await supabase.auth.signOut();
    nav("/auth");
  };

  const promoteSelf = async () => {
    if (!userId) return;
    const { count } = await supabase
      .from("user_roles")
      .select("*", { count: "exact", head: true })
      .eq("role", "admin");
    if ((count ?? 0) > 0) {
      toast.error("Администратор уже назначен. Запросите доступ у него.");
      return;
    }
    const { error } = await supabase.from("user_roles").insert({ user_id: userId, role: "admin" });
    if (error) toast.error(error.message);
    else {
      toast.success("Вы назначены администратором");
      window.location.reload();
    }
  };

  const exportCsv = (compSlug: string, compTitle: string) => {
    const rows = applications.filter((a) => a.competition_slug === compSlug);
    if (rows.length === 0) {
      toast.info("Нет заявок для экспорта");
      return;
    }
    const headers = [
      "Дата", "Статус", "Оплата", "Конкурс", "Возраст", "Номинация",
      "Руководитель", "Email", "Телефон", "Страна", "Город", "Организация",
      "Участник", "Название номера", "Длительность", "Кол-во участников",
      "Видео", "Файл", "Чек", "Примечания",
    ];
    const csv = [
      headers.join(";"),
      ...rows.map((r) =>
        [
          format(new Date(r.created_at), "yyyy-MM-dd HH:mm"),
          r.status, r.payment_status, compTitle,
          r.age_category ?? "", r.nomination ?? "",
          r.leader_full_name, r.email, r.phone,
          r.country ?? "", r.city ?? "", r.organization ?? "",
          r.participant_name, r.performance_title ?? "",
          r.duration_minutes ?? "", r.participants_count ?? "",
          r.video_url ?? "", r.attachment_path ?? "", r.payment_receipt_path ?? "",
          (r.notes ?? "").replace(/[\r\n;]/g, " "),
        ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")
      ),
    ].join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${compSlug}-applications-${format(new Date(), "yyyy-MM-dd")}.csv`;
    link.click();
  };

  const updateStatus = async (id: string, field: "status" | "payment_status", value: string) => {
    const { error } = await supabase.from("applications").update({ [field]: value } as any).eq("id", id);
    if (error) toast.error(error.message);
    else {
      setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, [field]: value } : a)));
      toast.success("Обновлено");
    }
  };

  if (loading) return <div className="container py-32 text-center">Загрузка...</div>;

  if (!isAdmin) {
    return (
      <>
        <PageHero eyebrow="Доступ" title="Требуются права администратора" />
        <section className="py-20">
          <div className="container max-w-xl">
            <Card className="p-8 text-center">
              <ShieldAlert className="h-12 w-12 text-gold mx-auto mb-4" />
              <p className="text-muted-foreground mb-6">
                Ваш аккаунт пока не имеет прав администратора. Если вы первый
                зарегистрированный пользователь — назначьте себя администратором.
              </p>
              <div className="flex gap-3 justify-center">
                <Button onClick={promoteSelf} variant="festival">Стать администратором</Button>
                <Button variant="outline" onClick={logout}><LogOut className="h-4 w-4" /> Выйти</Button>
              </div>
            </Card>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow="Управление" title="Админ-панель" description="Заявки участников фестиваля по конкурсам." />
      <section className="py-16">
        <div className="container">
          <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground">
              Всего заявок: <strong className="text-foreground">{applications.length}</strong>
            </p>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4" /> Выйти
            </Button>
          </div>

          <Tabs defaultValue={competitions[0]?.slug}>
            <TabsList className="flex flex-wrap h-auto gap-1 bg-secondary/40 p-1">
              {competitions.map((c) => {
                const count = applications.filter((a) => a.competition_slug === c.slug).length;
                return (
                  <TabsTrigger key={c.slug} value={c.slug} className="data-[state=active]:bg-card">
                    {c.title} <Badge variant="secondary" className="ml-2">{count}</Badge>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {competitions.map((c) => {
              const rows = applications.filter((a) => a.competition_slug === c.slug);
              return (
                <TabsContent key={c.slug} value={c.slug} className="mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-serif text-2xl">{c.title}</h3>
                    <Button variant="wine" size="sm" onClick={() => exportCsv(c.slug, c.title)}>
                      <Download className="h-4 w-4" /> Экспорт CSV
                    </Button>
                  </div>
                  {rows.length === 0 ? (
                    <Card className="p-12 text-center text-muted-foreground">Заявок пока нет</Card>
                  ) : (
                    <div className="space-y-3">
                      {rows.map((a) => (
                        <Card key={a.id} className="p-5">
                          <div className="grid md:grid-cols-[1fr_auto] gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-serif text-lg">{a.participant_name}</span>
                                {a.nomination && <Badge variant="outline">{a.nomination}</Badge>}
                                {a.age_category && <Badge variant="secondary">{a.age_category}</Badge>}
                              </div>
                              <div className="text-sm text-muted-foreground grid sm:grid-cols-2 gap-x-6 gap-y-1">
                                <span>👤 {a.leader_full_name}</span>
                                <span>📧 {a.email}</span>
                                <span>📞 {a.phone}</span>
                                {a.organization && <span>🏛 {a.organization}</span>}
                                {a.city && <span>📍 {a.city}{a.country ? `, ${a.country}` : ""}</span>}
                                {a.video_url && (
                                  <a href={a.video_url} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                                    🎬 Видео-визитка
                                  </a>
                                )}
                              </div>
                              {a.performance_title && (
                                <div className="text-sm">
                                  <span className="text-muted-foreground">Номер: </span>
                                  <strong>{a.performance_title}</strong>
                                  {a.duration_minutes && <span className="text-muted-foreground"> · {a.duration_minutes} мин</span>}
                                </div>
                              )}
                              {a.notes && <p className="text-sm text-muted-foreground italic">{a.notes}</p>}
                              <div className="text-xs text-muted-foreground">
                                Подана: {format(new Date(a.created_at), "dd.MM.yyyy HH:mm")}
                              </div>
                            </div>
                            <div className="flex flex-col gap-2 min-w-[180px]">
                              <select
                                className="text-xs px-2 py-1.5 rounded border border-border bg-background"
                                value={a.status}
                                onChange={(e) => updateStatus(a.id, "status", e.target.value)}
                              >
                                <option value="new">Новая</option>
                                <option value="review">На рассмотрении</option>
                                <option value="accepted">Принята</option>
                                <option value="rejected">Отклонена</option>
                              </select>
                              <select
                                className="text-xs px-2 py-1.5 rounded border border-border bg-background"
                                value={a.payment_status}
                                onChange={(e) => updateStatus(a.id, "payment_status", e.target.value)}
                              >
                                <option value="pending">Ожидает оплаты</option>
                                <option value="paid">Оплачено</option>
                                <option value="waived">Без оплаты</option>
                              </select>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>
    </>
  );
};

export default Admin;
