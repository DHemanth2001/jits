import { Sidebar } from "@/components/dashboard/Sidebar"
import { Header } from "@/components/header/Header"
import { SummaryGrid } from "@/components/learning/summary-grid"
import { CalendarCard } from "@/components/learning/calendar-card"
import { NotesCard } from "@/components/learning/notes-card"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// const upcomingItems = [
//   { title: "Codelab: Sorting Algorithms", due: "Today · 4:00 PM" },
//   { title: "Group Assignment Review", due: "Tomorrow · 2:30 PM" },
//   { title: "Midterm Prep Session", due: "Friday · 10:00 AM" },
// ]

export default function LearningPage() {
  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex flex-1 flex-col gap-6 px-6 py-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Welcome back, Sophia!</h1>
            <p className="text-sm text-muted-foreground">
              Great job keeping up with your study plan. Here’s what’s next.
            </p>
          </div>

          <SummaryGrid />

          <section className="grid flex-1 gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <CalendarCard />
              {/* <Card className="rounded-2xl border border-border/70">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground">Upcoming sessions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingItems.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-xl border border-border/60 bg-card/80 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.due}</p>
                      </div>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        View
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card> */}
            </div>
            <NotesCard />
          </section>

          
        </main>
      </div>
    </div>
  )
}
