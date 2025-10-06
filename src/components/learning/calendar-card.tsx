import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const calendarDays = [
  ["", "", "", 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15, 16, 17, 18],
  [19, 20, 21, 22, 23, 24, 25],
  [26, 27, 28, 29, 30, 31, ""],
]

export function CalendarCard() {
  return (
    <Card className="rounded-2xl border border-border/70">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">Calendar</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-muted-foreground">
          {weekDays.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-sm">
          {calendarDays.flat().map((day, index) => {
            const isActive = day === 19
            return (
              <div key={`${day}-${index}`} className="flex h-9 items-center justify-center">
                {day ? (
                  <span
                    className={`flex h-9 w-9 items-center justify-center font-bold rounded-full ${isActive ? "bg-primary text-primary-foreground px-8" : "text-foreground/80"}`}
                  >
                    {day}
                  </span>
                ) : null}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
